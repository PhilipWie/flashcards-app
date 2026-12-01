
  <p align="center">
    <img src="docs/Attachements/FHDW_Logo.png" alt="FHDW" width="300">
    <img src="docs/Attachements/flc_Logo.png" alt="Flashcards Logo" width="356">
        <br>
    <p>
        <h1 align="center">Flashcards-App</h1>
        <h4 align="center">Philip Wiemer MFAX424B</h4>
        <h6 align="center">Projekt Webentwicklung</h6>
    </p>
  </p>

---
> Für Details zu Setup, API, Authentifizierung, KI-Anbindung und Tests gibt es eine [technische Referenz](docs/technical_docu/README.md). <br>
> Sie wurde überwiegend mit KI (Claude Code (Sonnet 5.5)) erstellt und von mir inhaltlich überflogen und dient als **Nachschlagewerk**.
> Die präsentierte Powerpoint ist hier abrufbar: [Powerpoint](docs/Attachements/Flashcards-App.pdf)
---

## Ziel & Motivation
##### Ziel
 Karteikarten Web-App um das lernen mit Karteikarten zu vereinfachen und digitalisieren.<br>
 Die Web-App dient dazu neue Karteikarten einfach online zu erstellen, in Ordnern zu organisieren und zu lernen.

##### Problem
 Um neue Themen zu erlernen oder sich auf Prüfungen vorzubereiten gibt es unterschiedliche Lernmehtoden.
 Mithilfe von Karteikarten lassen sich neue Inhalte einfach abfragen und testen.
 Nur leider liegen diese nicht immer griffbereit, dazu müssen diese selbst organisieret werden.
 Das bedeutet der Nutzer muss im Blick behalten welche Karteikarten er schon kann und welche nicht.

##### Motivation
Ich als Student greife beim erlernen neuer Themenfelder gerne auf repetitive Lernmethode zurück. Eine davon sind Karteikarten, da habe ich die online Karteikartenlösung **Remnote** genutzt. 
Da ich von dieser jedoch nicht den ganzen Funktionsumfang benötige und viele KI-Features der App hinter den Abo-Stufen verschlossen sind habe ich mir gedacht eine Karteikarten App selbst zu bauen die die Features hat die ich benötige.


#### Lösung
Eine Lernkarten-App als Web-App mit eigenem Server
 - Nutzer können sich mit einem eigenen Konto anmelden um ihre spezifischen Karteikarten unter ihrem Konto gespeichert zu haben.
 - Nutzer können Ordner je nach Fach und Aufgabe anlegen.
 - Ein Lernmodus wo eine Karte angezeigt wird und der Nutzer angibt ob er es wusste oder nicht.
 - Ein System wodurch Karten die der Nutzer wusste seltener dran kommen als welche die er nicht wusste.
 - Der Fortschritt liegt in einer Datenbank auf dem Server und ist auf jedem Gerät verfügbar.

## Anforderungen nach MoSCoW
Stand: ☑ umgesetzt · ☐ offen · – bewusst nicht geplant

#### Must have
| Status | Anforderung               | Beschreibung                                                                              |
|:------:|---------------------------|-------------------------------------------------------------------------------------------|
| ☑ | Client-Server Architektur | React-Frontend (Client) Express-Backend (Server)                                          |
| ☑ | Browser Kompatibilität    | lauffähig in aktuellen Standardbrowsern (Chrome, Firefox, Edge, Safari), in allen vier getestet |
| ☑ | Anmelden- Abmelden        | Anmeldung mit E-Mail und Passwort.                                                        |
| ☑ | Registrieren              | Nutzer kann sich mit E-Mail und Passwort registrieren                                     |
| ☑ | Karten verwalten          | Karten können in Ordnern kategorisiert werden, Karten können erstellt und gelöscht werden |
| ☑ | Lernmodus                 | Karten anzeigen, umdrehen und mit gewusst oder nicht gewusst antworten                    |
| ☑ | Server Speicherung        | Karten , Ordner und Nutzerdaten werden auf dem Server gespeichert                         |

