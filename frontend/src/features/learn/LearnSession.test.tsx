import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import type { Card } from "../../types/Card";
import { getSettings, updateSettings } from "../../lib/settings";
import { ApiError } from "../../api/client";
import { checkAnswer } from "../../api/review";
import LearnSession from "./LearnSession";

// no backend in tests: only checkAnswer is replaced, LearnSession gets onAnswer as a prop
vi.mock("../../api/review", () => ({ checkAnswer: vi.fn() }));
const checkMock = vi.mocked(checkAnswer);

function card(id: number, front: string, back: string): Card {
    return { id, front, back, box: 1, next_review: "2026-11-27" };
}

const cards = [card(1, "Hund", "dog"), card(2, "Katze", "cat")];

// useApiError inside LearnSession needs a router
function renderSession() {
    // the page decides what an answer does, here: just return the card
    const onAnswer = vi.fn(async (c: Card) => c);
    render(
        <MemoryRouter>
            <LearnSession initialCards={cards} onAnswer={onAnswer} doneActions={null} />
        </MemoryRouter>,
    );
    return { onAnswer };
}

describe("LearnSession without typed answer", () => {
    beforeEach(() => {
        // the settings store lives on between tests, set it explicitly
        updateSettings({ typeAnswer: false, aiEnabled: false });
    });

    it("shows no answer field", () => {
        renderSession();
        expect(screen.queryByLabelText("Deine Antwort")).not.toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Umdrehen" })).toBeInTheDocument();
    });
});

describe("LearnSession with typed answer", () => {
    beforeEach(() => {
        updateSettings({ typeAnswer: true, aiEnabled: false });
    });

    it("shows no AI controls while the AI is off in the settings", () => {
        renderSession();
        expect(screen.queryByRole("button", { name: "Prüfen" })).not.toBeInTheDocument();
        expect(screen.queryByRole("switch", { name: "KI-Prüfung" })).not.toBeInTheDocument();
    });

    it("flips the card with Ctrl+Enter and shows the typed answer", async () => {
        const user = userEvent.setup();
        renderSession();

        const input = screen.getByLabelText("Deine Antwort");
        expect(input).toHaveFocus();
        await user.type(input, "  dog {Control>}{Enter}{/Control}");

        expect(screen.getByRole("button", { name: /Rückseite/ })).toHaveFocus();
        expect(screen.getByText("Deine Antwort").parentElement).toHaveTextContent("Deine Antwortdog");
        expect(screen.queryByLabelText("Deine Antwort")).not.toBeInTheDocument();
    });

    it("flips the card with Cmd+Enter on macOS", async () => {
        const user = userEvent.setup();
        renderSession();
        await user.type(screen.getByLabelText("Deine Antwort"), "dog{Meta>}{Enter}{/Meta}");
        expect(screen.getByRole("button", { name: /Rückseite/ })).toHaveFocus();
    });

    it("adds a line break with Enter and keeps it after flipping", async () => {
        const user = userEvent.setup();
        renderSession();

        const input = screen.getByLabelText("Deine Antwort");
        await user.type(input, "a dog{Enter}a pet");
        // Enter alone does not flip
        expect(input).toHaveValue("a dog\na pet");
        expect(screen.getByRole("button", { name: /Vorderseite/ })).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Umdrehen" }));
        // getByText normalizes whitespace by default, compare the raw text instead
        expect(screen.getByText((_, el) => el?.tagName === "P" && el.textContent === "a dog\na pet")).toBeInTheDocument();
    });

    it("says so when nothing was typed", async () => {
        const user = userEvent.setup();
        renderSession();

        await user.click(screen.getByRole("button", { name: "Umdrehen" }));

        expect(screen.getByText("Keine Antwort eingegeben")).toBeInTheDocument();
    });

    it("starts the next card with an empty field", async () => {
        const user = userEvent.setup();
        const { onAnswer } = renderSession();

        await user.type(screen.getByLabelText("Deine Antwort"), "dog{Control>}{Enter}{/Control}");
        await user.click(screen.getByRole("button", { name: "Gewusst" }));

        expect(onAnswer).toHaveBeenCalledWith(cards[0], true);
        expect(screen.getByText("Karte 2 von 2")).toBeInTheDocument();
        const input = screen.getByLabelText("Deine Antwort");
        expect(input).toHaveValue("");
        expect(input).toHaveFocus();
    });

    it("limits the answer length", () => {
        renderSession();
        expect(screen.getByLabelText("Deine Antwort")).toHaveAttribute("maxLength", "2000");
    });
});

