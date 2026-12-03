# Runde 2 – Änderungen für alle Level-Agenten

Ziel (Wunsch des Auftraggebers, Schüler 10. Klasse, IT-Unterricht in der Schule):
Am Ende sollen die Schüler **HTML verstehen und die Basics können** – Text, Listen, Links,
Tabellen, **Bilder und GIFs einfügen**, ein bisschen Farbe mit CSS. KEIN Profi-Webdesign
(kein Flexbox/Grid, keine komplizierten Selektoren, keine Layout-Tricks).

Lies zuerst `/home/user/html-quest/tools/LEVEL-BRIEF.md` (Format, Hilfsobjekt `h`, Validator).
Diese Datei hier ergänzt/überschreibt ihn.

## Stil-Änderung (gilt für alle Texte)
- **Keine Emojis** in `title`, `intro`, `task`, `hints`, `label`, `funFact` (die App bekommt ein
  neues, ruhiges Design mit SVG-Icons; Emoji-Spam wirkt billig/„KI-mäßig“). In Beispiel-/Starter-Code
  (also als Inhalt der Schüler-Website) sind Emojis erlaubt, aber sparsam.
- Sprache: einfach, kurz, Du-Form, freundlich. Fachbegriffe beim ersten Mal erklären
  (Tag, Element, Attribut, Wert). Keine Ironie, die Schwächere verunsichert.

## Bilder in der App (wichtig für Welt 9)
Mitgelieferte Dateien (Pfad genau so):
- Bilder: `bilder/katze.svg`, `bilder/hund.svg`, `bilder/pizza.svg`, `bilder/berg.svg`, `bilder/rakete.svg`, `bilder/logo.svg`
- Animierte GIFs: `bilder/katze-winkt.gif`, `bilder/hund-wedelt.gif`, `bilder/rakete-fliegt.gif`, `bilder/ball.gif`, `bilder/stern.gif`, `bilder/herz.gif`

In der App gibt es einen Knopf **„Bilder“** (unten links im Level und in der Spielwiese). Er öffnet eine
Seitenleiste mit:
1. allen mitgelieferten Bildern/GIFs (Knopf „Einfügen“ setzt den fertigen `<img>`-Code in den Editor),
2. **„Eigenes Bild hochladen“**: Ein eigenes Foto/GIF vom Computer hochladen (auch per Drag & Drop oder
   **Strg+V** direkt in den Editor). Es ist dann unter `meine-bilder/DATEINAME` verfügbar,
   z. B. `<img src="meine-bilder/urlaub.jpg" alt="…">`.
3. einer Anleitung **„Bild aus dem Internet“**: Rechtsklick auf ein Bild im Browser →
   **„Bildadresse kopieren“** → als `src` einfügen: `<img src="https://…/bild.jpg" alt="…">`.
   (Funktioniert nur mit Internet; manche Seiten blockieren das.)

Prüfungen dürfen nie davon abhängen, dass ein Bild wirklich lädt (Schule = evtl. kein Internet,
Validator kennt keine hochgeladenen Bilder). Nur Attribute prüfen, z. B.
`/^https?:\/\//i.test(h.attr('img','src')||'')` oder `/\.gif$/i.test(...)`.
Für Internet-Bilder in `solution` eine echte, stabile Adresse nehmen, z. B.
`https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/320px-Cat03.jpg`.
Bei „eigenes Bild hochladen“-Aufgaben: erlauben, dass alternativ ein mitgeliefertes Bild genommen
wird (Check z. B.: src ist nicht leer und es gibt ein alt).

## Neuer Lehrplan ab Level 81
81–90  **Welt 9 „Bilder & GIFs“** (Datei `levels-05.js`):
  81 Bilder wiederholen + Pfade verstehen (Ordner/Dateiname: `bilder/katze.svg`)
  82 GIFs einfügen (ist genauso wie ein Bild! mitgelieferte GIFs)
  83 Bilder aus dem Internet: „Bildadresse kopieren“ → `src="https://…"`
  84 Eigene Bilder hochladen über den „Bilder“-Knopf → `meine-bilder/…` (Alternative mit mitgeliefertem Bild erlaubt)
  85 Bildgröße mit width (nur eine Angabe → Verhältnis bleibt) – mehrere GIFs gleich groß
  86 Bild + Text: Bild mitten im Absatz, Bild über/unter Text, `<br>`; Bild mit `title` (Tooltip)
  87 Ein bisschen Style fürs Bild: `style="border: 3px solid black; border-radius: 12px;"` (nur style-Attribut)
  88 Fehler: kaputte Bilder (Tippfehler im Pfad/Dateiendung, fehlendes Anführungszeichen, `scr` statt `src`, fehlendes alt) – 3 Fehler
  89 Verbessern: Bildrechte & alt-Texte – fremde Bilder brauchen Quelle (Bildunterschrift mit `figure/figcaption` „Quelle: …“), sinnvolle alt-Texte statt „bild1“
  90 BOSS: GIF-Galerie / Meme-Seite: h1, kurzer Text, mind. 3 Bilder/GIFs (mind. 1 GIF) mit figure + figcaption, ein Link, alles mit alt
91–100 **Welt 10 „Deine eigene Website“** (Datei `levels-06.js`), einfache Abschlussprojekte:
  91 Profi-Grundgerüst: `<html lang="de">`, `<meta charset="UTF-8">`, title – kurz erklärt
  92 YouTube-Video einbauen: bei YouTube „Teilen → Einbetten“ kopieren → `<iframe src="https://www.youtube.com/embed/…">` (nur Attribute prüfen)
  93 Ordnung im Code: Einrücken & Kommentare (verbessern: unordentlicher Code soll eingerückt + kommentiert werden; prüfbar z. B. über Kommentare und Zeilenumbrüche)
  94 Große Fehlerjagd (5 Fehler, alles aus Welt 1–9)
  95 Projekt: Steckbrief (Bild, Liste, Tabelle mit Infos)
  96 Projekt: Lieblingsrezept (Zutaten-Liste ul, Schritte ol, Bild/GIF)
  97 Projekt: Klassenfahrt-Infoseite (Tabelle Programm, Link, Bild)
  98 Projekt: Fan-Seite (Lieblingsband/-spiel/-verein: Bilder, Links, Zitat)
  99 Projekt: Umfrage-Formular (einfach: Name, Auswahl, Checkbox, Absenden)
  100 FINALE: eigene Website über ein Thema nach Wahl – Grundgerüst, h1+h2, Absatz, Liste, Link,
      Bild ODER GIF, Tabelle ODER Formular, ein bisschen Farbe (CSS) – 10+ Checks, feierlicher Ton
Ab Level 91 das Grundgerüst im Starter-Code meist vorgeben, damit die Schüler sich auf den Inhalt
konzentrieren. Projekte dürfen Freiraum lassen (eigene Texte), Checks prüfen dann Struktur statt
exakter Wörter.
