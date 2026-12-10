# Datenschutzerklärung

*Gültig ab: 1. Juni 2026 · Zuletzt aktualisiert: 10. Dezember 2026*

*Dies ist eine Übersetzung des englischen Originals; bei Abweichungen gilt die englische Fassung.*

Diese Erklärung gilt für **Pheron Agent** für macOS und die zugehörige iPhone-App **Pheron Agent Remote**.

**Ihre Unterhaltungen werden nicht an uns gesendet.** Keine Nachrichten, keine Dateien, kein Aufgabenverlauf — nichts, was Sie in Pheron Agent eingeben, wird jemals an unsere Server übertragen. Inhalte verlassen Ihren Mac nur, wenn Sie eine Funktion nutzen, die sie benötigt, und nur dorthin, wo diese Funktion sie benötigt: ein iPhone, das Sie mit Ihrem Mac gekoppelt haben, eine Websuche oder Webseite, die der Agent für Sie öffnet, ein Drittanbieterdienst, den Sie verbinden, oder Cloud-Inferenz, sobald Sie sie aktivieren. Alles wird unten beschrieben.

---

## Was Pheron Agent nicht tut

- Überträgt Ihre Eingaben, Antworten oder Ihren Aufgabenverlauf niemals an uns — und an niemanden sonst, außer wie unten unter **Was übertragen wird** beschrieben.
- Erfasst standardmäßig keine Nutzungsanalysen. Ein optionaler Schalter für anonyme Berichte befindet sich unter **Settings → Privacy** und ist standardmäßig deaktiviert.
- Enthält keine Werbe-SDKs oder Tracking-Bibliotheken von Drittanbietern.
- Verkauft Ihre Daten an keine Dritten.

## Was Pheron Agent benötigt

Pheron Agent verwendet **Supabase Auth** für die Kontoverwaltung, mit **Mit Apple anmelden** als Anmeldeverfahren. Bei der Anmeldung authentifizieren Sie sich direkt bei Apple (Face ID, Touch ID oder Passwort) — Ihre Apple-ID-Zugangsdaten werden niemals mit uns geteilt. Apple bestätigt Ihre Identität gegenüber Supabase, das Ihr Konto erstellt und der App ein Sitzungstoken ausstellt. In unserem Supabase-Backend wird nur Folgendes gespeichert:

- Ihre Benutzer-ID und die E-Mail-Adresse, die Apple uns übermittelt (eine private Apple-Weiterleitungsadresse, wenn Sie **E-Mail-Adresse verbergen** gewählt haben), und Ihr Name nur, wenn Apple ihn weitergibt;
- sobald Sie eine Lizenz aktivieren: Ihr Lizenzschlüssel, die Lemon-Squeezy-Aktivierungs-ID und der Name des aktivierenden Macs, verknüpft mit Ihrer Benutzer-ID, damit wir bei Lizenzfragen und -übertragungen helfen und verhindern können, dass eine Lizenz auf mehr Macs genutzt wird, als sie erlaubt. Wird eine Lizenz auf zu vielen Macs aktiv vorgefunden oder eine Aktivierung aus diesem Grund abgelehnt, protokollieren wir auch dieses Ereignis (Benutzer-ID, Lizenzschlüssel, Mac-Name und Anzahl der Aktivierungen).

Ihre Unterhaltungen und Dateien werden niemals an Supabase gesendet. Unser Supabase-Projekt wird in der EU (Frankfurt, Deutschland) gehostet.

Wenn Sie in den Einstellungen anonyme Nutzungsberichte aktivieren, werden Nutzungsereignisse (Werkzeugnamen, Dauer, Fehlercodes — keine Inhalte) ebenfalls in Supabase gespeichert, und zwar unter einer zufälligen, auf Ihrem Mac erzeugten ID, die nicht mit Ihrem Konto oder Ihrer E-Mail-Adresse verknüpft ist. Sie können dies jederzeit deaktivieren; die Daten werden auf Anfrage gelöscht.