describe("LearnSession with AI check", () => {
    beforeEach(() => {
        checkMock.mockReset();
        updateSettings({ typeAnswer: true, aiEnabled: true, aiCheck: true, aiCheckMode: "button" });
    });

    it("checks only after a click on Prüfen and highlights the suggestion", async () => {
        checkMock.mockResolvedValue({ verdict: "correct", feedback: "Genau.", explanation: "Hund heißt auf Englisch dog." });
        const user = userEvent.setup();
        renderSession();

        const checkButton = screen.getByRole("button", { name: "Prüfen" });
        expect(checkButton).toBeDisabled();
        await user.type(screen.getByLabelText("Deine Antwort"), "dog");
        await user.click(checkButton);

        expect(checkMock).toHaveBeenCalledWith(1, "dog");
        expect(await screen.findByText(/KI: Richtig/)).toBeInTheDocument();
        expect(screen.getByText("Genau.")).toBeInTheDocument();
        expect(screen.getByText("Hund heißt auf Englisch dog.")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Gewusst" })).toHaveClass("is-suggested");
        expect(screen.getByRole("button", { name: "Nicht gewusst" })).not.toHaveClass("is-suggested");
    });

    it("does not check on Ctrl+Enter in button mode", async () => {
        const user = userEvent.setup();
        renderSession();
        await user.type(screen.getByLabelText("Deine Antwort"), "dog{Control>}{Enter}{/Control}");
        expect(checkMock).not.toHaveBeenCalled();
    });

    it("checks on flip in automatic mode", async () => {
        updateSettings({ aiCheckMode: "auto" });
        checkMock.mockResolvedValue({ verdict: "wrong", feedback: "Nein.", explanation: "" });
        const user = userEvent.setup();
        renderSession();

        expect(screen.queryByRole("button", { name: "Prüfen" })).not.toBeInTheDocument();
        await user.type(screen.getByLabelText("Deine Antwort"), "cat{Control>}{Enter}{/Control}");

        expect(checkMock).toHaveBeenCalledWith(1, "cat");
        expect(await screen.findByText(/KI: Falsch/)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Nicht gewusst" })).toHaveClass("is-suggested");
        // empty explanation: no heading
        expect(screen.queryByText("Erklärung")).not.toBeInTheDocument();
    });

    it("does not check an empty answer in automatic mode", async () => {
        updateSettings({ aiCheckMode: "auto" });
        const user = userEvent.setup();
        renderSession();
        await user.click(screen.getByRole("button", { name: "Umdrehen" }));
        expect(checkMock).not.toHaveBeenCalled();
    });

    it("highlights nothing for a partly correct answer", async () => {
        checkMock.mockResolvedValue({ verdict: "partial", feedback: "Fast.", explanation: "" });
        const user = userEvent.setup();
        renderSession();
        await user.type(screen.getByLabelText("Deine Antwort"), "do");
        await user.click(screen.getByRole("button", { name: "Prüfen" }));

        expect(await screen.findByText(/KI: Teilweise richtig/)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Gewusst" })).not.toHaveClass("is-suggested");
        expect(screen.getByRole("button", { name: "Nicht gewusst" })).not.toHaveClass("is-suggested");
    });

    it("falls back to self-grading if the AI is not available", async () => {
        checkMock.mockRejectedValue(new ApiError(503, "AI check not available"));
        const user = userEvent.setup();
        renderSession();
        await user.type(screen.getByLabelText("Deine Antwort"), "dog");
        await user.click(screen.getByRole("button", { name: "Prüfen" }));

        expect(await screen.findByText(/KI-Prüfung gerade nicht verfügbar/)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Gewusst" })).toBeEnabled();
    });

    it("offers the chat only after flipping", async () => {
        const user = userEvent.setup();
        renderSession();
        expect(screen.queryByText("Frag die KI zu dieser Karte")).not.toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Umdrehen" }));
        expect(screen.getByText("Frag die KI zu dieser Karte")).toBeInTheDocument();
    });

    it("shows only the current card after answering with the chat open", async () => {
        const user = userEvent.setup();
        renderSession();
        await user.click(screen.getByRole("button", { name: "Umdrehen" }));
        await user.click(screen.getByRole("button", { name: "Gewusst" }));

        // the card and the chat once had the same key, so React kept the old card
        expect(screen.getAllByRole("button", { name: /Vorderseite|Rückseite/ })).toHaveLength(1);
        expect(screen.queryByText("dog")).not.toBeInTheDocument();
    });

    it("can be switched off in the session and remembers it", async () => {
        const user = userEvent.setup();
        renderSession();
        await user.click(screen.getByRole("switch", { name: "KI-Prüfung" }));

        expect(screen.queryByRole("button", { name: "Prüfen" })).not.toBeInTheDocument();
        expect(getSettings().aiCheck).toBe(false);
    });
});