#### Should have
| Status | Anforderung                  | Beschreibung                                                                               |
|:------:|------------------------------|--------------------------------------------------------------------------------------------|
| ☑ | Lernsystem wie zB. (Leitner) | Karten die schwieriger sind werden öfter wiederholt einfache weniger. Logik auf dem server |
| ☑ | Continous Integration        | Github baut das Projekt bei jedem Push                                                     |
| ☑ | Filterung                    | Filtern nach "Nur nicht gelernte Karten lernen" und ähnliche (tbd)                         |
| ☑ | Rudimentäre Lernstatistik    | Statistiken über die Lernhistorie                                                          |
| ☑ | Dokumentation                | Aufbau und Technische Dokumentation wie zB. (API) im Repository                            |

#### Could have
| Status | Anforderung                           | Beschreibung                                                                                                                                             |
|:------:|---------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| ☐ | Karten mit KI erstellen               | Nutzer können zB. (md) Notizen hochladen und eine KI erstellt darauf basierend Karteikarten                                                              |
| ☑ | Automatische KI Bewertung beim Lernen | Ein Textfeld wird im Lernmodus angezeigt wo der Nutzer seine Antwort schreiben kann eine KI bewertet diese und beurteilt den Lernbedarf bei dieser Karte |

#### Zusätzlich umgesetzt
| Status | Anforderung | Beschreibung |
|:------:|-------------|--------------|
| ☑ | KI-Chat zur Karte | Nach dem Umdrehen Fragen zur Karte an die KI stellen |
| ☑ | Mehrsprachigkeit | Oberfläche auf Deutsch und Englisch umschaltbar |
| ☑ | Längere Sitzungen | Refresh-Tokens: angemeldet bleiben, ohne dass das Access-Token lange gilt |

#### Won't have
| Status | Anforderung                           | Beschreibung                                                               |
|:------:|---------------------------------------|----------------------------------------------------------------------------|
| – | Native Mobile-App                     | Eine eigene spezifische App für Andoid und oder Ios ist noch nicht geplant |
| – | Bilder und Audio                      | Bilder und Audio bei Karteikarten                                          |
| – | Interaktivität                        | Ein zusammenarbeiten (Lernen) ist nicht vorgesehen                         |

## Technologien
###### Node.js + Express + Typescript
Für das Backend wollte ich eine einfache, schlanke Laufzeitumgebung mit eingebautem Paketmanager (npm) und eine einheitliche, typsichere Sprache im gesamten Projekt, also in Client und Server.
Für Express habe ich mich entschieden, da es die komplexe Verarbeitung von HTTP- und REST-Anfragen in einfach programmierbaren und verständlichen Funktionen kapselt und viele vordefinierte Funktionen mitbringt, zum Beispiel das Routing und Middleware wie express.json().
###### React Frontend
Da ich im Vorfeld noch nicht viel Erfahrung in der professionellen Frontend-Entwicklung hatte, habe ich mich für React entschieden.
Es ist sehr bekannt und strukturiert die Oberfläche in Komponenten. Außerdem unterstützt es mein TypeScript-Setup.
###### Vite
Ich habe mich für Vite als Entwicklungsserver entschieden, da Änderungen beim Speichern sofort im Browser sichtbar sind und es zugleich als Build-Werkzeug dient. 
Dabei übersetzt es TypeScript zu JavaScript, die Typprüfung übernimmt vorher der TypeScript-Compiler. Außerdem baut das Testframework **Vitest** auf Vite auf und nutzt dieselbe Konfiguration. Deshalb musste nichts neues für die Testcases konfiguriert werden. 
###### Docker
Für Docker habe ich mich entschieden, da ich lokal über Colima bereits einen Docker-Daemon laufen hatte und die PostgreSQL-Datenbank in einem Container betreiben wollte.
###### Drizzle ORM
Für Drizzle ORM habe ich mich entschieden, da die Abfragen stark an SQL erinnern, dessen Syntax ich beherrsche, und das Schema direkt in TypeScript geschrieben wird.
Zudem wollte ich ein ORM, damit sich Änderungen an der Datenbank einfach über Migrationen übernehmen lassen.
Außerdem schützt es vor SQL-Injection, da Werte getrennt vom SQL-Befehl an die Datenbank übergeben und nie als Teil der Abfrage ausgeführt werden.
###### Postgre SQL Datenbank 
Ich habe mich für eine PostgreSQL Datenbank entschieden da ich eine praxisorientierte Lösung im Vergleich zu SQLlite bevorzugt habe. 
Da Postgre einen eigenen Datenbankserver hat und ich ein Schema mit Datentypen benutze.

