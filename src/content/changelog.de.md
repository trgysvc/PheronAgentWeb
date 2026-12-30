# Änderungsprotokoll

Alle wichtigen Änderungen an diesem Projekt werden in dieser Datei dokumentiert.

Das Format basiert auf [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), und dieses Projekt hält sich an [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.2] - 2026-12-30

### Hinzugefügt
- **Interaktive Offline-HTML-Dashboards (`dashboard_builder`)** — Eigenständige interaktive HTML-Dashboards mit KPI-Grids, sortierbaren Tabellen, SVG-Diagrammen und Live-Vorschau direkt im Chat.
- **Spracheingabe & Mehrsprachiger Sprachcoach** — Lokale Spracherkennung direkt in der Eingabeleiste mit 5-Sprachen-Schnellwahl (`TR`, `EN`, `DE`, `FR`, `ES`) und TTS-Tempo-Presets (`0.8×`, `1.0×`, `1.15×`).
- **Klickbare Dateilinks & Aktionskarten** — Jede erstellte oder exportierte Datei erhält einen deterministischen Dateilink sowie eine **Öffnen / Im Finder zeigen**-Karte.
- **Headless-Videobearbeitung & Lokale Transkription** — `video_processor` (FFmpeg / VideoToolbox / Apple Vision, `yt-dlp`) und `media_transcribe` (lokales Whisper / Apple Speech mit Export als `.srt`, `.vtt`, `.ass`).
- **32 Integrierte Expertenpakete & System Design** — Auf **32 Pakete** erweitert: **Graphic Design & Art Direction**, **Three.js & WebGL 3D**, **2D Motion, Whiteboard & Manim**, **Sprachtutor** (CEFR A1–C2), **Game Development Engineering** (Godot 4, Unity 6, Unreal 5.9, HTML5/Phaser) und **Fitness-Coach** (Trainingspläne, RPE/RIR, Geräte-Ersatz, HTML5-Workout-Tracker).
- **96 Native Tools: Unity 6 MCP, ArchiCAD BIM & Standard-Apps** — **Unity 6+ MCP** (`unity_engine_tool`), **Graphisoft ArchiCAD** JSON API (`archicad_bim_tool`), **Unreal Engine 5.9** und macOS-Standard-App-Abfrage/-Änderung (`app_launcher`), plus Blender 5.2 Studio-Bausteine.

### Behoben
- **Seitenleisten-Wechsel, Mikrofon-Absturz & Stabilität** — Chat-Wechsel in der Seitenleiste, fehlende Mikrofon-Berechtigungsschlüssel, Wiederholungsschleifen und Fehler-Schrittlabels behoben.
- **Tool-Routing, Dokumentintegrität & UI-Feinschliff** — Zielsprachen-Sperre im Sprach-Tutor, doppelte `\n`-Maskierung in `write_file`, verfrühte Schritt-Abschlussmeldungen, echte Aktiv/Gesamt-Tool-Zählung in Menüleiste und Analytics, vollständige Antwortauswahl/-kopie, sofortige lokale Mathematikauswertung in natürlicher Sprache sowie das Layout von Einstellungen → AI korrigiert.

## [1.1.1] - 2026-12-15

### Hinzugefügt
- **Pheron Agent Remote für iPhone (iOS 26)** — Kostenlose Begleit-App im lokalen WLAN mit TLS 1.3 + Secure Enclave QR-Kopplung, Live-Chat- und Freigabe-Spiegelung, Fortschrittsanzeigen, Local Push und EN/TR-Lokalisierung.
- **26 integrierte Fachpakete & 7 Rollenprofile** — On-Demand-Playbooks aus 9 Disziplinen (0 zusätzliche Token in normalen Chats) mit Suche, Kategoriefilter, Vorschau und optionaler Rollenwahl im Onboarding.
- **`agentskills.io` / `.skillsbundle` Import/Export & Kandidatenprüfung** — Sichere Prüfung von `SKILL.md`-Ordnern und Xcode-27+-.skillsbundle-Paketen unter **Settings → AI → Skills Options…** mit Sicherheits-, Symlink- und Skriptvorschau, **Origin & Impact**-Nachweisen, **Broad scope**-Warnung, **Undo** und **Disable / Enable / Delete / Export…**.
- **Xcode-27.3-Integrationen** — Natives String-Catalog-MCP-Workflow (`.xcstrings`) in `xcode_mcp_tool`, offizielles `xcrun lldb-mcp` (`lldb_mcp_tool`), **Import from Xcode…** (`xcrun agent skills export`) und lokale CoreSpotlight-/App-Intents-27.3-Konversationsindizierung.
- **Intelligente Eintragsprüfung (Record Verification)** — Lokales LLM prüft Mail-, Notizen- und WhatsApp-Erinnerungen vor der Anzeige; automatische 20-Fälle-Kalibrierung im Leerlauf oder über **Verify Now**.
- **Polar.sh MCP (`polar_tool`) & 108 Tools** — Offizieller Polar.sh-Remote-MCP-Server (Production & Sandbox OAuth); insgesamt 32 Dienste und 108 Tools.
- **Hybride Standortabfrage (`get_current_location`)** — Schreibgeschützte Stadt-/Bezirksabfrage (ohne Rohkoordinaten) für lokale Alltagsfragen.
- **Integrierte Hilfe & türkische Rechtstexte** — Umfangreiche Benutzer- und Einstellungsleitfäden (EN/TR) sowie türkische Datenschutz-, Lizenz- und Rückerstattungsseiten.

