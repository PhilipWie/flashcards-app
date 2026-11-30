# AI Engineering Journal
Ich habe das Projekt in zwei Phasen gebaut.

## Phase 1:
Architektur. In der ersten Phase habe ich die Grundlage aufgebaut: Backend, Datenbank, Docker, Frontend sowie die Backend-Routen für Registrierung, Anmeldung, Decks und Karten, die Authentifizierung in der Middleware und das Rate Limiting.
Die KI hat mir in dieser Phase vor allem gesagt, was ich umsetzen soll, und den Großteil davon habe ich selbst programmiert.
Festgelegt war das in einer CLAUDE.md, die Claude Code ausdrücklich angewiesen hat, mir Anweisungen und Verbesserungsvorschläge zu geben, statt den Code selbst zu schreiben.

Den Claude-Chat (Opus 5.5) habe ich als Berater und Reviewer genutzt: für Technologieentscheidungen (z. B. PostgreSQL statt SQLite, Drizzle statt Prisma) und zur Überprüfung meines Datenmodells und meines Codes.
Das Grundgerüst des Backends, die docker-compose.yml und ein erster Entwurf der Datenbankanbindung stammen von der KI. Diese Dateien habe ich mir, wie auch anderen Code, von Claude Code erklären lassen, um sie zu verstehen und weiterzuentwickeln.
Das Datenbankschema habe ich selbst geschrieben.

---
### Beispiel 1: Längenbegrenzung bei der Registrierung

**Kontext**
- Phase: Implementierung
- Problem: Ich hatte die Route für die Registrierung (`POST /api/register`) geschrieben und wollte wissen, ob ich etwas übersehen habe.
- Vorher selbst überlegt/versucht: Vorher hatte ich schon umgesetzt, dass die email mit der npm validator lib (isEmail) überprüft wird und das Passwort min. 6 Zeichen hat.

**Interaktion**
- KI-System und Modell: Claude Code (Sonnet 5.5)
- Mein Prompt: Kannst du de register route überpüfen hab ich was übersehen?
- Wesentliche Antwort: Claude Code hat darauf hingewiesen, dass neben der Mindestlänge auch eine Maximallänge für Passwort und E-Mail-Adresse nötig ist.
- Weitere Prompts: Auf Nachfrage kam heraus, dass eine E-Mail-Adresse höchstens 254 Zeichen lang sein darf. Das habe ich umgesetzt und die Passwortlänge zusätzlich auf 500 Zeichen begrenzt.

**Reflexion**
- Hilfreich: Ohne die Prüfung durch Claude Code hätte ich die Route so eingebaut, und es wäre eine Sicherheitslücke entstanden: Sehr lange Eingaben hätten den Server belasten können (Denial of Service).
- Falsch/unvollständig/unpassend: An der Antwort habe ich nicht direkt etwas falsches gemerkt, das mit der email länge habe ich über eine Browser suche überprüft.
- Überprüft durch: Eine curl Anfrage mit einer zu langen Werten (curl Befehl mit Claude Code Sonnet 5.5 generiert)
- Übernommen/verändert/verworfen: Die maximale E-Mail-Länge (254) habe ich übernommen, die maximale Passwortlänge (500) selbst festgelegt.
---

### Datenmodell
Das Grundmodell mit den Tabellen `users`, `decks` und `cards` habe ich selbst entworfen und als Drizzle-Schema geschrieben. Mit dem Claude-Chat (Opus 5.5) habe ich es überprüft: Mein erster Entwurf sah eine m:n-Beziehung zwischen Decks und Karten vor. Nach dem Hinweis der KI auf die Folgen (unklarer Lernstand, Karten ohne Deck, schwierigerer Zugriffsschutz) habe ich mich für eine 1:n-Beziehung entschieden. Die Prüfung des Schemas selbst beschreibt Beispiel 2.
Die Tabellen `reviews` und `refresh_tokens` hat Claude Code (Sonnet 5.5) in Phase 2 zusammen mit der Lernstatistik bzw. den Refresh-Tokens angelegt. Ich habe sie im Pull Request geprüft.

### Beispiel 2: Datenbankschema mit Drizzle

**Kontext**
- Phase: Implementierung
- Problem: Ich wollte das Datenbankschema als Drizzle-Schema in TypeScript umsetzen.
- Vorher selbst überlegt/versucht: Ich hatte das erste Schema selbst geschrieben.

**Interaktion**
- KI-System und Modell: Claude-Chat (Opus 5.5)
- Mein Prompt: mein Schema als Code mit der Frage „was sagst du hierzu?“
- Wesentliche Antwort: Mehrere Felder wie die Rückseite oder das Datum konnten leer sein, weil `.notNull()` fehlte.
- Weitere Prompts: Insgesamt vier Runden, in denen ich jeweils die erzeugte SQL-Migration oder das überarbeitete Schema geschickt habe. Dabei fand die KI weitere Fehler in meinen eigenen Korrekturen: Der Check `box >= 0` hätte Fach 0 erlaubt, und eine überzählige `}` im SQL-Text hätte die Migration mit einem Syntaxfehler abbrechen lassen.