## Architektur
Vorgabe war eine Client-Server-Architektur. Zusätzlich wollte ich einen persistenten Datenspeicher und habe mich deshalb für eine PostgreSQL-Datenbank mit einem Docker-Volume entschieden.
Außerdem war mir eine sichere Architektur wichtig: Sicherheitskritische Vorgänge wie die Authentifizierung und die Ausgabe und Prüfung von Tokens sowie die gesamte Fachlogik laufen im Backend.
Das Frontend zeigt die Daten an und nimmt Eingaben entgegen, alle Entscheidungen trifft aber der Server.

```mermaid
%%{init: {"themeVariables": {"fontSize": "16px"}, "flowchart": {"nodeSpacing": 40, "rankSpacing": 70, "wrappingWidth": 320}}}%%
flowchart LR
    subgraph Browser["<b>Browser (Client)</b>"]
        LS[("localStorage<br/>Access-Token, Einstellungen")]
        UI["React-Frontend<br/>Vite, React Router"]
        CK[("HttpOnly-Cookie<br/>Refresh-Token")]
    end

    subgraph Server["<b>Backend (Node.js, Express 5)</b>"]
        MW["Middleware<br/>Auth, CORS, CSRF, Rate Limit"]
        R["Routen<br/>/api/..."]
    end

    subgraph Docker["<b>Docker</b>"]
        DB[("PostgreSQL 18")]
        VOL[("Volume db-data<br/>persistente Daten")]
    end

    OR["OpenRouter<br/>KI-Modell"]

    LS <--> UI
    UI -- "<b>HTTP/JSON</b><br/>Bearer-Token" --> MW
    CK -. "<b>nur /api/auth/*</b>" .-> MW
    MW --> R
    R -- "<b>Drizzle ORM</b>" --> DB
    DB --- VOL
    R -- "<b>HTTPS</b><br/>Key nur im Backend" --> OR

    classDef client fill:#ffe4e5,stroke:#d0343d,stroke-width:2px,color:#2b1a1d,font-weight:bold
    classDef server fill:#ffcacd,stroke:#a92830,stroke-width:2px,color:#2b1a1d,font-weight:bold
    classDef storage fill:#ffffff,stroke:#f2545b,stroke-width:2px,color:#2b1a1d,font-weight:bold
    classDef data fill:#dbe8f6,stroke:#3b6ea5,stroke-width:2px,color:#16283d,font-weight:bold
    classDef external fill:#f1edf7,stroke:#6b5a8e,stroke-width:2px,stroke-dasharray:6 4,color:#241c33,font-weight:bold

    class UI client
    class LS,CK storage
    class MW,R server
    class DB,VOL data
    class OR external

    style Browser fill:#fff5f5,stroke:#f2545b,stroke-width:2px,color:#2b1a1d
    style Server fill:#fff5f5,stroke:#d0343d,stroke-width:2px,color:#2b1a1d
    style Docker fill:#f2f7fc,stroke:#3b6ea5,stroke-width:2px,color:#16283d
```
*Abbildung 1: Architektur der Flashcards-App. Inhalt und Aufbau der Architektur: eigenIe Arbeit. Grafische Umsetzung als Mermaid-Diagramm mit Unterstützung von Claude-Opus 5.5 (Anthropic).*