### Verbessert
- **11-Tab-Einstellungen & Apple HIG** — **Automations** und **Timeline** in **Settings → Advanced** zusammengelegt, Skill-Verwaltung unter **Settings → AI → Skills Options…**, Datenschutz-Verlaufssteuerung unten rechts und angepasste Cost-Berichtsgröße.
- **100 % lokale Inferenz** — OpenRouter-Cloud-Routing entfernt; alle Gespräche laufen ausschließlich auf Apple Silicon.
- **Sichereres Lernen im Hintergrund** — Fehlende API-Keys, Offline-Dienste und abgelehnte Freigaben werden nie als Regeln gespeichert.

### Behoben
- **P0-Absturz in `AccessibilityTool` (`SIGSEGV`)** — Abfragen auf das eigene Fenster laufen nun sicher auf dem Main Thread; externe Apps bleiben im Hintergrund.
- **Browser-Snapshot-Deduplizierung** — Live-Inspektionen (`browser_snapshot`, Screenshots, Konsolen-/Netzwerkprüfungen) werden nach Klicks nicht mehr fälschlich blockiert.
- **Menüleisten-Aktivierung beim Start** — Menüleistenbefehle reagieren sofort nach dem Öffnen.
- **Routing-, Parser- & Statusfehler** — Präziseres Routing für Fachpakete/Design-Prompts, erhaltene HTML/JSX/Swift-Tags, korrekte Fehlerbeschriftungen und saubere Seitenleisten-Zeitstempel.
- **Notizen, Bilder, Web-Schlagzeilen & Fachpakete** — Das Auflisten von Notizen scheitert nicht mehr an einem AppleScript-Fehler; Text, Zahlen und Codes in Bildern werden mit der Texterkennung auf dem Gerät exakt gelesen; Fragen nach Schlagzeilen werden aus der bereits geöffneten Seite beantwortet; Fachpaket-Aufgaben gehen an den richtigen Spezialisten, liefern ein vollständiges Dokument mit Platzhaltern statt eines Titels oder Rückfragen und enden, sobald das Dokument gespeichert ist.

## [1.1.0] - 2026-12-08

