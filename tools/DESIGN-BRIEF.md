# Design-Brief: HTML-Quest neu gestalten

## Projekt
HTML-Quest ist eine Desktop-Lern-App (Electron, Windows) für den IT-Unterricht der 10. Klasse.
Ansichten: Lernpfad (100 Level in 10 Welten), Level (links Aufgabe, Mitte Code-Editor, rechts Live-Website),
Spielwiese, Befehle (Spickzettel), Erfolge (XP, Ränge, Abzeichen, Einstellungen), Schubladen
„Befehle“ und „Bilder“, Erfolgs-Modal. Läuft komplett offline.

Code: `/home/user/html-quest/app/` – `index.html`, `css/style.css`, `js/app.js` (Logik),
`js/images.js` (Bilder-Logik), `js/reference.js`, `levels/*.js`.

## Das Problem
Der Auftraggeber findet, es sieht zu sehr nach „KI-generiert“ aus. Konkret:
violett-cyan Verläufe, Glow-Schatten, Neon-Akzente, Emojis überall als Icons, generische Karten.
Er wünscht sich **schöne schwarze SVG-Icons** (Linien-Icons) statt Emojis und ein eigenständiges,
durchdachtes Design.

## Richtung (Vorschlag – du darfst eigene, bessere Ideen haben)
- **Helles Design als Standard** (Schule, Beamer!) – ruhig, papierartig (warmes Off-White, Tinten-Schwarz),
  EINE kräftige Akzentfarbe (z. B. ein sattes Signal-Orange, Schulheft-Blau oder Tafelgrün), keine Verläufe,
  kein Glow. Flächen statt Effekte, klare 1px-Linien, sinnvolle Abstände. Ein optionaler Dunkelmodus bleibt.
- Charakter durch Typografie und Details statt Effekte: z. B. Karo-/Linienpapier-Andeutung im Lernpfad,
  Level-Kacheln wie Stempel/Sticker, Welt-Nummern groß gesetzt. Es soll nach einem liebevoll gemachten
  Lernwerkzeug aussehen, nicht nach SaaS-Dashboard.
- Schrift: offline mitliefern (woff2 in `app/fonts/`, z. B. via `npm pack @fontsource/<name>` oder
  `npm i` in einem Temp-Ordner unter dem Scratchpad und dann die woff2 kopieren; Lizenz OFL). Gut lesbare
  UI-Schrift (z. B. Atkinson Hyperlegible, Figtree, Inter, Outfit …) + Mono für Code (z. B. JetBrains Mono).
  Nur latin + latin-ext Subsets, 2–4 Schnitte.
- Icons: einheitliches Linien-Icon-Set, `stroke="currentColor"` (also schwarz bzw. Textfarbe), z. B.
  Phosphor, Tabler oder Lucide (Lizenz-Hinweis als Kommentar in icons.js). Pro Welt ein passendes Icon,
  pro Level-Typ, pro Abzeichen.
- Level-Kacheln: Zustände gesperrt / offen / aktuell / geschafft (1–3 Sterne) / Boss klar unterscheidbar
  – auch ohne Farbe (Barrierefreiheit).
- Mindestens 4.5:1 Kontrast für Text, Fokus-Ringe sichtbar.

## Dateien – wer darf was
DU besitzt und änderst: `app/index.html`, `app/css/style.css`, NEU `app/js/icons.js`, NEU `app/fonts/*`,
NEU `app/img/*` (UI-Logo `app/img/logo.svg`, quadratisches App-Icon `app/img/app-icon.svg`).
NICHT ändern: `app/js/app.js`, `app/js/images.js`, `app/js/checker.js`, `app/js/reference.js`,
`app/levels/*`, `app/bilder/*` (die Bilder werden in Leveln benutzt!), `main.js`, `preload.js`.
Wenn du dort etwas brauchst, schreib es in deinen Abschlussbericht.

## Vertrag mit app.js (wichtig!)
1. `app/js/icons.js` setzt `window.ICONS = { name: '<svg …>…</svg>', … }` (24×24 viewBox,
   `fill="none" stroke="currentColor" stroke-width="1.75"` o. ä., KEINE festen width/height
   oder per CSS gesteuert). app.js rendert Icons als `<span class="ic ic-NAME">SVG</span>`.
   Außerdem füllt app.js beim Start jedes Element mit `data-ic="NAME"` mit dem Icon – benutze in
   index.html also `<span class="ic" data-ic="map"></span>` statt Emojis/Inline-SVG.