### Datenmodell
Die Datenbank besteht aus fünf Tabellen. Die Tabelle users dient der Nutzerverwaltung (email, password_hash), die Tabelle decks organisiert die Karteikarten in Decks pro Nutzer. Die Tabelle cards bildet eine Karteikarte mit Vorder- und Rückseite ab und gehört genau zu einem Deck. Wem eine Karte gehört, ergibt sich über das Deck. In der Karte selbst liegen auch die Felder für die Leitner-Logik: das aktuelle Fach (box) und das nächste Wiederholungsdatum (next_review). Die Tabelle reviews speichert jede Antwort mit correct und reviewed_at als Lernhistorie für die Statistik.
Zu guter Letzt dient die Tabelle refresh_tokens der sicheren Verwaltung der Refresh-Tokens, mit denen neue Access-Tokens ausgestellt werden. Gespeichert wird dabei nur ein Hash des Tokens. Alle Tokens einer Anmeldung teilen sich eine family_id: Wird ein bereits ersetztes Refresh-Token erneut verwendet, deutet das auf einen Diebstahl hin, und die gesamte Familie wird ungültig.
Die Tabellen users, decks und cards habe ich selbst entworfen, reviews und refresh_tokens sind später mit KI-Unterstützung entstanden. Die genaue Aufgabenverteilung steht im [AI-Engineering Journal](docs/ai_engineering_journal.md).
```mermaid
erDiagram
    users ||--o{ decks : "besitzt"
    decks ||--o{ cards : "enthält"
    cards ||--o{ reviews : "hat"
    users ||--o{ refresh_tokens : "ist angemeldet mit"
 
    users {
        integer id PK "Identity"
        text email UK "NOT NULL"
        text password_hash "NOT NULL, argon2id-Hash"
        timestamptz created_at "NOT NULL, Standard: now()"
    }
 
    decks {
        integer id PK "Identity"
        integer user_id FK "NOT NULL, ON DELETE CASCADE"
        text name "NOT NULL"
        timestamptz created_at "NOT NULL, Standard: now()"
    }
 
    cards {
        integer id PK "Identity"
        integer deck_id FK "NOT NULL, ON DELETE CASCADE"
        text front "NOT NULL"
        text back "NOT NULL"
        integer box "NOT NULL, Standard: 1, CHECK 1 bis 5"
        date next_review "NOT NULL, Standard: CURRENT_DATE"
        timestamptz created_at "NOT NULL, Standard: now()"
    }

    reviews {
        integer id PK "Identity"
        integer card_id FK "NOT NULL, ON DELETE CASCADE, Index"
        boolean correct "NOT NULL"
        timestamptz reviewed_at "NOT NULL, Standard: now()"
    }

    refresh_tokens {
        integer id PK "Identity"
        integer user_id FK "NOT NULL, ON DELETE CASCADE"
        uuid family_id "NOT NULL, Index, eine Anmeldung"
        text token_hash UK "NOT NULL, SHA-256"
        timestamptz session_started_at "NOT NULL, Login-Zeitpunkt"
        timestamptz expires_at "NOT NULL, Index"
        timestamptz replaced_at "NULL, bei Rotation"
        timestamptz revoked_at "NULL, bei Logout oder Diebstahl"
        timestamptz created_at "NOT NULL, Standard: now()"
    }
```
*Abbildung 2: ERM des Datenmodells, Grafische Umsetzung als Mermaid-Diagramm mit Unterstützung von Claude-Opus 5.5 (Anthropic).*

### Backend Aufbau
```
backend/src/
├── index.ts / app.ts   
├── middleware/         
├── routes/             
├── lib/                
└── db/                 
```
Das Backend ist so aufgebaut, dass es Zuständigketien trennt. 
- Die Middleware prüft Authentifizierung, CSRF (ob die Anfrage von der richtigen Seite kommt) und Rate Limit
- Die Routen nehmen Anfragen an und geben das Ergebnis (Daten) zurück, dazu validieren sie die Angaben.
- Die Fachlogik liegt in lib also Leitner-Fach Logik, Statistik, Tokens prüfen. Kennt nichts über HTTP (werte rein, werte raus).
- Das db Schema und Verbindung zur migration liegen in db/
- index.ts startet den Server und app.ts beschreibt den Aufbau der Routen und Middleware damiteinhergehend.
Durch die Trennung der Zuständigkeiten ist die Fachlogik sehr gut testbar. Funktionen bekommen direkt alles was sie brauchen, geben ein Ergebnis zurück und ändern sonst nnichts.

### Aufbau des Frontends