---

## Was Pheron Agent lokal speichert

Alles, was Pheron Agent speichert, bleibt auf Ihrem Mac:

| Daten | Speicherort | Zweck |
|---|---|---|
| Unterhaltungen | `~/Library/Application Support/PheronAgent/sessions/` | Sitzungskontinuität |
| Gedächtnis & Zusammenfassungen | `~/Library/Application Support/PheronAgent/memory/` | Sitzungsübergreifender Kontext |
| Erlernte Fähigkeiten | `~/Library/Application Support/PheronAgent/skills/` | Sich selbst verbessernde Abläufe |
| Leistungsmesswerte | `~/Library/Application Support/PheronAgent/telemetry/` | Analytics-Übersicht auf dem Gerät |
| Einstellungen | macOS UserDefaults | App-Konfiguration |
| Lizenznachweis | macOS-Schlüsselbund | Lizenzprüfung |
| Gekoppelte iPhones (Gerätename, Geräte-ID, öffentlicher Schlüssel) | macOS-Schlüsselbund (`remote.pairedDevices.v1`) | Pheron Agent Remote: welche iPhones sich verbinden dürfen |
| Zertifikat und Schlüssel für den Fernzugriff | macOS-Schlüsselbund (`remote.serverIdentity.v1`) | Pheron Agent Remote: Verschlüsselung der iPhone-Verbindung |
| API-Schlüssel und Tokens verbundener Dienste | macOS-Schlüsselbund | Nutzung dieser Dienste in Ihrem Auftrag |

Sie können Ihren Chatverlauf jederzeit unter **Settings → Privacy → Delete All Chat History** löschen.

---

## Pheron Agent Remote — iPhone-Begleit-App (optional, standardmäßig aus)

Mit Pheron Agent Remote können Sie Pheron Agent auf Ihrem Mac von Ihrem iPhone aus nutzen. Die App funktioniert nur zwischen Ihrem iPhone und Ihrem eigenen Mac in Ihrem lokalen Netzwerk. **Es gibt keinen Pheron-Server dazwischen, kein Konto, und die iPhone-App funktioniert außerhalb Ihres lokalen Netzwerks nicht.**

**Auf Ihrem Mac**

- **Standardmäßig aus.** Der Fernzugriff startet erst, wenn Sie **Allow iPhone remote access** unter **Settings → AI → PheronAgent Remote (iPhone)** einschalten, und ein iPhone kann sich erst verbinden, nachdem Sie es durch Scannen eines auf dem Mac-Bildschirm angezeigten Codes gekoppelt haben.
- **Nur lokales Netzwerk.** Solange der Fernzugriff aktiv ist, macht sich Ihr Mac in Ihrem lokalen Netzwerk (Bonjour) unter seinem Computernamen bekannt, damit Ihr iPhone ihn finden kann. Geräte im selben Netzwerk können diesen Namen sehen.
- **Was an ein gekoppeltes iPhone gesendet wird:** was das Unterhaltungsfenster anzeigt — Titel von Unterhaltungen, Nachrichten, Aufgabenfortschritt und Freigabeanfragen — sowie für Mitteilungen kurze Hinweise (ob eine Aufgabe fertig ist oder Ihre Freigabe braucht, der Titel der Unterhaltung und bis zu 400 Zeichen der Antwort).
- **Was ein gekoppeltes iPhone tun kann:** dasselbe wie das Unterhaltungsfenster — Nachrichten senden, Freigabeanfragen beantworten, eine Aufgabe stoppen, eine Unterhaltung starten, auswählen, umbenennen oder löschen.
- **Verschlüsselung und Authentifizierung.** Jede Verbindung ist mit TLS 1.3 verschlüsselt, mit einem auf Ihrem Mac erzeugten Zertifikat; das iPhone prüft es anhand des Fingerabdrucks im Kopplungscode. Jedes iPhone weist seine Identität mit einem privaten Schlüssel nach, der das iPhone nie verlässt (wo verfügbar in seiner Secure Enclave).
- **Gespeichert:** Namen, IDs und öffentliche Schlüssel der gekoppelten iPhones sowie das Fernzugriffszertifikat Ihres Macs, im macOS-Schlüsselbund (siehe Tabelle oben). Sie können ein iPhone jederzeit im selben Bereich entfernen; das Ausschalten des Fernzugriffs beendet alle Verbindungen.

