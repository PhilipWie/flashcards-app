
  <p align="center">
    <img src="docs/Attachements/FHDW_Logo.png" alt="FHDW" width="300">
        <br>
    <p>
        <h4 align="center">Philip Wiemer MFAX424B</h4>
        <h6 align="center">Projekt Webentwicklung</h6>
    </p>
  </p>

---
> Für Details zu Setup, API, Authentifizierung, KI-Anbindung und Tests gibt es eine [technische Referenz](docs/technical_docu/README.md). <br>
> Sie wurde überwiegend mit KI (Claude Code (Sonnet 5.5)) erstellt und von mir inhaltlich überflogen und dient als **Nachschlagewerk**.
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
 - Node js mit TypeScript Backend
 - React Frontend
 - Drizzle ORM
 - Postgre SQL Datenbank
## Architektur
## AI Engineering Journal
## Qualitätssicherung
## Fazit

1. [Technische Dokumentation](technical_docu/README.md) (KI generiert) dient als Nachschlagewerk.

***
Author: [PhilipWie -> github](https://github.com/PhilipWie)