### Hinzugefügt
- **Report-Agent** — Berichte folgen jetzt einem festen Rechercheprozess: mehrere Suchmaschinen, tatsächlich gelesene Seiten, ein Belegregister, und jeder Satz wird aus einer zitierten Quelle geschrieben und vor der Auslieferung daran geprüft. Offizielle Quellen werden über Wikidata verifiziert, Sie können den Rechercheplan zuerst bestätigen (Einstellungen > General > Reports), und ein gestoppter Bericht liefert die bis dahin geschriebenen Abschnitte trotzdem aus.
- **Monatliche Aufgaben- & Kostenanalyse** — Einstellungen > Kosten zeigt eine Monatsübersicht und einen Bericht mit drei Tabs (Aufgaben nach Kategorie, Effizienz & Messung, Kanäle, Modelle & Tage) mit gemessenem Energieverbrauch zu Ihrem eigenen Tarif sowie Markdown-Export. Der Agent beantwortet „Was hat dieser Monat gekostet?“ mit dem neuen Tool `monthly_cost_report`.
- **Bildverständnis im Hauptmodell** — Modelle mit Vision-Tower (Qwen3.5/3.6/3.8, Gemma 3/4, Ministral 3, Devstral Small) laden mit Bildunterstützung und beantworten Bildfragen selbst, ohne zweites Modell im Speicher — auch Qwen3.5 9B auf Macs mit 16 GB.
- **LLM-Infrastruktur & Katalog** — MLX auf mlx-swift 0.33.0 / mlx-swift-lm 3.33.0 aktualisiert; Modelle werden genau so geladen, wie sie veröffentlicht wurden, mit den Sampling-Einstellungen ihres Herausgebers, und die Engine entscheidet vor jedem Download, ob ein Modell lauffähig ist. Neu: Qwen3.8 27B, NVIDIA Nemotron 3.5 Lightning 30B-A3B, LFM2.5 24B-A2B, Qwen3.5 4B 3D-Coder und MiniCPM5 2B.
- **Selbstlernendes Gedächtnis** — Hintergrundlernen wartet 45 Sekunden Leerlauf ab, gelernte Skills werden vor dem Speichern validiert, jede Skill-Änderung behält die vorherige Version, und fehlschlagende Skills werden automatisch repariert oder ausgemustert.
- **Audiobearbeitung ohne Oberfläche (`audio_processor`)** — FFmpeg-basierte Rauschunterdrückung, Normalisierung, Zuschnitt, Fade, EQ, Kompressor, Tempo, Tonhöhe und Stille-Entfernung ohne geöffneten Audio-Editor, dazu eine vollständige, verlustfreie ID3v2.3/2.4-Tag-Engine.
- **Adobe- & CAD-Integrationen** — Adobe Creativity (Cloud OAuth), Adobe Desktop Suite, Autodesk APS und eine lokale AutoCAD-/DXF-Engine mit SVG-Export.
- **Connections Hub & Dual-Era MCP** — Verbindungstest für alle 31 Dienste, ein Schlüssel- bzw. Entwicklerportal-Button überall dort, wo ein Schlüssel oder eine App nötig ist, und Redirect-URI-Kopieren mit einem Klick; MCP-Verbindungen verhandeln zuerst das Protokoll 2026-07-28 und fallen automatisch zurück. Insgesamt 105 Tools.
- **Anonyme Diagnose exportieren** (Einstellungen > Datenschutz) — Ein datenschutzbereinigtes Support-Paket ohne Chatverlauf, Pfade, E-Mails oder Tokens.
- **Live-Aktivitätsansicht & Fenster-Menü** — Eine laufende Aufgabe zeigt eine einklappbare Karte mit jedem Schritt, einer Live-Vorschau des Denkens und echten Cache-/Geschwindigkeitswerten; die App erhält ein Standard-Fenster-Menü (Minimieren, Zoomen, Chat ⌘0, Alle nach vorne bringen) und Schließen ⌘W.
- **Einmal genehmigen, Immer genehmigen oder Abbrechen** — Aktionen mit hohem Risiko zeigen Buttons unter der Genehmigungskarte (in der App "Approve Once", "Always Approve", "Cancel"). "Always Approve" speichert die Genehmigung für diese Art von Aktion; Einstellungen > Security zeigt, wie viele gespeichert sind, und Manage… listet sie zum Entfernen auf.
- **Standortantworten** — "Wo bin ich?" wird mit den Ortungsdiensten dieses Macs beantwortet, wenn die Standortberechtigung erteilt ist (Einstellungen > Permissions), in der Sprache der Frage.
- **Dateisicherungen** — Bevor der Agent eine Datei überschreibt, legt er eine Kopie im eigenen Ordner der App ab; Einstellungen > General > File Backups legt fest, wie viel Platz sie belegen dürfen.
- **OrbStack (`orbstack_control`)** — Container, Docker-Compose-Projekte und Linux-Maschinen. Container oder Befehle ausführen, einer Linux-Maschine Dateizugriff geben und Löschen fragen zuerst nach.
- **Große MoE-Modelle für Macs mit 96–512 GB** — Qwen3.5 397B-A17B und 122B-A10B (Text + Bilder), Qwen3-Coder 480B-A35B, Qwen3 235B-A22B 2507 Instruct/Thinking, Qwen3-Next 80B-A3B Instruct/Thinking, Qwen3-Coder-Next, GLM-4.7, GLM-4.5-Air und Nemotron 3 Super, mit 6-Bit- und 8-Bit-Varianten. Sie werden nur installiert, wenn Sie sie im Model Hub auswählen; die Ersteinrichtung lädt höchstens 20 GB.
- **Websuche-Schlüssel** — Serper und Brave haben eigene Karten im MCP Hub, mit einem Get-API-Key-Button und einem Live-Schlüsseltest.
- **Lizenzierung** — Eine Lizenz läuft auf einem Mac (Umzug über Einstellungen > Profile > Deactivate on This Mac…), jede Aufgabe prüft die Lizenz, und die App funktioniert bis zu 7 Tage offline.