**Auf Ihrem iPhone**

- **Keine Datenerfassung.** Pheron Agent Remote hat kein Konto, keine Analysen, keine Werbung und kein Tracking und sendet nichts an uns oder an Dritte. Die App kommuniziert nur mit Ihrem gekoppelten Mac.
- **Auf dem iPhone gespeichert:** Name und Zertifikats-Fingerabdruck des gekoppelten Macs und der eigene Geräteschlüssel des iPhones (iOS-Schlüsselbund, nur dieses Gerät, nicht in Backups enthalten), Ihre Darstellungswahl und — falls Sie Mitteilungen einrichten — die Namen Ihrer WLAN-Netzwerke zu Hause (Einstellungen der iOS-Netzwerkerweiterung). Unterhaltungen werden angezeigt, solange die App verbunden ist, und nicht auf dem iPhone gespeichert.
- **Mitteilungen (optional).** Wenn Sie WLAN-Netzwerke zu Hause hinzufügen und Mitteilungen erlauben, hält iOS eine Verbindung zu Ihrem Mac, während Ihr iPhone in diesen Netzwerken ist, auch wenn die App geschlossen ist, und zeigt die Hinweise des Macs als Mitteilungen an. Je nach Ihren iOS-Mitteilungseinstellungen kann deren Text auf dem Sperrbildschirm erscheinen. Sie können die Netzwerke in den Einstellungen der App entfernen oder Mitteilungen jederzeit in den iOS-Einstellungen deaktivieren.
- **Berechtigungen.** Kamera: nur zum Scannen des Kopplungscodes. Lokales Netzwerk: zum Finden Ihres Macs und zum Verbinden. Mitteilungen: nur, wenn Sie sie einrichten.
- **Löschen.** **Unpair This iPhone** in den Einstellungen der App löscht die Kopplung und die Mitteilungseinrichtung; das Löschen der App entfernt alles, was sie gespeichert hat. Entfernen Sie das iPhone auch in den Einstellungen Ihres Macs.

---

## Unterhaltungsarchiv (optional, standardmäßig aus)

Pheron Agent kann optional Ihren iMessage-/SMS-, WhatsApp- und/oder Mail-Verlauf importieren, damit der Agent Fragen zu früheren Unterhaltungen beantworten kann („was habe ich X gesagt“). Dies ist vollständig optional und erfolgt Kanal für Kanal:

- **Nicht mehr über die Einstellungen gestartet.** Die Importsteuerung in der App (zuvor **Settings → Data & Privacy → Conversation Archive**) wurde am 12.10.2026 entfernt; aus der App wird nichts Neues mehr in das Unterhaltungsarchiv importiert. Früher importierte Zusammenfassungen und Profile bleiben in Ihrer lokalen Datenbank, bis Sie sie löschen (siehe Datenlöschung unten). Der frühere Import war pro Kanal optional (iMessage/SMS, WhatsApp, Mail), startete nur durch einen separaten Klick auf **Import** und umfasste 3, 6 oder 9 Monate.
- **Nur lokal.** Nichts, was aus diesen Quellen gelesen wird, wird jemals irgendwohin übertragen. Die gesamte Zusammenfassung erfolgt auf dem Gerät mit dem lokalen Modell — niemals über Cloud-Inferenz, selbst wenn Sie den Cloud-Modus für den Chat eingerichtet haben.
- **Rohnachrichten werden nie gespeichert.** Während eines Imports wird Ihr Nachrichtentext nur so lange im Arbeitsspeicher gehalten, wie das Modell auf dem Gerät zum Verdichten braucht, und dann verworfen — er wird in keiner Form auf die Festplatte geschrieben. Pheron Agent speichert stattdessen **abgeleitete Daten**:
  - eine kurze Zusammenfassung pro Thema (z. B. „konser rezervasyonu — Cuma akşamı için masa ayrıldı“) und
  - ein neu abgeleitetes Profil pro Kontakt (vermutete Beziehung, Tonfall, wiederkehrende Themen und gefundene Zusagen/Versprechen — nur aus dem entnommen, was die Zusammenfassungen tatsächlich aussagen, niemals erschlossen).

  Beides wird verschlüsselt gespeichert (AES-256-GCM, Schlüssel im macOS-Schlüsselbund), in derselben lokalen Datenbank wie das übrige Langzeitgedächtnis (`~/Library/Application Support/PheronAgent/experience_vault.sqlite`), und auf dieselbe Weise gelöscht (siehe Datenlöschung unten). Der Anzeigename der anderen Person wird, sofern verfügbar, neben ihrer Roh-Kennung (Telefonnummer, E-Mail-Adresse oder WhatsApp-ID) gespeichert — darüber hinaus gleichen wir Kennungen nicht mit Ihren Kontakten ab.
- **Kein automatisches Abrufen.** Diese Zusammenfassungen und Profile werden nur durchsucht, wenn Sie etwas fragen, das sie erfordert — sie werden nie stillschweigend in jeden Chat-Schritt einbezogen.
- **Wichtiger Hinweis zu WhatsApp:** Der lokale Nachrichtenspeicher von WhatsApp auf Ihrem Mac hat keinen Zugriffsschutz auf macOS-Ebene (anders als iMessage und Mail, die Festplattenvollzugriff erfordern) — jede App, die unter Ihrem Benutzer läuft, könnte ihn technisch lesen. Der WhatsApp-Schalter ist das Einzige, was Pheron Agent davon abhält, dies tatsächlich zu tun; wir sagen Ihnen das, damit Sie eine informierte Entscheidung treffen — nicht, weil Pheron Agent ein neues Risiko schafft, das nicht schon bestand.
- **iMessage/SMS und Mail** erfordern zusätzlich, dass Sie in den Systemeinstellungen Festplattenvollzugriff gewähren (siehe Settings → Permissions) — macOS selbst verhindert das Lesen ohne diesen Zugriff.

## Externes Gedächtnis (optional, standardmäßig aus)

Unabhängig vom Unterhaltungsarchiv kann Pheron Agent einen privaten, durchsuchbaren Index Ihrer eigenen Mails, Notizen und WhatsApp-Chats anlegen, damit der Agent Fragen wie „was habe ich X über Y geschrieben“ oder „was stand in der Notiz vom letzten Monat“ beantworten kann. Es ist eine andere Funktion als das Unterhaltungsarchiv: Jenes ist ein manueller Import modellgeschriebener Zusammenfassungen; dieses speichert kurze, bereinigte Auszüge Ihrer eigenen Nachrichten und durchsucht sie bei Bedarf.