**Reflexion**
- Hilfreich: Durch die Prüfung konnte ich Fehler beheben, bevor sie auftreten, zum Beispiel unvollständige Karten ohne Rückseite.
- Falsch/unvollständig/unpassend: Keine die ich erkannt habe.
- Überprüft durch: Kontrolle der von drizzle-kit erzeugten SQL-Migration und einen Test gegen eine echte Datenbank, bei dem Fach 0 abgelehnt wurde.
- Übernommen/verändert/verworfen: notNull, Standardwerte und Check übernommen,
  Indizes verworfen: (empfand ich damals als nicht unbedingt nötig für die App)
  - cards_deck_id_idx auf cards.deck_id, damit „alle Karten eines Decks“ schnell gefunden werden
  - decks_user_id_idx auf decks.user_id, damit „alle Decks eines Nutzers“ schnell gefunden werden
---
## Phase 2:
Umsetzung mit Claude Code. Auf dieser Basis hat sich die KI an meine Architekturentscheidungen gehalten und darauf aufgebaut. Neue Funktionen sind so entstanden:

1. Ich habe Claude Code (Sonnet 5.5) das Problem erklärt, und Claude Code hat daraus ein GitHub-Issue geschrieben.
2. Ich habe geprüft, ob das Issue meinen Anforderungen entspricht.
3. Claude Code hat es umgesetzt und mit Vitest Tests zu den neuen Funktionen geschrieben.
4. Ein zweiter Agent (claude-review.yml) hat den Pull Request auf mögliche Fehler und auf die Einhaltung der Architektur geprüft.
5. Mit Claude Code habe ich besprochen, welche der vorgeschlagenen Änderungen nötig und welche für mein Projekt überdimensioniert sind.
6. Die Änderungen wurden umgesetzt und erneut geprüft. Zusätzlich hat die CI-Pipeline auf GitHub das Projekt gebaut, die Tests ausgeführt und ESLint geprüft.
7. Vor dem Merge in develop habe ich neue Funktionen selbst im Browser getestet.

So sind weite Teile des Frontends (Einstellungen, Karten, Decks, beide Lernmodi, Hell-Dunkel Modus Dashboard ) die Erneuerung der Tokens über Refresh-Tokens, die Sprachumstellung und die KI-Anbindung im Lernmodus entstanden.

---
### Beispiel 3: Refresh-Tokens für längere Sitzungen

**Kontext**
- Phase: Implementierung und Debugging
- Problem: Nutzer wurden nach Ablauf des Access-Tokens (15 Minuten) automatisch abgemeldet, auch mitten im Lernen.
- Vorher selbst überlegt: Am einfachsten wäre gewesen, das Access-Token deutlich länger gültig zu machen, z. B. zwei Tage. Das habe ich aus Sicherheitsgründen verworfen: Wer ein gestohlenes Token besitzt, kann damit alles tun, was auch der Nutzer kann, und zwar so lange, wie das Token gültig ist. Weil ich das Token-Verfahren sicher umsetzen wollte, habe ich Claude Code gebeten, sich am OWASP Cheat Sheet zu orientieren und die dortigen Best Practices im Rahmen meiner App umzusetzen.


