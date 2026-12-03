# Brief: Level schreiben für „HTML-Quest“

HTML-Quest ist eine Lern-App für Schüler:innen der 10. Klasse (Deutschland) mit NULL Vorwissen.
Links steht der Code-Editor, rechts die Live-Vorschau. Jedes Level erklärt kurz etwas Neues
(oder lässt Fehler finden / Code verbessern) und prüft den Code dann automatisch.

## Ton
- Deutsch, Du-Form, locker, motivierend, ein bisschen witzig (Jugendsprache sparsam, nicht cringe).
- Erklärungen KURZ: 2–6 Sätze. Kein Fachchinesisch ohne Erklärung. Alltagsvergleiche sind gut.
- Jede Aufgabe eindeutig und machbar in 1–5 Minuten. Konkrete Texte vorgeben, die geprüft werden.
- Themen-Beispiele aus der Lebenswelt: Schule, Lieblingsessen, Haustiere, Games, Musik, Sport, Klassenfahrt.

## Dateiformat (exakt so)
Datei: `/home/user/html-quest/app/levels/levels-XX.js`

```js
window.LEVELS = (window.LEVELS || []).concat([
  {
    id: 1,                 // fortlaufend, eindeutig
    world: 1,              // Welt-Nummer (1–10)
    type: 'lernen',        // 'lernen' | 'fehler' | 'verbessern' | 'projekt'
    xp: 10,                // 10 (leicht) … 50 (Boss/Projekt)
    title: 'Deine erste Überschrift',
    intro: `HTML-String: kurze Erklärung. <b>fett</b>, <code>&lt;h1&gt;</code>, <ul><li>…</li></ul> erlaubt.`,
    example: `<h1>Hallo Welt!</h1>`,   // ROHER Code-Beispiel (wird als Code angezeigt) – oder '' wenn keins
    task: `HTML-String: was genau zu tun ist.`,
    starter: `<!-- Code, der im Editor steht, wenn das Level startet -->\n`,
    solution: `<h1>Ich lerne HTML</h1>`,   // eine korrekte Lösung (roher Code)
    hints: ['Tipp 1 (sanft)', 'Tipp 2 (deutlicher, fast die Lösung)'],   // HTML-Strings
    checks: [
      { label: 'Es gibt eine Überschrift &lt;h1&gt;', test: h => !!h.$('h1') },
      { label: 'Der Text lautet „Ich lerne HTML“', test: h => h.text('h1').toLowerCase() === 'ich lerne html' }
    ],
    funFact: 'Optional: kurzer Fun-Fact (Klartext)'   // optional
  },
  ...
]);
```

WICHTIG zu Strings:
- `intro`, `task`, `hints`, `label` werden als HTML angezeigt → spitze Klammern dort IMMER als `&lt;` und `&gt;` schreiben, z. B. `<code>&lt;p&gt;</code>`.
- `example`, `starter`, `solution` sind ROHER Code (normale `<` `>`). In Template-Literals keine Backticks und kein `${` verwenden.
- Zeilenumbrüche in starter/solution: echte Zeilenumbrüche im Template-Literal, Einrückung mit 2 Leerzeichen.

## Das Hilfsobjekt `h` in den Checks
Der Code wird in einem iframe gerendert. `h` hat:
- `h.code` – Originalcode; `h.clean` – Code ohne HTML-Kommentare; `h.lc` – clean in Kleinbuchstaben
- `h.doc` – gerendertes Dokument
- `h.$(sel)` / `h.$$(sel)` – querySelector / querySelectorAll (Array)
- `h.text(sel)` – getrimmter Text (Whitespace zusammengefasst) des ersten Treffers, sonst ''
- `h.attr(sel, name)` – Attributwert oder null
- `h.css(sel, prop)` – berechneter CSS-Wert (z. B. 'rgb(255, 0, 0)')
- `h.cssIs(sel, prop, erwartet)` – true, wenn berechneter Wert = erwarteter Wert (z. B. `h.cssIs('h1','color','red')`, `h.cssIs('p','font-size','20px')`, `h.cssIs('h1','text-align','center')`). Funktioniert mit Farbnamen, Hex, px usw.
- `h.opens(tag)` / `h.closes(tag)` – Anzahl `<tag …>` bzw. `</tag>` im ROHEN Code (ohne Kommentare)
- `h.balanced(tag)` – opens>0 und opens===closes
- `h.raw(/regex/)` – Regex-Test auf clean-Code
- `h.hasComment()` – Code enthält einen HTML-Kommentar

Achtung: Der Browser „repariert“ kaputtes HTML im gerenderten DOM (fehlende End-Tags werden ergänzt,
html/head/body werden automatisch erzeugt). Für „Fehler finden“-Level und fürs Grundgerüst deshalb
mit `h.opens/h.closes/h.balanced/h.raw` auf dem rohen Code prüfen!

Checks sollen:
- fair und tolerant sein (Groß/Kleinschreibung beim Text egal, Leerzeichen egal, Satzzeichen tolerant),
- das prüfen, was die Aufgabe verlangt (nicht mehr),
- verständliche Labels haben (die Schüler sehen sie als Checkliste ✔/✘).
- Der Starter-Code darf NICHT schon alle Checks bestehen. Die solution MUSS alle bestehen.