### Behoben
- **Stabilität des Chatfensters** — Unterhaltungen bleiben getrennt (eine laufende Aufgabe erscheint nicht mehr in einem anderen Chat), Antworten erscheinen einmal und in der richtigen Reihenfolge, und eine abgeschlossene Aufgabe endet nicht mehr mit dem „planning loop“-Fehler.
- **Kopieren & Einfügen** — ⌘C, ⌘V, ⌘X, ⌘A und ⌘Z funktionieren wieder in jedem Fenster; das Bearbeiten-Menü ist zurück.
- **Audacity** — Audacity 4 (ohne Scripting-Unterstützung) wird nicht mehr gestartet; Sie werden zu Audacity 3.7.x oder `audio_processor` geleitet, und ein nicht ausgeführter Befehl wird nicht mehr als erledigt gemeldet.
- **Sendebestätigung** — Apple Mail- und Lark-Nachrichten fragen jetzt vor dem Senden nach einer Bestätigung, wie alle anderen Nachrichten-Tools.
- **Bestätigungskarten** — Lesbare Details, nur einmal angezeigt, mit dem tatsächlichen Dienst (WhatsApp oder iMessage) und Empfänger; keine Karte für einen nicht verbundenen Dienst, und eine bestätigte, aber fehlgeschlagene Aktion wird weder erneut abgefragt noch als „abgeschlossen“ gemeldet.
- **Speichern im Gedächtnis** — Türkische „…hatırla“-Anfragen werden jetzt wirklich gespeichert, und das eigene Verhalten des Assistenten wird nicht mehr als Ihre Vorliebe erfasst.
- **Verbindungsdauer** — Instagram läuft nicht mehr nach 60 Tagen ab, Slack-Tokens werden korrekt erneuert, und Stripe verbindet sich mit Stripes gehostetem Server.
- **MCP-Server während einer Aufgabe** — Browser- und andere MCP-Server werden nicht mehr 15–30 Sekunden nach dem Start mitten in einer Aufgabe beendet.
- **Engine-Start & Vision** — Die erste Anfrage nach dem Start wartet auf das Modell, statt mit „Engine not primed“ zu scheitern, und Qwen3.5-Vision-Modelle schlagen nach der ersten Antwort nicht mehr fehl.
- **Geschwindigkeit** — Die festen Anweisungen des Agenten werden zwischen Aufgaben zwischengespeichert: Wiederholte Aufgaben antworten etwa doppelt so schnell, spätere Schritte einer mehrstufigen Aufgabe dauern Sekunden.
- **Sicherheitshärtung** — Text, den der Agent in AppleScript-, JavaScript-, Python- oder Shell-Befehle einsetzt, wird maskiert und kann nie als Code ausgeführt werden. Schreiben in GitHub, Notion, Linear, Jira, Zapier, Sentry, Postgres oder Kit, das Löschen eines Ordners und Klicks auf sozialen Websites in einem mehrstufigen Plan erfordern eine Genehmigung; X- und LinkedIn-IDs werden geprüft, ein Beitrag kann keine lokale Datei und keine Adresse im lokalen Netz mehr anhängen, und MCP-Server laufen in festen Versionen.
- **Lokale API** — Anfragen brauchen das Token, das die App beim Start schreibt (die `pheron`-Befehlszeile liest es), und eine über die lokale API gesendete Genehmigung wird nicht angenommen.
- **Datenschutz** — Anmeldeprotokolle enthalten keine Tokens oder E-Mail-Adressen mehr, und die Telemetrie nutzt eine zufällige Installations-ID.
- **Zuverlässigkeit** — Eine offene Ordnerberechtigungsabfrage friert die App nicht mehr ein, Automationen verlieren keine Ausführungen mehr, und Audacity lehnt eine fehlende Eingabedatei ab und prüft, ob ein Export wirklich existiert.
- **Berichte und Dateien** — Eine Anfrage, eine Datei wie "rapor.md" zu schreiben, startet keinen Web-Recherchebericht mehr, und ein "auf dem Schreibtisch" angeforderter Bericht wird dort gespeichert.

## [1.0.7] - 2026-09-19

### Hinzugefügt
- **Xcode/Simulator-Integration** — Bindet Apples eigenen, in Xcode integrierten offiziellen MCP-Server ein: ein Xcode- oder Swift-Package-Projekt bauen/testen/lesen/schreiben und einen echten Simulator (Tippen/Tippen/Wischen, Hardwaretasten) end-to-end steuern — keine Abhängigkeit von Drittanbietern.
- **TikTok-Integration** — Bring-your-own-App-Verbindung (Einstellungen > Verbindungen > TikTok): Video oder Fotokarussell direkt veröffentlichen oder als Entwurf an den eigenen TikTok-Posteingang senden. Liest außerdem Profil-/Creator-Infos, Videoliste und Verarbeitungsstatus.
- **X (Twitter) — Lesezeichen, Folgen, Stummschalten, Blockieren, Listen & Direktnachrichten** — Erweitert um Lesezeichen, Folgen/Entfolgen, Stummschalten/Blockieren, Antworten ausblenden, Zitat-Posts, Umfragen, eigene Listen verwalten sowie Direktnachrichten senden/lesen.
- **LinkedIn — Reshare, Artikel, Mehrfachbilder, Umfragen & Dokumente** — Beiträge erneut teilen, Links mit Titel/Beschreibung teilen, bis zu 20 Bilder posten, Umfragen erstellen, Dokumente (PDF/PPT/DOC) anhängen, Call-to-Action-Button hinzufügen und veröffentlichte Beiträge bearbeiten.
- **Facebook — Seitenverwaltung & Fotoalben** — Seitenprofil aktualisieren, Fotoalben erstellen und befüllen, plus Beitrags-Insights und vollständige Reaktionsaufschlüsselung.
- **Instagram — Kommentarmoderation** — Kommentare am eigenen Beitrag aus-/einblenden, plus Lesen des eigenen Profils und der neuesten Medien.
- **Gesprächsarchiv** (Einstellungen > Daten & Datenschutz) — Opt-in, geräteinterne Suche in vergangenen iMessage/SMS-, WhatsApp- und Mail-Konversationen. Nichts wird in die Cloud gesendet; der Rohtext wird nie gespeichert, nur themenbezogene Zusammenfassungen, verschlüsselt gespeichert.
- **Jira, Slack, Notion & Zapier — jetzt vollständig live getestet und funktionsfähig**, jeweils mit einem einfacheren oder zuverlässigeren Verbindungsablauf.
- **Hooks** — Automatisch eine Folgeaufgabe ausführen, sobald ein bestimmter Tool-Aufruf erfolgreich war.