**Interaktion**
- KI-System und Modell: Claude Code (Sonnet 5.5), Review durch den Workflow `claude-review.yml`
- Mein Prompt: "Wenn das Access Token nach 15mi abläuft muss sich der Nutzer neu anmelden deshalb würde ich vorschlagen gucken wir uns mal zusammen das Refresh Token System an kannst du dafür ein Issue aufmachen und auch bei OWASP cheat sheet zu dem Thema die BestPracites raussuchen"
- Wesentliche Antwort: Claude Code hat das Problem in [Issue #17](https://github.com/PhilipWie/flashcards-app/issues/17) beschrieben und in [PR #40](https://github.com/PhilipWie/flashcards-app/pull/40) umgesetzt: rotierende Refresh-Tokens in einem HttpOnly-Cookie und eine automatische Erneuerung des Access-Tokens im Frontend.
- Weitere Prompts: Der Review-Agent hatte mehrere Anmerkungen. Zum Beispiel berücksichtigte die Prüfung für mehrere Browser-Tabs nicht, ob ein Token bereits ersetzt wurde (`replaced_at`). Daraufhin habe ich mit Claude Code besprochen, welche Anmerkungen umgesetzt werden. Es folgten zwei Korrekturen für Wettlaufsituationen zwischen Abmelden, Token-Erneuerung und mehreren Tabs.

**Reflexion**
- Hilfreich: Ohne KI hätte ich nicht ein Refresh Token System mit OWASP Best Practices umsetzen können, da mir die Zeit und das Know How gefehlt haben.
- Falsch/unvollständig/unpassend: Auch Claude code hat mehrere kleine Fehler eingebaut, welche bei einem tiefen Sicherheits Test gefunden worden wären. (siehe Review)
- Überprüft durch: Review-Agent, automatische Tests (`client.test.ts`, `refreshTokens.test.ts`), CI und eigener Test im Browser durch setzen des access tokens auf 1min und warten was passiert und testen das erst ein 401 kommt und dann das refresh token über http Only geschickt wird. [Kommentar](https://github.com/PhilipWie/flashcards-app/pull/40#issuecomment-7238646482)
---

### Weitere Einsätze.
Das gläserne Basis-Design der Oberfläche habe ich im Claude-Chat (Opus 5.5) entworfen, daraus sind die beiden CSS-Dateien mit den Design-Tokens entstanden, an die sich Claude Code beim Frontend gehalten hat.
Außerdem hat mir Claude bei den Mermaid-Diagrammen geholfen, die technische Referenz unter docs/technical_docu vollständig erstellt und mich beim sprachlichen Überarbeiten dieser Dokumentation unterstützt.
Zudem wurde Claude Opus 5.5 dafür benutzt die Sätze, Rechtschreibung und Grammatik in der Dokumentation zu glätten und mir tipps gegeben was ich wo reinschreiben kann.

### Gesamtreflexion

**Welche Tätigkeiten würde ich künftig bevorzugt an KI delegieren?**<br>
Sobald eine durchdachte Architektur über den gesamten Stack (Datenbank, Backend, Frontend) und die passenden Technologien eingerichtet sind, kann KI sehr viel Arbeit übernehmen. Über die Anbindung an GitHub mit der GitHub CLI würde ich KI Issues schreiben, umsetzen und reviewen lassen, weil ich durch die feste Architektur Vertrauen in die Ergebnisse entwickelt habe. Jedes Issue würde ich aber weiterhin vor der Umsetzung lesen und jeden Pull Request selbst im Browser testen, weil sich darin manchmal kleine Abweichungen von der Architektur oder ganz neue Abhängigkeiten finden.
Außerdem ist KI sehr hilfreich beim Brainstormen für neue Projekte: welche Technologien passen und welche Vor- und Nachteile Technologien und Architekturen haben. Auch das Schreiben von Tests würde ich an KI abgeben.
KI ist ebenfalls stark darin, bestehende Programme zu verbessern und Sicherheitsmaßnahmen umzusetzen. Trotzdem würde ich immer mindestens eine zweite KI darüber schauen lassen, weil es oft zu kleinen, unnötigen Fehlern kommt.
<br><br>
**Welche Tätigkeiten würde ich bewusst selbst durchführen?**<br>
Den Entwurf der ersten Architektur und die Auswahl der Technologien würde ich immer selbst übernehmen. Nur wenn ich diese Grundlage selbst gelegt habe, kann ich der KI später vertrauen, weil ich erkenne, ob sich ihre Vorschläge daran halten.
Ein neues System oder Framework würde ich außerdem zuerst selbst umsetzen oder zumindest vollständig verstehen, bevor ich Aufgaben daran an die KI abgebe. So bin ich in diesem Projekt vorgegangen: In Phase 1 habe ich die Grundlage weitgehend selbst gebaut, erst in Phase 2 hat Claude Code größere Teile übernommen. Dadurch kann ich bei Fehlern oder unerwünschten Änderungen selbst eingreifen und verstehe, warum etwas funktioniert oder nicht.
Neben dem Lesen der Issues und dem Test im Browser würde ich außerdem selbst kontrollieren, dass für neue Funktionen Testfälle vorgesehen sind.

**Welche Fehler hätte ich ohne eigene Fachkenntnisse oder Tests möglicherweise nicht entdeckt?**<br>

- Beispiel 1: Fehlende Maximallängen erzeugen auch keinen Fehler, sondern nur eine Lücke, die erst bei einem Angriff auffällt.
- Beispiel 2: box >= 0 und fehlende notNull erzeugen keine Fehlermeldung. Die App wäre gelaufen, bis irgendwann eine Karte in Fach 0 oder ohne Rückseite gelandet wäre.
- Beispiel 3: Die Wettlaufsituationen zwischen mehreren Tabs beim Refresh-Token. Die treten nur bei ungünstigem Timing auf, beim normalen Klicken im Browser hätte ich die wahrscheinlich nie gesehen. Gefunden hat sie der Review-Agent.
<br>
- Abweichungen von der Architektur oder neue unnötige Dependencies erkenne meistens nur ich. Da muss man glück haben das der Review Agent das mitbekommt. 
Vorgaben wie zB. die OWASP cheatCheats gebe ich im Prompt mit an, da ich diese kenne das macht eine KI nicht automatisch.

**Wie hat sich meine Art, Aufgaben zu formulieren und KI-Ergebnisse zu prüfen, im Verlauf des Projekts verändert?**<br>
Nicht wirklich viel, ich lese die Antworten des Review Agenten nun häufiger durch da dieser oft kleine aber feine Lücken findet.

**Was ist meine wichtigste Erkenntnis für zukünftige Softwareprojekte?**<br>
Wenn man eine gut durchdachte Architektur, Projektplanung und Technologien vorher festlegt ist es möglich mithilfe von Issues KI auch schwierigere Aufgaben wie zB. das Refresh Token Issue zu übergeben.