- **Standardmäßig aus, je Quelle.** Ein Hauptschalter und je ein Schalter für Mail, Notizen und WhatsApp befinden sich unter **Settings → Memory**. Alle Schalter sind anfangs AUS. Nichts wird gelesen, indexiert oder auch nur geöffnet, bevor Sie den Hauptschalter und mindestens eine Quelle einschalten.
- **Was gelesen wird.** Mail: die Postfächer Eingang und Gesendet (in dem Importzeitraum, den Sie unter **Settings → Memory** wählen: 3, 6 oder 9 Monate oder 2 Jahre — die Voreinstellung; Werbung, Papierkorb, Entwürfe und Archiv werden übersprungen). Notizen: Notizen, die nicht passwortgeschützt sind und nicht unter „Zuletzt gelöscht“ liegen. WhatsApp: Chat-Exporte, die Sie in `~/Documents/PheronAgent Chat Exports` ablegen, und die lokale Datenbank von WhatsApp Desktop, falls vorhanden.
- **Berechtigungen.** Mail erfordert Festplattenvollzugriff (Settings → Permissions). Notizen löst eine einmalige macOS-Abfrage aus, ob Pheron Agent Notizen steuern darf. Der lokale Speicher von WhatsApp hat keinen Schutz auf macOS-Ebene, daher ist sein Schalter die einzige Hürde; siehe den Hinweis unter Unterhaltungsarchiv.
- **Nur lokal.** Alles bleibt auf Ihrem Mac und wird niemals an Cloud-Inferenz oder einen Server gesendet, auch nicht, wenn der Cloud-Modus für den Chat eingerichtet ist.
- **Wie es gespeichert wird.** In `~/Library/Application Support/PheronAgent/ExternalMemory/ExternalMemory.sqlite`, wobei Titel, Personen und Text verschlüsselt gespeichert werden (AES-256-GCM). Der Schlüssel ist ein separates Objekt in Ihrem macOS-Schlüsselbund (`external_memory_key`), nicht der Schlüssel für das übrige Gedächtnis. Datumsangaben, Quellentyp und ein Inhalts-Fingerabdruck werden unverschlüsselt gespeichert, damit der Index gepflegt werden kann. Eine kleine Datei daneben hält fest, wie weit jede Quelle gelesen wurde, sodass Synchronisierungen nur neue Elemente betrachten.
- **Wann synchronisiert wird.** Einmal kurz nach dem Start, danach alle paar Stunden, im Hintergrund und nur, wenn der Agent untätig ist (nicht während der Inferenz, nicht unter thermischer oder Speicherlast, nicht im Stromsparmodus), sowie bei jedem Klick auf **Sync Now**. Der Verschlüsselungsschlüssel wird nur erzeugt, wenn Sie die Funktion einschalten oder Sync Now klicken, niemals durch einen Hintergrundlauf.
- **Wann es verwendet wird.** Nur wenn Sie etwas fragen, das sich auf Ihre früheren Mails, Notizen oder Chats bezieht. Pro Frage werden höchstens 3 kurze Auszüge an das Modell auf dem Gerät übergeben, jeweils mit Quelle und Datum gekennzeichnet und als Daten statt als Anweisungen markiert; Text, der wie eine Anweisung an den Agenten aussieht, wird vor dem Speichern und erneut vor der Verwendung entfernt. Jede Abfrage schreibt eine Zeile in das lokale Prüfprotokoll (Quelle, Daten, Anzahl); die Frage und der Auszugstext werden nicht protokolliert.
- **Löschen.**
  - Das Ausschalten eines **Quellenschalters** fragt nach Bestätigung, beendet die Synchronisierung dieser Quelle und löscht alles daraus Indexierte endgültig.
  - **Delete External Memory Index** (Settings → Memory) löscht alle indexierten Elemente, den Synchronisierungsverlauf und den Schlüssel im Schlüsselbund und schaltet die Funktion aus.
  - **Factory Reset** (Settings → Advanced) tut dasselbe, bevor die übrigen App-Daten gelöscht werden.
  - **Delete All Chat History** (Settings → Privacy) betrifft das Externe Gedächtnis NICHT, und die obigen Schaltflächen betreffen Ihr Unterhaltungsarchiv nicht.
  - Ihre ursprünglichen Mail-, Notizen- und WhatsApp-Daten werden von Pheron Agent niemals geändert oder gelöscht.

## Systemschnittstellen, auf die Pheron Agent zugreift