### Behoben
- **Erinnerungs-Fälligkeitsdaten** — Eine mit Datum/Uhrzeit erstellte Erinnerung konnte stillschweigend ohne Fälligkeitsdatum gespeichert werden; behoben.
- **Ablauf von Instagram-/Facebook-Token** — Beide Verbindungen konnten etwa eine Stunde nach dem Verbinden stillschweigend aufhören zu funktionieren, weil das kurzlebige Token nie gegen das echte ~60-Tage-Token getauscht wurde; behoben — einmal neu verbinden.
- **TikTok-OAuth-Zuverlässigkeit** — Drei separate Ursachen für einen generischen "scope"/"malformed request"-Fehler behoben.
- **Notion-Verbindung** — Drei separate Probleme machten das Verbinden von Notion vollständig unmöglich (falscher OAuth-Server, manuelle statt automatische Registrierung, falsche Anfragekodierung); behoben — Verbinden ist jetzt ein einziger Klick auf "Via OAuth verbinden".
- **Fehlleitung bei Social-Media-Statistiken** — Die Frage nach "Performance"-Statistiken einer Facebook-/Instagram-Seite konnte fälschlich mit der CPU/RAM-Telemetrie des Macs beantwortet werden; behoben.
- **X-Tool-Unterscheidung** — Die fünf X-Tools konnten bei einer einzelnen Anfrage verwechselt werden; jede Anfrage wird nun dem tatsächlich passenden Tool zugeordnet.
- **Gesprächs- und Skill-Abruf** — Fragen wie "Was habe ich mit X besprochen" konnten aus der Vorstellung des Modells statt aus echten Daten beantwortet werden; korrigiert.
- **Flackern der Verbindungsverfügbarkeit** — Eine verbundene Integration konnte unter hoher Systemlast kurzzeitig verschwinden, obwohl sie bereits bestätigt funktionierte; ein bestätigtes Ergebnis wird nun deutlich länger vertraut.
- **Websuche-Zuverlässigkeit** — Die Suche ist jetzt eine 5-stufige Fallback-Kette (Serper → Brave → DuckDuckGo → Google → Safari), die bei einem Fehlschlag einer Stufe echt zur nächsten übergeht, statt ganz zu stoppen; eine mehrdeutige Ein-Wort-Anfrage (z. B. "Swift 6") wird jetzt automatisch präzisiert; und die Safari-Fallback-Stufe berührt oder schließt keine Ihrer eigenen bereits geöffneten Safari-Fenster mehr.
- **Zeitüberschreitung bei langer Audioanalyse** — Eine sehr lange `music_dna`-Analyse einer großen Datei konnte mitten im Vorgang durch ein Sicherheitslimit abgebrochen werden, das nicht prüfte, ob noch Fortschritt gemacht wurde; behoben.
- **Jira-Zuverlässigkeit** — Eine Endlos-Wiederholungsschleife bei manchen Anfragen und eine erfolgreich abgeschlossene Statusänderung, die trotzdem als "fehlgeschlagen" gemeldet wurde, behoben.
- **Sentry-Wiederholungsschleife** — Das Feststecken in einer Endlosschleife, wenn Sentry noch nicht verbunden war, behoben — jetzt wird das nur einmal mitgeteilt.
- **Konsistenz der Integrations-Weiterleitung** — Anfragen zu Jira, Sentry, Linear, Slack oder Postgres wurden nun konsistent weitergeleitet.
- **Falsches Erraten von Aktionsnamen** — Jira, Linear und Slack konnten jeweils beim ersten Versuch einen plausibel wirkenden, aber nicht existierenden Aktionsnamen erraten; jedes nutzt jetzt die echte, bestätigte Aktion für gängige Vorgänge.
- **Falsch-positive erkannte Zitat-Fälschung** — Ein korrekt zitierter, echter Link konnte wegen eines eingebetteten Zeilenumbruchs, der den Vergleich verfälschte, trotzdem als erfundene Quelle abgelehnt werden; behoben.
- **Postgres-Startfehler** — Eine Inkompatibilität in einer vorgelagerten Paketabhängigkeit, die eine Postgres-Verbindung komplett am Start hindern konnte, behoben.
- **Analytics-Standardeinstellung** — Anonyme Nutzungsanalyse ist jetzt tatsächlich standardmäßig deaktiviert, passend zu dem, was Einstellungen > Datenschutz immer schon gesagt hat.
- **Xcode-Hintergrunddienst** — Die App konnte bei jedem Start stillschweigend Xcodes eigenen Hintergrunddienst für Entwicklertools starten (sichtbar als von selbst erscheinendes Hammer-Symbol in der Menüleiste), selbst wenn Xcode-Automatisierung nie genutzt wird; startet jetzt erst in dem Moment, in dem tatsächlich danach gefragt wird.
- **Ressourcenleck (Energie-Tracking & KV-Cache)** — Energie-Tracking und der KV-Cache des lokalen Modells konnten bei einem mit Fehler beendeten Task nicht freigegeben/gelöscht werden, statt nur bei einem sauberen Abschluss; an allen drei betroffenen Stellen mit Swift 6.4s neuer async-`defer`-Unterstützung geschlossen.

