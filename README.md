# HTML-Quest 🚀

HTML lernen von **Level 1 bis 100**: im Browser, als Windows-Programm oder als Mac-App, ohne Installation.

## Loslegen
| | |
|---|---|
| 🌐 **Im Browser / als Web-App** | **https://dariusbardi.github.io/html-quest/** (auf PC, iPad und Handy installierbar, läuft offline) |
| 🪟 **Windows** | [HTML-Quest.zip](https://github.com/dariusbardi/html-quest/releases/latest/download/HTML-Quest.zip): entpacken, `HTML-Quest.exe` starten |
| 🍎 **Mac mit Apple-Chip (M1–M4)** | [HTML-Quest-Mac-arm64.zip](https://github.com/dariusbardi/html-quest/releases/latest/download/HTML-Quest-Mac-arm64.zip) |
| 🍎 **Mac mit Intel** | [HTML-Quest-Mac-x64.zip](https://github.com/dariusbardi/html-quest/releases/latest/download/HTML-Quest-Mac-x64.zip) |

Beim ersten Start auf dem Mac: Rechtsklick auf HTML-Quest → **Öffnen** (Details in der LIES-MICH.txt in der ZIP).
Die Programme suchen beim Start selbst nach Updates.

## Starten
- **`HTML-Quest.zip`** entpacken, im Ordner `HTML-Quest` doppelt auf **`HTML-Quest.exe`** klicken. Läuft auch vom USB-Stick.
- Falls Windows „Der Computer wurde durch Windows geschützt“ meldet: **Weitere Informationen → Trotzdem ausführen**.
  (Das kommt, weil das Programm nicht kostenpflichtig signiert ist.)

## Online als Web-App (PWA)
- Läuft im Browser auf PC, Chromebook, iPad und Handy, ohne Installation.
- **Installieren:** In Chrome/Edge oben auf **„Installieren“** klicken. Auf iPhone/iPad: **Teilen → „Zum Home-Bildschirm“**.
- Funktioniert danach auch **offline**. Fortschritt und eigene Bilder bleiben im Browser des Geräts gespeichert.
- Auf dem Handy wechselt man oben zwischen **Aufgabe · Code · Vorschau**.

## Was drin ist
| Bereich | Inhalt |
|---|---|
| 🗺️ **Lernpfad** | 100 Level in 10 Welten: Erste Schritte, Text, Listen, Links & Bilder, Tabellen, Formulare, Struktur, CSS-Farben, Bilder & GIFs, eigene Website |
| 💻 **Level** | Links Erklärung + Aufgabe, in der Mitte der Code, rechts die Live-Website. Automatische Prüfung mit Checkliste |
| 🐞 **Level-Typen** | 📘 Lernen · 🐞 Fehler finden · 🛠️ Verbessern · 👑 Boss-Projekt (jedes 10. Level) |
| 📖 **Befehle** | Spickzettel mit über 70 HTML/CSS-Befehlen: Kopieren, Vorschau, direkt einfügen (auch per **F1** im Level) |
| 🖼️ **Bilder** | Mitgelieferte Bilder & GIFs, eigene Bilder hochladen (oder Strg+V), Bilder aus dem Internet per „Bildadresse kopieren“ |
| 📁 **Projekte** | Startbildschirm: neues/altes Projekt. Jedes Projekt ist ein echter Ordner (`Dokumente\HTML-Quest\Projekte\…`) mit index.html, Bildern, weiteren Seiten und style.css; speichert automatisch. Web-Version: echter Ordner (Chrome/Edge) oder Browser-Speicher |
| 💾 **Exportieren** | Als eine `.html` (Bilder eingebaut) oder als `.zip`; Projekte lassen sich als Ordner oder ZIP importieren. Spielstand zusätzlich in `HTML-Quest/spielstand.json` |
| 🏆 **Erfolge** | XP, Sterne (3 ohne Tipps), 11 Ränge, 14 Abzeichen, Spielstand auf USB sichern |

Tastenkürzel: **Strg+Enter** = Prüfen · **F1** = Befehle · **Strg+/** = Kommentar · **Strg+S** = Speichern

Für Lehrkräfte: Unter *Erfolge → Einstellungen* kann man **alle Level freischalten** und die Schrift für den Beamer vergrößern.

## Updates (Windows-App)
- Die App fragt beim Start `update.json` vom neuesten GitHub-Release ab (Adresse: `htmlQuest.updateUrl` in `package.json`).
- **App-Update** (~3 MB): neue `app-x.y.z.asar` landet in `updates/` neben der .exe (sonst `%APPDATA%\HTML-Quest\updates`). Die SHA-256-Prüfsumme wird geprüft, `boot.js` startet beim nächsten Mal die neueste Version. Startet sie zweimal nicht, wird automatisch die eingebaute Version benutzt.
- **Komplett-Update** (neue Electron-Version): ZIP wird geladen, nach dem Beenden per PowerShell über den Programmordner entpackt, dann startet die App neu.
- **Neue Version veröffentlichen:** `version` in `package.json` erhöhen, in `build/NEU.md` einen Abschnitt `## x.y.z` mit Stichpunkten schreiben, pushen. Der Workflow `.github/workflows/release.yml` baut alles (`tools/make-release.js`) und legt das Release an.

## Selbst bauen (für Entwickler)
```bash
npm install
npm start          # App testen
npx electron-builder --win dir --x64   # erzeugt dist/win-unpacked (Inhalt der ZIP)
node tools/validate.js   # prüft alle 100 Level automatisch
node tools/make-pwa.js   # Web-App: Icons + Offline-Cache (sw.js) neu erzeugen
```
Jeder Push auf `main` veröffentlicht `app/` automatisch über GitHub Pages (`.github/workflows/pages.yml`).
Level liegen in `app/levels/levels-0X.js`. Das Format steht in `tools/LEVEL-BRIEF.md`.