2. Diese Namen MÜSSEN existieren:
   - Navigation/Fenster: `map code play book trophy image sun moon minimize maximize restore close`
   - Allgemein: `lock star star-filled check alert info bulb key reset chevron-left chevron-right copy eye
     plus upload trash download folder search save link globe send rank-up flag party crown target
     funfact user drag`
   - Level-Typen: `lernen fehler verbessern projekt`
   - Welten: `world-1` … `world-10` (Erste Schritte, Text gestalten, Listen, Links & Bilder, Tabellen,
     Formulare, Struktur & Semantik, CSS Farbe, Bilder & GIFs, Eigene Website)
   - Spickzettel-Kategorien: `cat-grundgeruest cat-text cat-listen cat-links cat-bilder cat-tabellen
     cat-formulare cat-struktur cat-css cat-medien`
   - Abzeichen: `badge-first badge-ten badge-quarter badge-half badge-all badge-stars10 badge-stars50
     badge-bugs badge-fixer badge-boss badge-boss5 badge-css badge-play badge-ref badge-img`
   Weitere Namen darfst du ergänzen.
3. Alle IDs in index.html bleiben erhalten (app.js braucht sie). Du darfst Struktur/Klassen in
   index.html ändern, solange die IDs bleiben.
4. Klassen, die app.js erzeugt (bitte alle stylen): `.world .world.locked .world-head .world-icon
   .world-prog .bar .level-row .level-node(.done .locked .current .boss) .ln-type .ln-stars .tooltip
   .lock-ico .chip(.type .fehler .verbessern .projekt .xp) .checklist li(.ok .bad .pop) .ci .hint .hl
   .code-block .tk-tag .tk-attr .tk-str .tk-com .tk-br .toast(.ok .bad) .ref .ref-top .search .cats
   .cat-btn(.active) .ref-list .ref-cat-title .ref-grid .ref-card .ref-card-head .ref-tag .ref-desc
   .ref-code .ref-actions .ref-preview(.open) .ref-empty .mini-btn .profile-card .avatar .name-input
   .sub .stats .stat .section-title .badges .badge(.got) .bi .ranks .rank-pill(.got .now) .settings
   .setting .switch .modal* .stars span(.on) .nb .ic`
   Neu für die Bilder-Schublade (`#imgDrawer`, gleiche `.drawer`-Mechanik wie `#drawer`, öffnet über
   Klasse `.open`): `.img-section .img-section-title .img-drop(.over) .img-drop-hint .img-grid .img-card
   .img-thumb .img-name .img-actions .img-howto` (Anleitung mit `<ol>`), `.img-empty`.
   Desktop: `html.desktop` (transparentes Fenster mit runden Ecken, body padding 8px),
   `html.desktop.maximized` (keine Rundung). Diese Mechanik beibehalten! Fenster-Ecken sollen rund
   bleiben (Wunsch des Auftraggebers).
5. Theme: `:root[data-theme="light"]` und `:root[data-theme="dark"]` – Standard wird **light**.
   Die CodeMirror-Farben laufen über `.cm-s-default .cm-*` (siehe style.css).

## Arbeitsweise
- app.js wird parallel von jemand anderem angepasst (Icons per `data-ic`, Bilder-Schublade).
  Bis das fertig ist, fehlen evtl. Icons in den Screenshots – das ist ok.
- Baue zum Prüfen deines Icon-Sets eine Galerie `tools/icon-gallery.html`, die alle ICONS anzeigt.
- Screenshots machen: Playwright ist installiert (`require('playwright')`, `chromium.launch()`),
  z. B. `file:///home/user/html-quest/app/index.html` bei 1400×880 öffnen. Scratchpad:
  `/tmp/claude-0/-home-user/bc307021-dfe5-52a3-89e4-3d10d3de29be/scratchpad/design/`.
  Nützlich: `window.__quest.openLevel(5); window.__quest.showView('level')`, Ansichten
  `map level play ref profile`.
- Schau dir Screenshots kritisch an und iteriere, bis es wirklich gut aussieht – in hell UND dunkel,
  bei 1400×880 und 1100×700.
