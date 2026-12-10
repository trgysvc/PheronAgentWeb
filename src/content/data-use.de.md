# Richtlinie zur Datennutzung

*Gültig ab: 1. Juni 2026*

*Dies ist eine Übersetzung des englischen Originals; bei Abweichungen gilt die englische Fassung.*

Pheron Agent basiert auf einer **souveränen On-Device-Architektur**. Diese Richtlinie beschreibt, wie Daten bei der Nutzung der Anwendung verwendet, gespeichert und verarbeitet werden.

---

## 1. Berechnung auf dem Gerät und Prinzip der Nicht-Übertragung

Pheron Agent führt die lokale Modell-Inferenz mit der Apple Neural Engine und der GPU über Apples MLX-Framework aus.

- **Inferenzdaten**: Alle Eingaben, Dateiinhalte, Terminal-Verläufe und Systemprotokolle werden zu 100 % auf dem Gerät verarbeitet. Nichts wird an externe Server übertragen.
- **Kontexterhaltung**: Ein fünfstufiges Gedächtnissystem (Benutzeridentität, Tagesnotizen, eine Wissensbasis, sitzungsübergreifender Verlauf und erlernte Gewohnheiten) wird ausschließlich auf dem Gerät gespeichert — überwiegend als einfache Markdown-Dateien, mit einer plist für den Sitzungsverlauf und einer SQLite-Datenbank für Gewohnheiten — unter `~/Library/Application Support/PheronAgent/`.

---

## 2. Speicherung von API-Schlüsseln und sensiblen Daten

Für maximale Sicherheit unter macOS werden alle sensiblen Konfigurationsschlüssel und Zugangsdaten vom Anwendungsspeicher getrennt:

- **Speicherung im Schlüsselbund**: API-Schlüssel für Dienste, die Sie verbinden (etwa GitHub oder Brave Search), werden im sicheren macOS-Schlüsselbund gespeichert.
- **Konfigurations-plist**: Nicht sensible Einstellungen und API-Endpunkte werden in einer gewöhnlichen plist-Datei (`vault.plist`) gespeichert, die über eindeutige Kennungen auf die Schlüsselbundeinträge verweist.
- **Sicherheitswächter**: Die Anwendung liest oder parst keine geheimen Schlüssel im Klartext direkt aus Konfigurationsdateien.

---

## 3. Externe Dienste und optionale Integrationen

Die wichtigsten Netzwerkverbindungen sind unten zusammengefasst; die vollständige Liste steht in der [Datenschutzerklärung](/privacy/de), die bei Abweichungen Vorrang hat.

1. **Authentifizierung**: Die Anmeldung in der App erfolgt mit „Mit Apple anmelden“. Unser Backend (Supabase, in der EU gehostet) speichert Ihre Benutzer-ID und E-Mail-Adresse, um Ihren Kontostatus zu prüfen, und nach der Aktivierung einer Lizenz auch Ihren Lizenzschlüssel, die Aktivierungs-ID und den Namen des Macs.
2. **Lizenzprüfung**: Lemon Squeezy prüft den Schlüssel bei jedem App-Start, solange Sie online sind (offline funktioniert die App bis zu 7 Tage nach der letzten erfolgreichen Prüfung weiter), und verifiziert dabei nur den Lizenzschlüssel und den Hostnamen Ihres Geräts. Ihre Kauf- und Rechnungsdaten werden von Lemon Squeezy gemäß dessen eigener Datenschutzerklärung gespeichert; um diese Daten zu entfernen, wenden Sie sich zusätzlich zu einer Löschanfrage an uns direkt an Lemon Squeezy.
3. **Update-Prüfungen**: Das Sparkle-Framework sucht nach neuen Versionen. Automatische Updates können Sie in den Einstellungen deaktivieren.
4. **Cloud-Inferenz (optional)**: Wenn Sie ausdrücklich externe API-Anbieter hinzufügen und einrichten, werden Eingaben an die jeweiligen Modelle Dritter gesendet. Dies ist standardmäßig deaktiviert und deutlich gekennzeichnet.

---

## 4. Kontrolle durch den Nutzer und Datenübertragbarkeit

Da alle Daten auf Ihrer lokalen Festplatte liegen, behalten Sie die volle Kontrolle:

- **Manuelles Löschen**: Sie können den gesamten Chatverlauf, erlernte Skill-Skripte (`.skill.md`) und Gedächtnisdatenbanken sofort über **Settings → Privacy** löschen.
- **Datenlöschung**: Das Deinstallieren der App und das Entfernen des Ordners `~/Library/Application Support/PheronAgent/` löscht alle Daten vollständig von Ihrem Computer.

Bei Fragen zur Datennutzung erreichen Sie uns unter **support@pheronagent.com**.