Die App liest standardmäßige macOS-Systeminformationen, um zu funktionieren. Nichts davon wird nach außen übertragen.

| API | Warum |
|---|---|
| Datei-Zeitstempel | Angabe von Änderungszeiten von Dateien in der Werkzeugausgabe |
| Speicherplatz | Warnung vor großen Modell-Downloads |
| Systemlaufzeit | Messung der Aufgabendauer in der Analytics-Übersicht |
| UserDefaults | Speichern Ihrer App-Einstellungen |

---

## Was übertragen wird — die vollständige Liste

### 1. Authentifizierung (Supabase Auth + Mit Apple anmelden) — immer aktiv

Pheron Agent verwendet Supabase Auth mit „Mit Apple anmelden“ als Anbieter. Der Ablauf bei der Anmeldung:

1. Sie authentifizieren sich bei Apple (Face ID, Touch ID oder Passwort).
2. Apple gibt der App ein Token zurück — Ihre Apple-ID-Zugangsdaten verlassen Apple nie.
3. Die App leitet dieses Token an Supabase weiter, das es prüft und der App ein Sitzungstoken ausstellt.

Supabase speichert Ihre **Benutzer-ID** und **E-Mail-Adresse**, um Ihre Sitzung aufrechtzuerhalten (sowie die unter **Was Pheron Agent benötigt** beschriebenen Lizenzdaten). Ihre Sitzung wird lokal im macOS-Schlüsselbund gespeichert und automatisch erneuert. Wir verkaufen oder teilen diese Daten nicht.

### 2. Automatische Update-Prüfung (Sparkle)

Pheron Agent verwendet das Sparkle-Framework, um nach Updates zu suchen. Dabei werden gesendet:

- App-Versionsnummer
- macOS-Version
- CPU-Architektur (Apple Silicon)
- IP-Adresse (bei jeder Netzwerkanfrage unvermeidlich)

Keine persönlichen Kennungen, keine Nutzungsdaten, keine Unterhaltungsinhalte. Wir verwenden die IP-Adresse für nichts; unser Hosting-Anbieter kann sie kurzzeitig in üblichen Zugriffsprotokollen speichern.

### 3. Optionale anonyme Analysen (Supabase) — standardmäßig aus

Wenn Sie **Share Anonymous Usage Data** unter **Settings → Privacy** aktivieren, sendet Pheron Agent an Supabase:

- Werkzeugname, Dauer in Millisekunden und Fehlercode (falls vorhanden) — niemals den Inhalt Ihrer Aufgabe
- Ereignisse für Sitzungsbeginn und -ende sowie die verwendete Modell-ID
- App-Version und macOS-Version
- Eine zufällige, auf Ihrem Mac für diese Installation erzeugte ID — nicht Ihre Konto-ID und nicht aus Ihrer Hardware abgeleitet

Eingaben, Dateiinhalte oder persönliche Informationen werden nie einbezogen. Sie können dies jederzeit deaktivieren; alle gespeicherten Ereignisse werden auf Anfrage an support@pheronagent.com gelöscht.

### 4. Lizenzprüfung (Lemon Squeezy)

Wenn Sie Ihren Lizenzschlüssel aktivieren, sendet Pheron Agent an Lemon Squeezy:

- Ihren Lizenzschlüssel
- Einen Gerätenamen (z. B. „Pheron on MacBook Pro“) — abgeleitet vom Hostnamen Ihres Macs

Dies geschieht einmal bei der Aktivierung und danach bei jedem App-Start, solange Sie online sind — es werden nur der Lizenzschlüssel und eine Gerätekennung gesendet, um zu prüfen, ob die Lizenz noch gültig ist. Ihr Name, Ihre E-Mail-Adresse oder andere persönliche Daten werden nicht von der App gesendet — Lemon Squeezy hat Ihre E-Mail-Adresse bereits vom Kauf, und wir senden sie nicht erneut.