## [1.0.6] - 2026-08-01

### Hinzugefügt
- **Lark Suite Integration** — Bindet Lark/Feishus offiziellen MCP-Server für Nachrichten, Chats, Kalender, Base, Dokumente und Aufgaben über eine Bring-your-own-App-Verbindung ein.
- **LemonSqueezy Integration** — Direkte REST-Brücke zur Verwaltung von Bestellungen, Kunden, Abonnements, Rabatten und Lizenzschlüsseln.
- **Kit (ConvertKit) Integration** — Direkte REST-Brücke zur Verwaltung von Abonnenten, Broadcasts, Sequenzen und Tags.
- **MCP Hub Trennungsunterstützung** — Jeder verbundene Dienst hat jetzt einen Ein-Klick-Weg, um seine Zugangsdaten zu löschen und die Verbindung zu trennen.
- **Audacity Integration** — Steuern Sie eine laufende Audacity-Instanz direkt über ihr eigenes Skriptprotokoll für Audiobearbeitung und Effekte.
- **Apple Notizen, Erinnerungen & Office-Export** — Native Notizen/Erinnerungen-Unterstützung, echter Excel/PowerPoint/Word-Export aus Numbers/Keynote/Pages und Hintergrundentfernung auf dem Gerät.

### Behoben
- **Zuverlässigkeit von Websuche und Zitaten** — Eine Reihe von Problemen mit Recherche-Antworten behoben, darunter verlorene Suchergebnisse, fälschliche "unvollständige Antwort"-Ablehnungen und falsch markierte Zitate.
- **Auffindbarkeit neuer Tools** — Notizen, Erinnerungen, Hintergrundentfernung und die Office-Dokument-Tools sind jetzt bei einfachen Anfragen korrekt erreichbar.
- **Abschluss mehrstufiger Aufgaben** — Fälle behoben, in denen der Agent einen nächsten Schritt beschreiben konnte, ohne ihn auszuführen, oder einen Bericht als erledigt markierte, ohne ihn zu schreiben.
- **Zuverlässigkeit von Gedächtnis & Erinnerung** — "Merke dir das"-Anfragen werden jetzt zuverlässig gespeichert, statt stillschweigend nichts zu tun.
- **Sicherere Tool-Wiederholungslogik** — Ein nach wiederholten Fehlern deaktiviertes Tool erholt sich jetzt automatisch, und dauerhafte Einschränkungen werden sofort gemeldet statt erneut versucht.
- **Genauigkeit von Kalenderdaten** — Einen Fehler behoben, bei dem Termine stillschweigend mit einem falschen Datum gespeichert werden konnten.
- **Stripe- und Git-Integrationskorrekturen** — Stripes Aktionsset nach einer Änderung stromaufwärts korrigiert und die Git-MCP-Integration stabilisiert.
- **Sicherheit bei Datei- und Ordneroperationen** — Randfälle bei Pfadberechtigungsprüfungen und Ordner-Verschiebe-/Kopierverhalten behoben.
- **Allgemeine Zuverlässigkeit** — Kleinere Korrekturen bei Telemetrieübertragung, Browserautomatisierung, Zeitlimitbudgets und Systemlasterkennung.

## [1.0.5] - 2026-07-24

### Behoben
- **Sicherheit von Quellenangaben** — Ein Problem behoben, bei dem der Agent nicht existierende Quell-URLs, Daten oder Versionsnummern zitieren konnte, indem Sicherheitsprüfungen für Zitate in den aktiven Ausführungspfad verschoben wurden.
- **Ausführung zusammengesetzter Anfragen** — Ein Problem behoben, bei dem zusammengesetzte, mehrteilige Anfragen (z. B. gleichzeitig nach Telemetrie und Betriebssystemversion fragen) nur mit einer halben Antwort zurückkommen konnten, indem fehlende Tool-Aufrufe erzwungen werden.
- **Sicherheit bei Shell-Ausgabeumleitung** — Verhinderte, dass einfache Einzeldatei-Shell-Umleitungen (`command > file`) den Binärschutz und die Schreibsicherheitsprüfungen umgehen.
- **Bot-Erkennung & CAPTCHA-Filterung** — Die Websuche erkennt und filtert jetzt CAPTCHA-/Bot-Herausforderungsseiten von Suchmaschinen heraus, um zu verhindern, dass das Schlussfolgern durch Herausforderungstext beeinflusst wird.
- **Google-Suche JS-Stabilisierung** — Verbesserte Google-Suchergebnisabfrage durch Warten auf den Abschluss des clientseitigen JavaScript-Renderings.
- **Safari-Fallback-Robustheit** — Öffnet bei Bedarf tatsächlich sichtbare Safari-Tabs für die Such-Fallback mit klarer Berechtigungsanleitung.
- **Biometrie- & Schlüsselbund-Nebenläufigkeit** — Touch-ID-Timeout-Handling behoben und Hintergrund-Schlüsselbund-Lesevorgänge daran gehindert, Tool-Verfügbarkeitsprüfungen zu blockieren.
- **Daemon-Wiederholungslimits** — Verhindert, dass fehlgeschlagene Hintergrund-Daemon-Verbindungen unbegrenzt erneut versucht werden.

