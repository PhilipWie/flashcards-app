import { useId, type KeyboardEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { RotateCcw, Sparkles } from "lucide-react";
import { ANSWER_MAX } from "./constants";

type AnswerInputProps = {
    value: string;
    onChange: (value: string) => void;
    // Ctrl/Cmd+Enter or the flip button: flip the card
    onSubmit: () => void;
    // if set, a "Prüfen" button is shown (AI check mode "button")
    onCheck?: () => void;
    // e.g. the AI switch of the session
    children?: ReactNode;
};

// Answer field shown before the card is flipped (setting "Antwort eintippen").
// Controlled: LearnSession owns the text, it is needed after flipping and for the AI check.
// Mounted fresh for every card, so autoFocus puts the cursor in the field each time.
// A textarea, so answers can have line breaks: Enter adds a new line, Ctrl/Cmd+Enter flips (issue #46).
export default function AnswerInput({ value, onChange, onSubmit, onCheck, children }: AnswerInputProps) {
    const id = useId();
    const hintId = useId();
    const { t } = useTranslation();

    function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
        // isComposing: Enter that confirms an IME input (e.g. Japanese) is not a submit
        if (e.key !== "Enter" || !(e.ctrlKey || e.metaKey) || e.nativeEvent.isComposing) return;
        e.preventDefault();
        // same path as the flip button, so onSubmit of the form runs
        e.currentTarget.form?.requestSubmit();
    }

    return (
        <form
            className="answer-input"
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
        >
            <div className="field">
                <label htmlFor={id}>{t("session.yourAnswer")}</label>
                <textarea
                    id={id}
                    className="input"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    maxLength={ANSWER_MAX}
                    // no suggestions from earlier answers
                    autoComplete="off"
                    aria-describedby={hintId}
                    autoFocus
                />
                <p className="field__hint" id={hintId}>
                    {t("session.answerHint")}
                </p>
            </div>
            {children}
            <div className="answer-input__actions">
                {onCheck && (
                    <button
                        type="button"
                        className="btn btn--glass"
                        onClick={onCheck}
                        // nothing to check without an answer
                        disabled={value.trim() === ""}
                    >
                        <Sparkles aria-hidden="true" />
                        {t("session.check")}
                    </button>
                )}
                <button type="submit" className="btn btn--primary">
                    <RotateCcw aria-hidden="true" />
                    {t("session.flip")}
                </button>
            </div>
        </form>
    );
}