```
frontend/src/
├── main.tsx / App.tsx
├── pages/
├── features/
├── components/
├── api/
├── hooks/
├── lib/
├── i18n/
├── styles/
└── types/
```

Das Frontend ist nach dem gleichen Prinzip aufgeteilt wie das Backend:
- **main.tsx** legt die globalen Styles, Übersetzungen und das Routing fest und startet react im root div.
- **App.tsx** legt mit React Router die Seiten und ihre Adressen fest. Seiten wie Decks oder Lernmodus sind über `ProtectedRoute` nur für angemeldete Nutzer erreichbar, Login und Registrierung über `GuestRoute` nur für nicht angemeldete.
- **pages/** Eine Datei pro Seite, lädt die Daten und setzt die Bausteine zusammen.
- **features/** Enthält die Bausteine zu einer Seite.
- **api/** bündelt die Kommunikation mit dem Backend.
- **lib/** enthält Hilfsfunktionen wie Mischen oder Filtern der Karten
- **hooks/** enthält wiederverwendbare Logik. (Übersetzungen, (Hell,Dunkel)..)

Durch den zentralen API-Client muss keine Seite selbst wissen, wie Tokens oder Fehler behandelt werden. Das Frontend zeigt Daten an und nimmt Eingaben entgegen, die fachlichen Entscheidung trifft das Backend.

#### Authentifizierung
Nutzer registrieren sich mit E-Mail-Adresse und Passwort und melden sich damit an. Eine Bestätigungs-E-Mail wird nicht verschickt, das Backend prüft nur, ob die Adresse gültig aufgebaut ist.
Nach der Anmeldung erhält der Nutzer ein Access-Token, das 15 Minuten gültig ist. Es liegt im localStorage und wird bei jeder Anfrage mitgeschickt. Läuft es ab, holt der API-Client automatisch mit dem Refresh-Token aus einem HttpOnly-Cookie ein neues.
Warum die Tokens so aufgeteilt sind, beschreibe ich im Abschnitt [Sicherheit](#sicherheit).

 ## Qualitätssicherung

  ### Statische Analyse
  Backend und Frontend sind in TypeScript im `strict`-Modus geschrieben, sodass Typfehler auffallen, bevor der Code läuft. Im Backend ist `"strict": true` in der `tsconfig.json` gesetzt, im Frontend ist der Modus ab TypeScript 6 standardmäßig aktiv. Im Frontend prüft
  zusätzlich ESLint den Code auf typische Fehler, zum Beispiel falsch verwendete React-Hooks. Das Backend wird nur durch den TypeScript-Compiler geprüft, ein Linter ist dort nicht eingerichtet.

  ### Automatische Tests
  Backend und Frontend werden mit Vitest getestet, insgesamt mit rund 130 Testfällen. Geprüft werden vier Arten von Code:

  - **Fachlogik ohne Server:** Leitner-System, Statistik und die Zustände der Refresh-Tokens
  - **API-Routen über HTTP** mit supertest, zum Beispiel `401` ohne Token und `400` bei ungültigen Eingaben
  - **React-Komponenten** mit Testing Library, so wie ein Nutzer sie bedient
  - **KI-Anbindung** mit einem simulierten `fetch`, also ohne echten API-Schlüssel und ohne Kosten

  Nicht abgedeckt sind Tests gegen die echte Datenbank und End-to-End-Tests im Browser. Eine Übersicht aller Testdateien steht in (technical docu (KI))[testing.md](docs/technical_docu/testing.md).

  ### Continuous Integration und Deployment
  Bei jedem Push und Pull Request auf `main` und `develop` läuft eine GitHub-Actions-Pipeline (`.github/workflows/ci.yml`):

  - **Backend:** Abhängigkeiten installieren, bauen, testen
  - **Frontend:** Abhängigkeiten installieren, ESLint, bauen, testen

  Continuous Deployment ist nicht umgesetzt. Die App ist für den lokalen Betrieb gedacht; ein Deployment hätte Hosting und eine gehostete Datenbank erfordert.

  ### Code-Reviews
  Jeder Pull Request wird automatisch durch Claude geprüft (`.github/workflows/claude-review.yml`), mit Fokus auf Fehler, Sicherheit nach OWASP, aktuelle Standards und die Einhaltung der Projektmuster. Die Vorschläge sind in „nötig“ und „optional für eine kleine Lern-App“
  unterteilt. Welche davon umgesetzt werden, entscheide ich selbst.

  ### Manuelle Tests
  Neue Funktionen wurden vor dem Merge im Browser getestet, beim Refresh-Token zum Beispiel mit einer verkürzten Laufzeit des Access-Tokens. Die App wurde in Chrome, Firefox, Edge und Safari getestet.

  ### Sicherheit

  Sicherheit ist ein eigenes Qualitätsmerkmal. Die Maßnahmen orientieren sich an den [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org):

  - **Tokens:** Das Access-Token liegt im `localStorage` und wäre dort bei einem XSS-Angriff auslesbar, deshalb gilt es nur 15 Minuten. Das Refresh-Token liegt in einem `HttpOnly`-Cookie, das JavaScript nicht lesen kann. Es wird bei jeder Nutzung ausgetauscht (Rotation).
  Wird ein bereits ausgetauschtes Token erneut benutzt, wird der ganze Login gesperrt (siehe (technical Doku (KI)) [Datenmodell](docs/technical_docu/Datenmodell.md)).
  - **Passwörter** werden nur als argon2-Hash gespeichert. Eine Maximallänge für Passwort und E-Mail schützt vor Überlastungsangriffen (siehe [AI Engineering Journal](docs/ai_engineering_journal.md), Beispiel 1).
  - **Zugriffsschutz:** Jede Route prüft über Karte → Deck → Nutzer, ob die angefragten Daten dem angemeldeten Nutzer gehören.
  - **SQL-Injection** wird durch parametrisierte Abfragen über Drizzle ORM verhindert.
  - **CSRF, CORS und Rate Limiting:** Die Cookie-Routen prüfen Herkunft (`Origin`) und einen eigenen Header, CORS erlaubt nur das eigene Frontend, und Login sowie Token-Erneuerung sind in der Zahl der Anfragen begrenzt.
  - **Geheimnisse** wie das JWT-Secret und der KI-Schlüssel stehen nur in der `.env`-Datei und nicht im Repository.

## Fazit

Ziel des Projekts war eine Karteikarten-App, die die Funktionen bietet, die ich selbst zum Lernen brauche, als schlanke Alternative zu Remnote.
Dieses Ziel habe ich erreicht: Alle Must- und Should-Anforderungen sind umgesetzt, von den Could-Anforderungen die KI-Bewertung beim Lernen. Zusätzlich sind ein KI-Chat zur Karte,
die Mehrsprachigkeit und längere Sitzungen über Refresh-Tokens entstanden. Zudem bin ich dazu übergegangen die App selbst zum lernen von Themen zu benutzen. 

Durch das Projekt habe ich mit Node.js, TypeScript und React mehrere Technologien kennengelernt, die ich vorher kaum eingesetzt hatte.
Besonders viel gelernt habe ich über die Absicherung der Authentifizierung: warum ein Access-Token nur kurz gültig sein sollte und wie ein Refresh-Token im HttpOnly-Cookie längere Sitzungen ermöglicht, ohne die Sicherheit zu schwächen.

Die App hat auch Grenzen. Es gibt keine Tests gegen die echte Datenbank und keine End-to-End-Tests, im Backend ist kein Linter eingerichtet, und bei der Registrierung wird keine Bestätigungs-E-Mail verschickt.
Außerdem läuft die App bisher nur lokal. Das wären aber alles in Zukunf umsetzbare nächste Schritte.
Ausserdem könnte man die App einmal in einer VM mit einem Penetration Test wie ZAP Testen um Sicherheitsschwachstellen zu identifizieren. <br>
Meinen Einsatz von Künstlicher Intelligenz in dem Projekt beschreibe ich hier: [AI_Engineering_Journal](docs/ai_engineering_journal.md)

---
1. [AI_Engineering_Journal](docs/ai_engineering_journal.md)
2. [Technische Dokumentation](docs/technical_docu/README.md) (KI generiert) dient als Nachschlagewerk.

***
Author: [PhilipWie -> github](https://github.com/PhilipWie)