### Hinzugefügt
- **Recherche nach maßgeblichen Quellen** — Der Agent priorisiert jetzt offizielle Projektdaten, strukturierte Spezifikationen und direkte Dokumentation gegenüber Drittanbieter-Suchausschnitten.
- **Erweiterte GitHub-Toolsets** — Zugriff für GitHub Actions, Codesicherheit, Dependabot, Diskussionen, Advisories, Gists, Projekte, Labels und Benachrichtigungen hinzugefügt.

## [1.0.4] - 2026-07-06

### Hinzugefügt
- **MCP-Tool-Brücken** — Pheron Agent integriert sich jetzt mit externen Model-Context-Protocol-(MCP)-Servern, einschließlich Git, Playwright-Browserautomatisierung, Perplexity-Websuche, Stripe, GitHub, Notion, Unreal Engine und Zapier.
- **MCP Hub & Verbindungen** — Ein spezieller Karten-Raster-Assistent unter Einstellungen > Verbindungen hinzugefügt, um Zugangsdaten für externe Tool-Verbindungen einfach zu konfigurieren, zu speichern und zu testen.
- **Kontextbezogene Empfehlungen** — Der Agent schlägt jetzt vor, fehlende Integrationen unter Einstellungen > Verbindungen zu verbinden, wenn eine Aufgabe ein zugangsdatengeschütztes Tool erfordert.
- **Einheitliches Bildschirm- & Barrierefreiheits-Schlussfolgern** — Bildschirmaufnahme-Beschreibungen, OCR und AX-Baum-Analyse für kohärentere und zuverlässigere Browser-/Bildschirm-bezogene Aktionen verkettet.
- **Lokales Benutzerprofil** — Vom Agenten entdeckte Präferenzen und Benutzeridentitätsinformationen werden jetzt in einem lesbaren Markdown-Profil (`UserProfile.md`) gespeichert.
- **Neugestaltung des Leistungstabs** — Die Tabs "Zustand" und "Analytik" unter Einstellungen wurden zu einem einzigen Tab mit Echtzeit-Trenddiagrammen für CPU-, Speicher- und Geschwindigkeitsnutzung zusammengeführt.
- **Festplatten-Telemetrie-Unterstützung** — Telemetrieberichte enthalten jetzt neben CPU- und Speicherstatistiken auch den freien Speicherplatz des Startvolumes.

### Behoben
- **Kontext bei mehrteiligen Unterhaltungen** — Kontextverlust zwischen aufeinanderfolgenden Runden im selben Unterhaltungsthread behoben, sodass der Agent den unmittelbaren Kontext behält.
- **Modell-Kontextlimits** — Skalierungsprobleme beim lokalen Modell-Kontextbudget korrigiert, die nutzbare Token-Fenster auf Systemen mit mehr RAM künstlich einschränkten.
- **Behebung von Gedächtnisschleifen** — Eine Tool-Aufruf-Schleife behoben, die beim Nachschlagen von Benutzer-Erinnerungsdetails ausgelöst wurde (z. B. "erinnerst du dich an meinen Namen?").
- **Schlüsselbund- & Authentifizierungsstabilität** — OAuth-Flow-Callbacks für Notion/Zapier behoben und gelöschte Schlüsselbund-Einträge während lokaler Testausführungen wiederhergestellt.
- **Leistung beim Aufgabenwechsel** — Hintergrundprozesse und Befehlsausführungen werden bei Zeitüberschreitung oder Aufgabenabbruch sofort gestoppt, um CPU-Lecks zu verhindern.
- **Türkisches Präpositions-Routing** — Einen Fehlleitungsfehler behoben, bei dem türkische Prompts mit "üzerinden" (über) fälschlicherweise an den Mathematik-/Berechnungspfad gesendet wurden.

## [1.0.3] - 2026-06-19

### Hinzugefügt
- **Persönliches Gedächtnis & Erinnerung** — der Agent erinnert und zeigt jetzt zuverlässig Fakten, die Sie ausdrücklich mitgeteilt haben (Hintergrund, Lebenslauf, Präferenzen), wenn Sie danach fragen; eine tiefe Abruflücke geschlossen, bei der gespeicherte Fakten praktisch unauffindbar werden konnten
- **Mehrsprachige Datei-/Ordnerbefehle** — Anfragen im Stil "diesen Ordner organisieren" werden jetzt in 13 Sprachen erkannt (ES, FR, DE, PT, IT, RU, ZH, JA, KO, AR neben TR/EN hinzugefügt), nicht nur Türkisch/Englisch
- **MusicDNA-Berichtsaktionen** — Analyseergebnisse enthalten jetzt Schaltflächen "Bericht öffnen" und "Im Finder anzeigen", um direkt zu den generierten `.dna.md`-/`.report.plist`-Dateien zu springen
- **Telemetrie — Supabase-Integration:** Alle Telemetrieereignisse laufen jetzt über `telemetry_events` mit authentifizierten Anfragen, Wiederholungslogik und einem synchronen Flush beim Beenden
- **Energieverfolgung — IOKit-basiert:** Echte CPU+GPU+ANE-Joule-Messungen über `powermetrics`, live in der Menüleisten-Aufwandsanzeige dargestellt
- **Analytik standardmäßig aktiviert:** Analytik ist jetzt standardmäßig aktiviert, wenn keine explizite Präferenz festgelegt ist

