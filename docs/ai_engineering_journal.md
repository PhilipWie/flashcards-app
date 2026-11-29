## AI Engineering Journal
Ich habe das Projekt in zwei Phasen gebaut.

Phase 1: Architektur. In der ersten Phase habe ich die Grundlage aufgebaut: Backend, Datenbank, Docker, Frontend sowie die Backend-Routen für Registrierung, Anmeldung, Decks und Karten, die Authentifizierung in der Middleware und das Rate Limiting.
Die KI hat mir in dieser Phase vor allem gesagt, was ich umsetzen soll, und den Großteil davon habe ich selbst programmiert.
Festgelegt war das in einer CLAUDE.md, die Claude Code ausdrücklich angewiesen hat, mir Anweisungen und Verbesserungsvorschläge zu geben, statt den Code selbst zu schreiben.

Den Claude-Chat (Opus 5.5) habe ich als Berater und Reviewer genutzt: für Technologieentscheidungen (z. B. PostgreSQL statt SQLite, Drizzle statt Prisma) und zur Überprüfung meines Datenmodells und meines Codes.
Das Grundgerüst des Backends, die docker-compose.yml und ein erster Entwurf der Datenbankanbindung stammen von der KI. Diese Dateien habe ich mir, wie auch anderen Code, von Claude Code erklären lassen, um sie zu verstehen und weiterzuentwickeln.
Das Datenbankschema habe ich selbst geschrieben.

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
- Falsch/unvollständig/unpassend:
- Überprüft durch: Kontrolle der von drizzle-kit erzeugten SQL-Migration und einen Test gegen eine echte Datenbank, bei dem Fach 0 abgelehnt wurde.
- Übernommen/verändert/verworfen: notNull, Standardwerte und Check übernommen,
  Indizes verworfen: (empfand ich damals als nicht unbedingt nötig für die App)
- cards_deck_id_idx auf cards.deck_id, damit „alle Karten eines Decks“ schnell gefunden werden
- decks_user_id_idx auf decks.user_id, damit „alle Decks eines Nutzers“ schnell gefunden werden

Phase 2: Umsetzung mit Claude Code. Auf dieser Basis hat sich die KI an meine Architekturentscheidungen gehalten und darauf aufgebaut. Neue Funktionen sind so entstanden:

1. Ich habe Claude Code (Sonnet 5.5) das Problem erklärt, und Claude Code hat daraus ein GitHub-Issue geschrieben.
2. Ich habe geprüft, ob das Issue meinen Anforderungen entspricht.
3. Claude Code hat es umgesetzt und mit Vitest Tests zu den neuen Funktionen geschrieben.
4. Ein zweiter Agent (claude-review.yml) hat den Pull Request auf mögliche Fehler und auf die Einhaltung der Architektur geprüft.
5. Mit Claude Code habe ich besprochen, welche der vorgeschlagenen Änderungen nötig und welche für mein Projekt überdimensioniert sind.
6. Die Änderungen wurden umgesetzt und erneut geprüft. Zusätzlich hat die CI-Pipeline auf GitHub das Projekt gebaut, die Tests ausgeführt und ESLint geprüft.
7. Vor dem Merge in develop habe ich neue Funktionen selbst im Browser getestet.

So sind weite Teile des Frontends (Einstellungen, Karten, Decks, beide Lernmodi, Hell-Dunkel Modus Dashboard ) die Erneuerung der Tokens über Refresh-Tokens, die Sprachumstellung und die KI-Anbindung im Lernmodus entstanden.

markdown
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


Weitere Einsätze. Das gläserne Basis-Design der Oberfläche habe ich im Claude-Chat (Opus 5.5) entworfen, daraus sind die beiden CSS-Dateien mit den Design-Tokens entstanden, an die sich Claude Code beim Frontend gehalten hat. Außerdem hat mir Claude bei den Mermaid-Diagrammen geholfen, die technische Referenz unter docs/technical_docu vollständig erstellt und mich beim sprachlichen Überarbeiten dieser Dokumentation unterstützt. Zudem wurde Claude Opus 5.5 dafür benutzt die Sätze, Rechtschreibung und Grammatik in der Dokumentation zu glätten.