## Bilder
Diese Bilder existieren lokal und können in Leveln verwendet werden (relativer Pfad genau so):
`bilder/katze.svg`, `bilder/hund.svg`, `bilder/pizza.svg`, `bilder/berg.svg`, `bilder/rakete.svg`, `bilder/logo.svg`
Links nach außen (z. B. https://de.wikipedia.org) sind ok – die Prüfung schaut nur auf Attribute.
Für audio/video gibt es keine Dateien → nur Tags/Attribute prüfen.

## Level-Typen pro Welt (10 Level je Welt)
- ~6× `lernen` – ein neues Konzept, Erklärung + kleine Aufgabe
- ~2× `fehler` – Starter-Code enthält 1–3 Fehler (z. B. vergessenes End-Tag, Tippfehler im Tag, falsch verschachtelt, fehlendes Anführungszeichen, falsches Attribut); Aufgabe: „Finde und behebe die Fehler“. Sag ungefähr, wie viele Fehler es gibt.
- ~1× `verbessern` – Code funktioniert, ist aber schlecht (z. B. Überschrift als fett formatierter Absatz statt h1, fehlendes alt, Tabelle ohne th, alles in einer Zeile); Aufgabe: verbessern.
- Das 10. Level jeder Welt ist ein `projekt` (Boss-Level, xp 40–50): kombiniert alles aus der Welt zu einer kleinen fertigen Seite, mit 5–8 Checks.
Der erste Level einer Welt sollte die Welt kurz einleiten.

Spätere Level dürfen Wissen aus früheren Welten voraussetzen. Der Starter-Code soll dem Schüler helfen
(z. B. vorhandenes Grundgerüst mit Kommentar „Dein Code hier“), damit nicht jedes Mal alles neu getippt werden muss.

## Lehrplan (alle 100 Level)
1–10   Welt 1 „Erste Schritte“: Was ist HTML/Tags (h1), Absatz p, mehrere Absätze, Überschriften h1–h6 (Hierarchie), Grundgerüst (<!DOCTYPE html>, html, head, body), title im head, Kommentare <!-- -->, Fehler finden (fehlende End-Tags), Verbessern (Überschriften-Hierarchie), BOSS: „Über mich“-Seite mit Grundgerüst.
11–20  Welt 2 „Text gestalten“: strong, em, br, hr, mark, sub/sup (H<sub>2</sub>O, x²), blockquote/q, pre/code, Fehler (falsch verschachtelt <strong><em></strong></em>), BOSS: Zeitungsartikel / Gedicht.
21–30  Welt 3 „Listen“: ul+li, ol, ol mit start/reversed/type, verschachtelte Listen, dl/dt/dd, Fehler (li ohne ul, nicht geschlossen), Verbessern (Liste per <br> und „-“ → echte ul), BOSS: Top-5-Liste + Einkaufszettel.
31–40  Welt 4 „Links & Bilder“: a href, target="_blank", Sprungmarken (id + href="#…"), mailto:, img src+alt, width/height, Bild als Link, figure/figcaption, Fehler (fehlendes Anführungszeichen, href vergessen, alt fehlt), BOSS: Haustier-Fanseite.
41–50  Welt 5 „Tabellen“: table/tr/td, th, caption, thead/tbody/tfoot, colspan, rowspan, Fehler, Verbessern (td → th für Kopfzeile), BOSS: Stundenplan.
51–60  Welt 6 „Formulare“: form, input type=text, label for/id, placeholder, Typen email/password/number/date, checkbox & radio (gleicher name), select/option, textarea, button + required, BOSS: Anmeldung Klassenfahrt.
61–70  Welt 7 „Struktur & Semantik“: div, span, Attribute id & class, header, nav, main, section, article, aside, footer, Fehler/Verbessern (div-Suppe → semantisch), BOSS: komplettes Seitenlayout (header/nav/main/footer).
71–80  Welt 8 „CSS – Farbe ins Spiel“: style-Attribut, <style> im head + Element-Selektor, color, background-color, font-size, font-family, text-align, Klassen-Selektor .klasse, ID-Selektor #id, BOSS: gestylte Visitenkarte.
81–90  Welt 9 „CSS – Boxen & Layout“: Box-Modell padding, margin, border, border-radius, width/max-width, display:flex, justify-content/align-items, gap, :hover, BOSS: drei Karten nebeneinander mit Flexbox.
91–100 Welt 10 „Profi-Projekte“: meta charset + viewport, lang-Attribut, audio/video mit controls, Barrierefreiheit (alt-Texte, label, Überschriften-Reihenfolge), große Fehlerjagd (5 Fehler), Rezeptseite, Steckbrief/Portfolio, Level 100 = FINALE: eigene komplette Website mit Grundgerüst, Semantik, Liste, Link, Bild, Tabelle ODER Formular und CSS (8+ Checks).

## Prüfen
Teste deine Datei mit: `node /home/user/html-quest/tools/validate.js levels-XX.js`
Das rendert jede solution (muss alle Checks bestehen) und jeden starter (darf NICHT alles bestehen).
Wiederhole, bis „all OK ✔“ erscheint. Vorlage: `/home/user/html-quest/app/levels/_beispiel.js`.
Ändere KEINE anderen Dateien.