### Behoben
- **Kontextverlust nach einer Rückfrage** — Die Beantwortung der Rückfrage des Agenten (z. B. "welches Datumsformat?") konnte die Unterhaltung zuvor zu irrelevanten Ergebnissen führen (eine versehentliche "ram"-Teilstring-Übereinstimmung leitete diese Antworten falsch); der Agent bleibt jetzt nach Ihrer Antwort bei der ursprünglichen Aufgabe
- **Schnellere Antworten beim persönlichen Erinnern** — Eine verschwendete Schlussfolgerungsrunde eliminiert, wenn der Agent etwas nachschlägt, das Sie ihm zuvor mitgeteilt haben
- Apple Music-Wiedergabe und Lautstärkeregelung: Die Bestätigung spiegelt jetzt den tatsächlichen Player-Status wider, wodurch stille Fehler behoben wurden, wenn Music nicht bereits lief
- Telemetrie: RAM-/Inferenzmetriken und Authentifizierung melden keine veralteten oder Nullwerte mehr; fehlgeschlagene Analytik-Batches schlagen nicht mehr stillschweigend fehl
- Debug-Builds werden jetzt mit dem korrekten Entwicklerteam signiert, wodurch fehlende Berechtigungen behoben wurden

## [1.0.2] - 2026-06-03

### Hinzugefügt
- **Hintergrund-Aufgabenverarbeitung** — Starten Sie eine neue Unterhaltung, während eine Aufgabe noch läuft; die alte Unterhaltung bleibt mit einer ⟳-Anzeige in der Seitenleiste und wird im Hintergrund fortgesetzt
- **Aufgabenunterbrechung** — Die Stopp-Schaltfläche (und die Escape-Taste) bricht eine laufende Aufgabe während der Ausführung ab
- **Model Hub** — vollständiger Modellkatalog: über 30 lokale MLX-Modelle (Qwen3, Llama 4, Gemma 3/4, Mistral, Devstral, Phi-4, DeepSeek) in einem dreispaltigen Raster; hardwareadaptive Anzeige
- **VLM-(Vision)-Unterstützung** erweitert: Qwen2.5-VL 7B für Systeme mit 48 GB+ hinzugefügt
- **Hilfe → Modellkatalog**-Dokumentationsabschnitt mit vollständigen Dateilisten und RAM-Anforderungen
- **Lizenz-Deep-Link** — `pheron://activate?key=...`-URL-Schema für Ein-Klick-Aktivierung
- Qwen3 Dense: 0,6B · 1,7B · 4B · 8B · 14B · 32B
- Qwen3 MoE: 30B-A3B · Coder-30B-A3B · Next-80B-A3B · 235B-A22B · Coder-480B-A35B
- Llama 4 Maverick (512 GB)
- Mistral Small 3.2 24B · Devstral Small 24B · Mistral Large 123B · Devstral 2 123B
- DeepSeek V4 Flash (192 GB)
- VLM: Qwen2.5-VL 7B (48 GB+)

### Geändert
- Sitzungstitel verwenden jetzt die erste Nachricht statt des Modellnamens
- Model-Hub-VLM-Abschnitt wird separat angezeigt
- Der Tab Einstellungen → KI enthält jetzt den Abschnitt Konfiguration
- Zuverlässigkeitsverbesserungen bei WebSearchTool

### Behoben
- Das Lizenzaktivierungsfenster wird beim Öffnen mit einem vorausgefüllten Schlüssel jetzt korrekt neu erstellt

## [1.0.1] - 2026-06-01

### Geändert
- Minimaler RAM in allen Dokumenten und in der Info.plist auf 16 GB aktualisiert

### Behoben
- Anzeige der privaten Relay-Apple-ID im Profilbereich (zeigt "Apple-Account" + Apple-Logo)
- Größenänderung des Einstellungsfensters für die Tabs Profil und Analytik
- Fehlender Eintrag "Rückerstattungsrichtlinie" im Hilfemenü
- Pfad des In-App-Hilfebundles (Dokumente wurden nicht geladen)
- Navigationspfade der Dokumentations-UI durchgehend korrigiert

## [1.0.0] - 2026-06-01
Öffentliche Veröffentlichung

### Hinzugefügt
- Anmeldung mit Apple über Supabase-Authentifizierung
- Lizenzaktivierung über Lemon Squeezy

### Behoben
- Das Einstellungsfenster passt seine Größe jetzt automatisch an den Tab-Inhalt an
- Größenkorrektur des Analytik-Tab-Fensters (asynchrones Laden von Daten)
- Größenkorrektur des Profilbereich-Fensters