Wenn Ihr Mac offline ist, funktioniert Pheron Agent ganz normal weiter. Die Offline-Nutzung sperrt oder deaktiviert die App nicht — die Prüfung wird beim nächsten Mal fortgesetzt, wenn eine Internetverbindung besteht.

Datenschutzerklärung von Lemon Squeezy: [lemonsqueezy.com/privacy](https://www.lemonsqueezy.com/privacy)

> **Hinweis:** Lemon Squeezy ist der Händler (Merchant of Record) für Pheron Agent: Es verkauft die Lizenz, nimmt die Zahlung entgegen und wickelt Erstattungen ab. Ihr Name, Ihre E-Mail-Adresse und Ihre Zahlungsdaten werden beim Kauf von Lemon Squeezy erhoben und unterliegen dessen Datenschutzerklärung; laut dieser werden sie in den Vereinigten Staaten gespeichert. Wir erhalten oder speichern Ihre Kartendaten niemals. Wenn Sie bei uns die Löschung Ihres Kontos beantragen (support@pheronagent.com), entfernen wir Ihre Daten aus unseren Systemen; um Ihre Kauf- und Rechnungsdaten von der Plattform von Lemon Squeezy zu entfernen, müssen Sie sich jedoch separat an Lemon Squeezy wenden.

### 5. Cloud-Inferenz (optional — noch nicht verfügbar)

Standardmäßig verwendet Pheron Agent ein vollständig lokales Modell. Cloud-Inferenz über OpenRouter ist in die App eingebaut, in dieser Version aber noch nicht aktiviert. Sobald sie verfügbar ist, werden Ihre Eingaben zur Verarbeitung an die Server von OpenRouter gesendet, wenn Sie unter **Settings → AI** einen OpenRouter-API-Schlüssel hinzufügen. Dies wird:

- Vollständig optional sein
- Erfordern, dass Sie aktiv einen API-Schlüssel einrichten
- Bei Aktivierung durch ein sichtbares Abzeichen im Chatfenster angezeigt werden

Wenn Cloud-Inferenz aktiv ist, gelten dieselben Datenschutzerwartungen wie bei jedem Cloud-KI-Dienst. Siehe [openrouter.ai/privacy](https://openrouter.ai/privacy).

### 6. Modell-Downloads (Hugging Face)

Die lokalen KI-Modelle, die Pheron Agent ausführt, werden von Hugging Face (huggingface.co) heruntergeladen, wenn Sie Modelle installieren oder wechseln. Die Anfrage enthält die Dateinamen des Modells und Ihre IP-Adresse (bei jeder Netzwerkanfrage unvermeidlich); es werden kein Konto, keine Eingaben und keine Inhalte gesendet. Datenschutzerklärung von Hugging Face: [huggingface.co/privacy](https://huggingface.co/privacy)

### 7. Websuche und Webseiten

Wenn eine Aufgabe aktuelle Informationen benötigt, sucht der Agent im Web und kann Webseiten öffnen. Die Suchanfrage (vom Agenten aus Ihrer Anfrage formuliert) und die Seitenadressen werden mit Ihrer IP-Adresse an den Suchanbieter bzw. die Website gesendet. Suchanbieter in dieser Reihenfolge: Serper und Brave Search (nur, wenn Sie deren API-Schlüssel in den Einstellungen hinterlegen), dann DuckDuckGo und Google; als letzte Möglichkeit Safari. Ihre Unterhaltung selbst wird nicht gesendet. Für die empfangenen Daten gilt die Datenschutzerklärung des jeweiligen Anbieters.

### 8. Dienste, die Sie verbinden

Sie können Drittanbieterdienste (zum Beispiel GitHub, Notion, Slack, Figma, Adobe, Autodesk, Stripe oder soziale Netzwerke) über **Settings → Connections** verbinden. An einen Dienst wird nichts gesendet, bevor Sie ihn mit Ihrem eigenen Konto oder Schlüssel verbinden, und danach nur das, was eine von Ihnen gewünschte Aufgabe braucht (zum Beispiel der Text eines Beitrags, den der Agent veröffentlichen soll, oder eine Suche in Ihrem Notion-Arbeitsbereich). Ihre Schlüssel und Tokens werden im macOS-Schlüsselbund gespeichert. Für die empfangenen Daten gilt die Datenschutzerklärung des jeweiligen Dienstes; Sie können einen Dienst jederzeit in den Einstellungen trennen.

---

## Datenlöschung

So entfernen Sie alle von Pheron Agent gespeicherten Daten:

1. Beenden Sie Pheron Agent.
2. Löschen Sie `~/Library/Application Support/PheronAgent/` von Ihrem Mac.
3. Öffnen Sie die **Schlüsselbundverwaltung**, suchen Sie nach „supabase_session“, „license_credential“, „external_memory_key“, „remote.pairedDevices.v1“ und „remote.serverIdentity.v1“ und löschen Sie alle gefundenen Einträge.
4. Löschen Sie die App aus Ihrem Programme-Ordner.
5. Löschen Sie Pheron Agent Remote auf Ihrem iPhone (dadurch wird alles entfernt, was die App gespeichert hat).

---

## Ihre Rechte

### EU / EWR (DSGVO)

Wenn Sie sich in der EU oder im EWR befinden, haben Sie nach der Datenschutz-Grundverordnung Rechte, darunter das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch gegen die Verarbeitung Ihrer personenbezogenen Daten. Wir speichern die unter **Was Pheron Agent benötigt** aufgeführten Konto- und Lizenzdaten in Supabase. Wir verwenden sie, um Ihr Konto und Ihre Lizenz bereitzustellen (Erfüllung unseres Vertrags mit Ihnen); anonyme Nutzungsdaten werden nur mit Ihrer Einwilligung gesendet, die Sie in den Einstellungen widerrufen können. Wir speichern diese Daten, bis Sie uns um ihre Löschung bitten. Für Auskunfts- oder Löschanfragen kontaktieren Sie uns unter der unten genannten Adresse; wir antworten innerhalb von 30 Tagen.

### Türkei (KVKK)

Verantwortlicher im Sinne des türkischen Datenschutzgesetzes (KVKK, Nr. 6698) ist Turgay Savacı, Istanbul, Türkei. Sie können erfragen, ob Ihre Daten verarbeitet werden, Auskunft, Berichtigung oder Löschung verlangen und Ihre übrigen Rechte nach Artikel 11 ausüben, indem Sie an die unten genannte Adresse schreiben; wir antworten innerhalb von 30 Tagen.

### Kalifornien (CCPA / CPRA)

Wenn Sie in Kalifornien wohnen, haben Sie das Recht zu erfahren, welche personenbezogenen Informationen erhoben werden, diese löschen zu lassen, dem Verkauf zu widersprechen (wir verkaufen keine Daten) und wegen der Ausübung dieser Rechte nicht benachteiligt zu werden.

### Dritte

Wir verkaufen Ihre Daten nicht und geben sie an niemanden sonst weiter. Die unter **Was übertragen wird** aufgeführten Dienste erhalten Daten nur direkt von Ihrem Mac, wenn Sie die jeweilige Funktion nutzen, und verarbeiten sie nach ihren eigenen Datenschutzerklärungen. Supabase speichert unsere Kontodaten in unserem Auftrag in der EU auf Grundlage seines Auftragsverarbeitungsvertrags.

### Andere Rechtsordnungen

Wir respektieren die Datenschutzrechte von Nutzern in allen Rechtsordnungen. Kontaktieren Sie uns bei Fragen.

---

## Kontakt

Fragen zum Datenschutz: **support@pheronagent.com**

Entwickler: Turgay Savacı — Istanbul, Türkei
