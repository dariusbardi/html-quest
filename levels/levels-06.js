window.LEVELS = (window.LEVELS || []).concat([

  /* ===================== WELT 10: Deine eigene Website (91–100) ===================== */

  {
    id: 91,
    world: 10,
    type: 'lernen',
    xp: 15,
    title: 'Das Profi-Grundgerüst',
    intro: `Willkommen in der letzten Welt! Hier baust du Schritt für Schritt deine eigenen Websites – mit allem, was du bisher gelernt hast. Zum Start machen wir dein Grundgerüst „profi-fertig“. Zwei kleine Zusätze gehören auf jede echte Website:<ul><li><code>&lt;html lang="de"&gt;</code> – das <b>Attribut</b> <code>lang</code> sagt dem Browser, dass die Seite auf Deutsch ist. Vorlese-Programme (Screenreader) sprechen den Text dann richtig aus.</li><li><code>&lt;meta charset="UTF-8"&gt;</code> – steht ganz oben im <code>&lt;head&gt;</code> und sorgt dafür, dass Umlaute wie ä, ö, ü und ß richtig angezeigt werden.</li></ul><code>&lt;meta&gt;</code> hat kein End-Tag – genau wie <code>&lt;img&gt;</code> oder <code>&lt;br&gt;</code>.`,
    example: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Titel im Browser-Tab</title>
</head>
<body>
  <!-- Inhalt der Seite -->
</body>
</html>`,
    task: `Mach das Grundgerüst profi-fertig:<ul><li>Ergänze im <code>&lt;html&gt;</code>-Tag das Attribut <code>lang="de"</code>.</li><li>Schreib <code>&lt;meta charset="UTF-8"&gt;</code> als erste Zeile in den <code>&lt;head&gt;</code>.</li><li>Ändere den Titel in <b>Meine Website</b>.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Neue Seite</title>
</head>
<body>
  <h1>Grüß dich!</h1>
  <p>Hier entsteht meine eigene Website. Schön, dass du da bist.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Meine Website</title>
</head>
<body>
  <h1>Grüß dich!</h1>
  <p>Hier entsteht meine eigene Website. Schön, dass du da bist.</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<HTML LANG="de-DE">
<HEAD>
  <META CHARSET="utf-8">
  <TITLE>meine website</TITLE>
</HEAD>
<BODY>
  <H1>Grüß dich!</H1>
  <P>Hier entsteht meine eigene Website. Schön, dass du da bist.</P>
</BODY>
</HTML>
`,
      `<!DOCTYPE html>
<html lang='de'>
  <head>
    <title>Meine Website</title>
    <meta charset='UTF-8'>
  </head>
  <body>
    <h1>Grüß dich!</h1>
    <p>Hier entsteht meine eigene Website.</p>
  </body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <title>Meine Website</title>
</head>
<body>
  <meta charset="UTF-8">
  <h1>Grüß dich!</h1>
  <p>Hier entsteht meine eigene Website. Schön, dass du da bist.</p>
</body>
</html>
`
    ],
    hints: [
      'Das Attribut kommt direkt in das Start-Tag: <code>&lt;html lang="de"&gt;</code>. Die meta-Zeile schreibst du in die Zeile unter <code>&lt;head&gt;</code>.',
      'Fast die Lösung: <code>&lt;html lang="de"&gt;</code>, dann <code>&lt;head&gt;</code>, darunter <code>&lt;meta charset="UTF-8"&gt;</code> und <code>&lt;title&gt;Meine Website&lt;/title&gt;</code>.'
    ],
    checks: [
      { label: 'Das &lt;html&gt;-Tag hat das Attribut <code>lang="de"</code>', test: h => h.raw(/<html\s[^>]*lang\s*=\s*["']?de\b/i) },
      { label: 'Es gibt <code>&lt;meta charset="UTF-8"&gt;</code>', test: h => h.raw(/<meta\s[^>]*charset\s*=\s*["']?utf-8/i) },
      { label: 'Die meta-Zeile steht im &lt;head&gt;', test: h => { const c = h.lc; const s = c.search(/<head[\s>]/); const m = c.search(/<meta\s[^>]*charset/); const e = c.indexOf('</head>'); return s >= 0 && m > s && m < e; } },
      { label: 'Der Titel lautet „Meine Website“', test: h => h.text('title').toLowerCase() === 'meine website' },
      { label: 'Das Grundgerüst ist vollständig (DOCTYPE, html, head, body)', test: h => h.raw(/<!doctype html>/i) && h.balanced('html') && h.balanced('head') && h.balanced('body') }
    ],
    funFact: 'UTF-8 kennt über eine Million Zeichen – von ä und ß über chinesische Schriftzeichen bis zu Emojis. Heute nutzen fast alle Websites der Welt diese Zeichenkodierung.'
  },

  {
    id: 92,
    world: 10,
    type: 'lernen',
    xp: 20,
    title: 'Ein YouTube-Video einbauen',
    intro: `Videos von YouTube kannst du direkt in deine Seite einbauen. Das geht so: Unter dem Video auf <b>„Teilen“</b> klicken, dann <b>„Einbetten“</b> wählen und den Code kopieren. Du bekommst ein <code>&lt;iframe&gt;</code> – das ist wie ein <b>Fenster</b> in deiner Seite, durch das man eine andere Seite sieht.<ul><li>Wichtig: In <code>src</code> steht eine Adresse mit <code>/embed/</code>. Der normale Link mit <code>watch?v=</code> funktioniert im iframe nicht.</li><li>Mit <code>width</code> und <code>height</code> legst du die Größe fest.</li><li>Ein <code>title</code> beschreibt das Video für Screenreader.</li></ul>Ohne Internet (oder wenn YouTube in der Schule gesperrt ist) bleibt das Fenster leer – dein Code ist trotzdem richtig.`,
    example: `<iframe width="560" height="315" src="https://www.youtube.com/embed/VIDEO-ID" title="YouTube video player"></iframe>`,
    task: `Füge unter der Überschrift dieses Video ein – so, wie YouTube es dir beim Einbetten geben würde:<ul><li><code>src="https://www.youtube.com/embed/jNQXAC9IVRw"</code></li><li><code>width="560"</code> und <code>height="315"</code></li><li><code>title="YouTube video player"</code></li></ul>Vergiss das End-Tag <code>&lt;/iframe&gt;</code> nicht. Du darfst auch ein anderes Video nehmen – Hauptsache, die Adresse enthält <code>/embed/</code>.`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsvideo</title>
</head>
<body>
  <h1>Mein Lieblingsvideo</h1>
  <!-- Füge hier den Einbettungscode ein -->

  <p>Das ist das allererste Video, das jemals auf YouTube hochgeladen wurde.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsvideo</title>
</head>
<body>
  <h1>Mein Lieblingsvideo</h1>
  <iframe width="560" height="315" src="https://www.youtube.com/embed/jNQXAC9IVRw" title="YouTube video player"></iframe>

  <p>Das ist das allererste Video, das jemals auf YouTube hochgeladen wurde.</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsvideo</title>
</head>
<body>
  <h1>Mein Lieblingsvideo</h1>
  <IFRAME WIDTH="400" HEIGHT="225" SRC="https://www.youtube-nocookie.com/embed/abc123XYZ_-" TITLE="Mein Musikvideo" frameborder="0" allowfullscreen></IFRAME>
  <p>Mein Lieblingssong zum Mitsingen.</p>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsvideo</title>
</head>
<body>
  <h1>Mein Lieblingsvideo</h1>
  <iframe width="560" height="315" src="https://www.youtube.com/watch?v=jNQXAC9IVRw" title="YouTube video player"></iframe>
  <p>Das ist das allererste Video, das jemals auf YouTube hochgeladen wurde.</p>
</body>
</html>
`
    ],
    hints: [
      'Ein iframe ist ein Element mit Start- und End-Tag: <code>&lt;iframe …&gt;&lt;/iframe&gt;</code>. Alle Angaben stehen als Attribute im Start-Tag.',
      'Fast die Lösung: <code>&lt;iframe width="560" height="315" src="https://www.youtube.com/embed/jNQXAC9IVRw" title="YouTube video player"&gt;&lt;/iframe&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt ein &lt;iframe&gt;', test: h => !!h.$('iframe') },
      { label: 'Die Adresse in <code>src</code> ist ein YouTube-Link mit <code>/embed/</code>', test: h => /^https:\/\/(www\.)?youtube(-nocookie)?\.com\/embed\/[\w-]+/i.test((h.attr('iframe', 'src') || '').trim()) },
      { label: 'Das iframe hat <code>width</code> und <code>height</code>', test: h => !!(h.attr('iframe', 'width') || '').trim() && !!(h.attr('iframe', 'height') || '').trim() },
      { label: 'Das iframe hat einen <code>title</code>', test: h => !!(h.attr('iframe', 'title') || '').trim() },
      { label: 'Das iframe ist mit <code>&lt;/iframe&gt;</code> geschlossen', test: h => h.balanced('iframe') }
    ],
    funFact: 'Das Video „Me at the zoo“ wurde am 23. April 2005 hochgeladen und ist nur 19 Sekunden lang. Es ist das erste Video auf YouTube und wurde seitdem über 300 Millionen Mal angeschaut.'
  },

  {
    id: 93,
    world: 10,
    type: 'verbessern',
    xp: 20,
    title: 'Ordnung im Code',
    intro: `Dem Browser ist es egal, ob dein Code ordentlich aussieht – Menschen nicht! Wenn du (oder deine Lehrkraft) einen Fehler suchst, hilft Ordnung enorm. Drei Regeln:<ul><li><b>Jedes Element in eine eigene Zeile.</b></li><li><b>Einrücken:</b> Was <i>in</i> einem anderen Element steckt, rückst du mit 2 Leerzeichen ein. So siehst du sofort, was wozu gehört.</li><li><b>Kommentare</b> wie <code>&lt;!-- Einkaufsliste --&gt;</code> beschriften die Bereiche deiner Seite – wie Etiketten auf Umzugskartons.</li></ul>`,
    example: `<!-- Lieblingsessen -->
<h2>Lieblingsessen</h2>
<ul>
  <li>Pizza</li>
  <li>Sushi</li>
</ul>`,
    task: `Der Code im body funktioniert, steht aber alles in einer Zeile. Räum ihn auf:<ul><li>Jedes Element (<code>&lt;h1&gt;</code>, <code>&lt;h2&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;li&gt;</code>) beginnt in einer eigenen Zeile.</li><li>Der Inhalt im body ist eingerückt, die <code>&lt;li&gt;</code> sind noch weiter eingerückt als das <code>&lt;ul&gt;</code>.</li><li>Schreib mindestens <b>2 Kommentare</b>, die Bereiche beschriften (z. B. <code>&lt;!-- Einleitung --&gt;</code> und <code>&lt;!-- Lieblingsspieler --&gt;</code>).</li></ul>Der Inhalt soll gleich bleiben.`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Hobby</title>
</head>
<body>
<h1>Mein Hobby: Fußball</h1><p>Ich spiele seit fünf Jahren im Verein.</p><h2>Meine Lieblingsspieler</h2><ul><li>Jamal Musiala</li><li>Alexandra Popp</li><li>Florian Wirtz</li></ul><p>Training ist immer dienstags und donnerstags.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Hobby</title>
</head>
<body>
  <!-- Einleitung -->
  <h1>Mein Hobby: Fußball</h1>
  <p>Ich spiele seit fünf Jahren im Verein.</p>

  <!-- Lieblingsspieler -->
  <h2>Meine Lieblingsspieler</h2>
  <ul>
    <li>Jamal Musiala</li>
    <li>Alexandra Popp</li>
    <li>Florian Wirtz</li>
  </ul>

  <!-- Trainingszeiten -->
  <p>Training ist immer dienstags und donnerstags.</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<title>Mein Hobby</title>
</head>
<body>
    <!-- Oberer Teil -->
    <H1>Mein Hobby: Fußball</H1>
    <P>Ich spiele seit fünf Jahren im Verein.</P>
    <!-- Liste der Spieler -->
    <H2>Meine Lieblingsspieler</H2>
    <UL>
        <LI>Jamal Musiala</LI>
        <LI>Alexandra Popp</LI>
        <LI>Florian Wirtz</LI>
    </UL>
    <P>Training ist immer dienstags und donnerstags.</P>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Hobby</title>
</head>
<body>
<h1>Mein Hobby: Fußball</h1>
<p>Ich spiele seit fünf Jahren im Verein.</p>
<h2>Meine Lieblingsspieler</h2>
<ul>
<li>Jamal Musiala</li>
<li>Alexandra Popp</li>
<li>Florian Wirtz</li>
</ul>
<p>Training ist immer dienstags und donnerstags.</p>
</body>
</html>
`
    ],
    hints: [
      'Setz den Cursor vor jedes Start-Tag wie <code>&lt;p&gt;</code> oder <code>&lt;li&gt;</code> und drück Enter. Danach rückst du mit Leerzeichen ein.',
      'So soll die Liste aussehen: <code>&lt;ul&gt;</code> mit 2 Leerzeichen davor, jedes <code>&lt;li&gt;</code> mit 4 Leerzeichen davor. Über die Bereiche schreibst du Kommentare wie <code>&lt;!-- Lieblingsspieler --&gt;</code>.'
    ],
    checks: [
      { label: 'Der Inhalt ist noch da (Überschrift, 3 Spieler, 2 Absätze)', test: h => h.text('h1').toLowerCase().includes('fußball') && h.$$('ul li').length === 3 && h.$$('p').length >= 2 },
      { label: 'Jedes Element (h1, h2, p, ul, li) beginnt in einer eigenen Zeile', test: h => h.clean.split('\n').every(l => (l.match(/<(h1|h2|p|ul|li)[\s>]/gi) || []).length <= 1) },
      { label: 'Die &lt;h1&gt;-Zeile im body ist eingerückt', test: h => /^[ \t]+<h1[\s>]/im.test(h.clean) },
      { label: 'Die &lt;li&gt;-Zeilen sind weiter eingerückt als das &lt;ul&gt;', test: h => { const lines = h.clean.split('\n'); const ind = l => l.match(/^[ \t]*/)[0].replace(/\t/g, '    ').length; const ul = lines.find(l => /^\s*<ul[\s>]/i.test(l)); const lis = lines.filter(l => /^\s*<li[\s>]/i.test(l)); return !!ul && lis.length >= 3 && lis.every(l => ind(l) > ind(ul)); } },
      { label: 'Mindestens 2 Kommentare beschriften die Bereiche', test: h => (h.code.match(/<!--[\s\S]*?-->/g) || []).length >= 2 }
    ],
    funFact: 'Profis streiten sich seit Jahrzehnten, ob man mit Leerzeichen oder mit der Tab-Taste einrückt. Wichtig ist nur: Bleib in einer Datei bei einer Variante.'
  },

  {
    id: 94,
    world: 10,
    type: 'fehler',
    xp: 30,
    title: 'Die große Fehlerjagd',
    intro: `Zeit für die große Fehlerjagd! In dieser Seite für das Schulfest haben sich <b>5 Fehler</b> versteckt – quer durch alles, was du gelernt hast. Typische Verdächtige:<ul><li>End-Tag passt nicht zum Start-Tag</li><li>Tags falsch verschachtelt</li><li>Tippfehler in einem Attribut</li><li>vergessenes End-Tag</li><li>fehlendes Anführungszeichen</li></ul>Schau dir die Vorschau an: Wo sieht etwas komisch aus? Dort lohnt es sich zu suchen.`,
    example: '',
    task: `Finde und behebe alle <b>5 Fehler</b>. Der Inhalt soll gleich bleiben – nur der Code wird repariert.`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Unser Schulfest</title>
</head>
<body>
  <h1>Unser Schulfest</h2>
  <p>Am Freitag feiern wir <strong>unser großes Sommerfest!</p></strong>
  <img scr="bilder/pizza.svg" alt="Eine leckere Pizza">

  <h2>Das gibt es</h2>
  <ul>
    <li>Pizzastand der 10b
    <li>Kuchenbuffet</li>
    <li>Fußballturnier</li>
  </ul>

  <p>So findest du uns: <a href="https://www.openstreetmap.org>Karte öffnen</a></p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Unser Schulfest</title>
</head>
<body>
  <h1>Unser Schulfest</h1>
  <p>Am Freitag feiern wir <strong>unser großes Sommerfest!</strong></p>
  <img src="bilder/pizza.svg" alt="Eine leckere Pizza">

  <h2>Das gibt es</h2>
  <ul>
    <li>Pizzastand der 10b</li>
    <li>Kuchenbuffet</li>
    <li>Fußballturnier</li>
  </ul>

  <p>So findest du uns: <a href="https://www.openstreetmap.org">Karte öffnen</a></p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<HTML lang="de">
<HEAD>
  <META charset="UTF-8">
  <TITLE>Unser Schulfest</TITLE>
</HEAD>
<BODY>
  <H1>Unser Schulfest</H1>
  <P>Am Freitag feiern wir <STRONG>unser großes Sommerfest!</STRONG></P>
  <IMG SRC='bilder/pizza.svg' ALT='Eine leckere Pizza'>
  <H2>Das gibt es</H2>
  <UL>
    <LI>Pizzastand der 10b</LI>
    <LI>Kuchenbuffet</LI>
    <LI>Fußballturnier</LI>
  </UL>
  <P>So findest du uns: <A HREF='https://www.openstreetmap.org/'>Karte öffnen</A></P>
</BODY>
</HTML>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Unser Schulfest</title>
</head>
<body>
  <h1>Unser Schulfest</h1>
  <p>Am Freitag feiern wir <strong>unser großes Sommerfest!</strong></p>
  <img scr="bilder/pizza.svg" alt="Eine leckere Pizza">
  <h2>Das gibt es</h2>
  <ul>
    <li>Pizzastand der 10b</li>
    <li>Kuchenbuffet</li>
    <li>Fußballturnier</li>
  </ul>
  <p>So findest du uns: <a href="https://www.openstreetmap.org">Karte öffnen</a></p>
</body>
</html>
`
    ],
    hints: [
      'Geh Zeile für Zeile durch den body. Prüfe bei jedem Start-Tag: Gibt es das passende End-Tag mit demselben Namen – und an der richtigen Stelle?',
      'Die Fehler stecken in: der &lt;h1&gt;-Zeile, der &lt;strong&gt;-Zeile, dem Bild (Attributname!), dem ersten Listenpunkt und dem Link (zähl die Anführungszeichen).'
    ],
    checks: [
      { label: 'Die Hauptüberschrift &lt;h1&gt; wird auch mit &lt;/h1&gt; geschlossen', test: h => h.balanced('h1') && h.opens('h2') === h.closes('h2') },
      { label: '&lt;strong&gt; ist richtig verschachtelt (erst &lt;/strong&gt;, dann &lt;/p&gt;)', test: h => h.balanced('strong') && h.raw(/<strong>[^<]*<\/strong>[^<]*<\/p>/i) },
      { label: 'Das Bild hat ein richtiges <code>src</code>-Attribut', test: h => h.attr('img', 'src') === 'bilder/pizza.svg' && !h.raw(/\sscr\s*=/i) },
      { label: 'Alle Listenpunkte &lt;li&gt; sind geschlossen', test: h => h.balanced('li') && h.$$('ul li').length === 3 },
      { label: 'Der Link zur Karte funktioniert', test: h => /^https:\/\/www\.openstreetmap\.org\/?$/i.test((h.attr('a', 'href') || '').trim()) && h.text('a').toLowerCase().includes('karte') }
    ],
    funFact: 'Der Begriff „Bug“ für Programmfehler wurde berühmt, als 1947 eine echte Motte in einem Großrechner gefunden wurde. Sie wurde ins Logbuch geklebt – mit dem Vermerk „erster echter Bug“.'
  },

  {
    id: 95,
    world: 10,
    type: 'projekt',
    xp: 40,
    title: 'Projekt: Dein Steckbrief',
    intro: `Dein erstes Abschlussprojekt: ein <b>Steckbrief</b>! Du kombinierst ein Bild, eine Tabelle und eine Liste. Der Steckbrief darf über dich sein, über dein Haustier oder über eine erfundene Figur. Die Texte denkst du dir selbst aus.<br><br><b>Wichtig:</b> Adresse, Handynummer oder Nachname gehören nie auf eine Website. Erfinde lieber etwas.`,
    example: `<table border="1">
  <tr>
    <th>Name</th>
    <td>Mila</td>
  </tr>
</table>`,
    task: `Bau deinen Steckbrief im body:<ul><li>Ändere die <code>&lt;h1&gt;</code>: statt „Dein Name“ steht dort ein Name, z. B. <b>Steckbrief: Mila</b>.</li><li>Ein Bild mit <code>alt</code>-Text (mitgeliefert, eigenes Foto über den „Bilder“-Knopf oder aus dem Internet).</li><li>Eine Tabelle mit mindestens <b>3 Zeilen</b>. In jeder Zeile steht links ein <code>&lt;th&gt;</code> (z. B. Name, Alter, Lieblingsfach) und rechts ein <code>&lt;td&gt;</code> mit der Info.</li><li>Eine <code>&lt;h2&gt;</code> „Das mag ich“ und darunter eine <code>&lt;ul&gt;</code> mit mindestens <b>3</b> Punkten.</li></ul>`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Steckbrief</title>
</head>
<body>
  <h1>Steckbrief: Dein Name</h1>

  <!-- 1. Bild -->

  <!-- 2. Tabelle mit Infos -->

  <!-- 3. Überschrift "Das mag ich" und Liste -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Steckbrief</title>
</head>
<body>
  <h1>Steckbrief: Mila</h1>

  <!-- 1. Bild -->
  <img src="bilder/katze.svg" alt="Eine Katze – mein Lieblingstier" width="200">

  <!-- 2. Tabelle mit Infos -->
  <table border="1">
    <tr>
      <th>Name</th>
      <td>Mila</td>
    </tr>
    <tr>
      <th>Alter</th>
      <td>15 Jahre</td>
    </tr>
    <tr>
      <th>Lieblingsfach</th>
      <td>Kunst</td>
    </tr>
  </table>

  <!-- 3. Überschrift "Das mag ich" und Liste -->
  <h2>Das mag ich</h2>
  <ul>
    <li>Zeichnen</li>
    <li>Volleyball</li>
    <li>Pizza mit extra Käse</li>
  </ul>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Steckbrief Bello</title>
</head>
<body>
  <h1>Bello – mein Steckbrief</h1>
  <h2>Das mag ich</h2>
  <ol>
    <li>Bälle jagen</li>
    <li>Leberwurst</li>
    <li>Im Matsch wühlen</li>
    <li>Schlafen auf dem Sofa</li>
  </ol>
  <ul>
    <li>Stöckchen</li>
    <li>Spaziergänge</li>
    <li>Kuscheln</li>
  </ul>
  <table>
    <tr><th>Name</th><td>Bello</td></tr>
    <tr><th>Rasse</th><td>Mischling</td></tr>
    <tr><th>Alter</th><td>4 Jahre</td></tr>
    <tr><th>Lieblingsspielzeug</th><td>Quietsche-Ente</td></tr>
  </table>
  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Bello beim Spielen">
</body>
</html>
`,
      `<!DOCTYPE html>
<HTML lang="de">
<HEAD>
  <META charset="UTF-8">
  <TITLE>Steckbrief</TITLE>
</HEAD>
<BODY>
  <H1>STECKBRIEF: Captain Kometa</H1>
  <IMG SRC="meine-bilder/kometa.png" ALT="Meine erfundene Weltraum-Heldin">
  <TABLE>
    <THEAD>
      <TR><TH>Name</TH><TD>Captain Kometa</TD></TR>
    </THEAD>
    <TBODY>
      <TR><TH>Heimat</TH><TD>Planet Zorb</TD></TR>
      <TR><TH>Superkraft</TH><TD>Fliegen</TD></TR>
    </TBODY>
  </TABLE>
  <H2>Das mag ich</H2>
  <UL>
    <LI>Sterne zählen</LI>
    <LI>Raketen bauen</LI>
    <LI>Weltraum-Eis</LI>
  </UL>
</BODY>
</HTML>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Steckbrief</title>
</head>
<body>
  <h1>Steckbrief: Mila</h1>
  <img src="bilder/katze.svg" alt="Eine Katze">
  <table border="1">
    <tr><td>Name</td><td>Mila</td></tr>
    <tr><td>Alter</td><td>15 Jahre</td></tr>
    <tr><td>Lieblingsfach</td><td>Kunst</td></tr>
  </table>
  <h2>Das mag ich</h2>
  <ul>
    <li>Zeichnen</li>
    <li>Volleyball</li>
    <li>Pizza</li>
  </ul>
</body>
</html>
`
    ],
    hints: [
      'Arbeite die Kommentare im Starter von oben nach unten ab. Eine Tabellenzeile sieht so aus: <code>&lt;tr&gt;&lt;th&gt;Alter&lt;/th&gt;&lt;td&gt;15 Jahre&lt;/td&gt;&lt;/tr&gt;</code>',
      'Bild: <code>&lt;img src="bilder/katze.svg" alt="Meine Katze"&gt;</code>. Liste: <code>&lt;h2&gt;Das mag ich&lt;/h2&gt;</code>, dann <code>&lt;ul&gt;</code> mit drei <code>&lt;li&gt;</code>.'
    ],
    checks: [
      { label: 'Die &lt;h1&gt; enthält „Steckbrief“ und einen Namen (nicht mehr „Dein Name“)', test: h => { const t = h.text('h1').toLowerCase(); return t.includes('steckbrief') && !t.includes('dein name') && t.replace('steckbrief', '').replace(/[^a-zäöüß0-9]/gi, '').length >= 2; } },
      { label: 'Es gibt ein Bild mit <code>src</code>', test: h => !!(h.attr('img', 'src') || '').trim() },
      { label: 'Jedes Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) },
      { label: 'Eine Tabelle mit mindestens 3 Zeilen', test: h => h.$$('table tr').length >= 3 },
      { label: 'Die Tabelle hat mindestens 3 &lt;th&gt; und 3 &lt;td&gt;', test: h => h.$$('table th').length >= 3 && h.$$('table td').length >= 3 },
      { label: 'Es gibt eine &lt;h2&gt;-Überschrift', test: h => h.text('h2').length > 0 },
      { label: 'Eine Liste &lt;ul&gt; mit mindestens 3 Punkten', test: h => h.$$('ul').some(u => u.querySelectorAll('li').length >= 3) }
    ],
    funFact: 'Steckbriefe gab es schon lange vor dem Internet: Früher hingen sie als „Wanted“-Plakate an Hauswänden. Heute ist fast jedes Profil in einer App eigentlich ein Steckbrief.'
  },

  {
    id: 96,
    world: 10,
    type: 'projekt',
    xp: 40,
    title: 'Projekt: Dein Lieblingsrezept',
    intro: `Was isst du am liebsten? In diesem Projekt baust du eine Rezeptseite. Hier merkst du, warum es zwei Arten von Listen gibt:<ul><li><b>Zutaten</b> haben keine feste Reihenfolge → <code>&lt;ul&gt;</code> (Punkte)</li><li><b>Zubereitungs-Schritte</b> müssen in der richtigen Reihenfolge passieren → <code>&lt;ol&gt;</code> (Nummern)</li></ul>Dazu kommt ein leckeres Bild oder GIF.`,
    example: '',
    task: `Bau deine Rezeptseite:<ul><li>Schreib in die <code>&lt;h1&gt;</code> den Namen deines Gerichts.</li><li>Ein Absatz <code>&lt;p&gt;</code>: Warum magst du das Gericht?</li><li>Ein Bild oder GIF mit <code>alt</code>-Text.</li><li>Eine <code>&lt;h2&gt;</code> <b>Zutaten</b> und darunter eine <code>&lt;ul&gt;</code> mit mindestens 3 Zutaten.</li><li>Eine <code>&lt;h2&gt;</code> <b>Zubereitung</b> und darunter eine <code>&lt;ol&gt;</code> mit mindestens 3 Schritten.</li></ul>`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsrezept</title>
</head>
<body>
  <h1></h1>

  <!-- Absatz: Warum magst du das Gericht? -->

  <!-- Bild oder GIF -->

  <!-- Zutaten: h2 + ul -->

  <!-- Zubereitung: h2 + ol -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsrezept</title>
</head>
<body>
  <h1>Pizza Margherita</h1>

  <!-- Absatz: Warum magst du das Gericht? -->
  <p>Selbstgemachte Pizza schmeckt einfach am besten – und man kann den Belag selbst aussuchen.</p>

  <!-- Bild oder GIF -->
  <img src="bilder/pizza.svg" alt="Eine Pizza mit Tomaten und Käse" width="250">

  <!-- Zutaten: h2 + ul -->
  <h2>Zutaten</h2>
  <ul>
    <li>1 fertiger Pizzateig</li>
    <li>200 g Tomatensoße</li>
    <li>1 Kugel Mozzarella</li>
    <li>frisches Basilikum</li>
  </ul>

  <!-- Zubereitung: h2 + ol -->
  <h2>Zubereitung</h2>
  <ol>
    <li>Ofen auf 220 Grad vorheizen.</li>
    <li>Teig ausrollen und mit Tomatensoße bestreichen.</li>
    <li>Mozzarella in Stücke zupfen und verteilen.</li>
    <li>12 Minuten backen, dann Basilikum drauf.</li>
  </ol>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Pfannkuchen</title>
</head>
<body>
  <H1>Omas Pfannkuchen</H1>
  <IMG SRC="bilder/herz.gif" ALT="Ein schlagendes Herz, weil ich Pfannkuchen liebe">
  <P>Die gibt es bei uns jeden Sonntag. Am liebsten mit Apfelmus!</P>
  <H2>Zubereitung</H2>
  <OL>
    <LI>Alles verrühren.</LI>
    <LI>Teig 10 Minuten ruhen lassen.</LI>
    <LI>In der Pfanne goldbraun backen.</LI>
  </OL>
  <H2>Zutaten</H2>
  <UL>
    <LI>250 g Mehl</LI>
    <LI>3 Eier</LI>
    <LI>500 ml Milch</LI>
  </UL>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mein Lieblingsrezept</title>
</head>
<body>
  <h1>Pizza Margherita</h1>
  <p>Selbstgemachte Pizza schmeckt einfach am besten.</p>
  <img src="bilder/pizza.svg" alt="Eine Pizza">
  <h2>Zutaten</h2>
  <ul>
    <li>Pizzateig</li>
    <li>Tomatensoße</li>
    <li>Mozzarella</li>
  </ul>
  <h2>Zubereitung</h2>
  <ul>
    <li>Ofen vorheizen.</li>
    <li>Teig belegen.</li>
    <li>Backen.</li>
  </ul>
</body>
</html>
`
    ],
    hints: [
      'Zutaten mit <code>&lt;ul&gt;</code>, Schritte mit <code>&lt;ol&gt;</code> – in beiden Listen steht jeder Punkt in einem eigenen <code>&lt;li&gt;</code>.',
      'Passende Bilder findest du über den „Bilder“-Knopf, z. B. <code>&lt;img src="bilder/pizza.svg" alt="Eine Pizza"&gt;</code>. Die Überschriften: <code>&lt;h2&gt;Zutaten&lt;/h2&gt;</code> und <code>&lt;h2&gt;Zubereitung&lt;/h2&gt;</code>.'
    ],
    checks: [
      { label: 'Die &lt;h1&gt; enthält den Namen deines Gerichts', test: h => h.text('h1').length >= 2 },
      { label: 'Ein Absatz &lt;p&gt; mit einem Satz', test: h => h.$$('p').some(p => p.textContent.trim().length >= 10) },
      { label: 'Ein Bild oder GIF mit <code>src</code> und <code>alt</code>', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('src') || '').trim() && (i.getAttribute('alt') || '').trim()) },
      { label: 'Eine &lt;h2&gt; „Zutaten“', test: h => h.$$('h2').some(x => x.textContent.toLowerCase().includes('zutat')) },
      { label: 'Eine &lt;ul&gt; mit mindestens 3 Zutaten', test: h => h.$$('ul').some(u => u.querySelectorAll('li').length >= 3) },
      { label: 'Eine &lt;h2&gt; „Zubereitung“', test: h => h.$$('h2').some(x => x.textContent.toLowerCase().includes('zubereitung')) },
      { label: 'Eine nummerierte Liste &lt;ol&gt; mit mindestens 3 Schritten', test: h => h.$$('ol').some(o => o.querySelectorAll('li').length >= 3) }
    ],
    funFact: 'Die Pizza Margherita soll 1889 in Neapel für Königin Margherita erfunden worden sein. Tomate, Mozzarella und Basilikum zeigen die Farben der italienischen Flagge.'
  },

  {
    id: 97,
    world: 10,
    type: 'projekt',
    xp: 45,
    title: 'Projekt: Infoseite zur Klassenfahrt',
    intro: `Die Klassenfahrt steht an und alle fragen: „Was machen wir eigentlich wann?“ Bau eine Infoseite, auf der alles Wichtige steht: eine Programm-Tabelle, ein Bild vom Reiseziel und ein Link mit mehr Infos. Ziel und Programm darfst du dir selbst ausdenken.`,
    example: `<table border="1">
  <caption>Unser Programm</caption>
  <tr>
    <th>Tag</th>
    <th>Programm</th>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Anreise mit dem Bus</td>
  </tr>
</table>`,
    task: `Bau die Infoseite:<ul><li>Eine <code>&lt;h1&gt;</code>, die das Wort <b>Klassenfahrt</b> enthält.</li><li>Ein Absatz <code>&lt;p&gt;</code> mit einer kurzen Info (Wohin? Wann?).</li><li>Ein Bild mit <code>alt</code>-Text.</li><li>Eine Tabelle mit <code>&lt;caption&gt;</code>, einer Kopfzeile aus <code>&lt;th&gt;</code> (z. B. Tag, Programm) und mindestens <b>3 Tagen</b>.</li><li>Ein Link mit mehr Infos zum Reiseziel (<code>https://…</code>), der sich in einem <b>neuen Tab</b> öffnet.</li></ul>`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Klassenfahrt</title>
</head>
<body>
  <!-- Überschrift und kurze Info -->

  <!-- Bild vom Reiseziel -->

  <!-- Tabelle: Unser Programm -->

  <!-- Link mit mehr Infos (neuer Tab) -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Klassenfahrt</title>
</head>
<body>
  <!-- Überschrift und kurze Info -->
  <h1>Klassenfahrt in den Harz</h1>
  <p>Vom 12. bis 14. Mai fährt die 10b in die Jugendherberge Wernigerode. Treffpunkt ist um 8 Uhr am Schultor.</p>

  <!-- Bild vom Reiseziel -->
  <img src="bilder/berg.svg" alt="Berge mit Schnee auf den Gipfeln" width="300">

  <!-- Tabelle: Unser Programm -->
  <table border="1">
    <caption>Unser Programm</caption>
    <tr>
      <th>Tag</th>
      <th>Programm</th>
    </tr>
    <tr>
      <td>Montag</td>
      <td>Anreise und Stadtrallye</td>
    </tr>
    <tr>
      <td>Dienstag</td>
      <td>Wanderung auf den Brocken</td>
    </tr>
    <tr>
      <td>Mittwoch</td>
      <td>Baumwipfelpfad und Rückfahrt</td>
    </tr>
  </table>

  <!-- Link mit mehr Infos (neuer Tab) -->
  <p>Mehr über den Brocken: <a href="https://de.wikipedia.org/wiki/Brocken" target="_blank">Wikipedia-Artikel</a></p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<HTML lang="de">
<HEAD>
  <META charset="UTF-8">
  <TITLE>Klassenfahrt Hamburg</TITLE>
</HEAD>
<BODY>
  <H1>KLASSENFAHRT NACH HAMBURG</H1>
  <TABLE>
    <CAPTION>Programm</CAPTION>
    <THEAD>
      <TR><TH>Tag</TH><TH>Vormittag</TH><TH>Nachmittag</TH></TR>
    </THEAD>
    <TBODY>
      <TR><TD>Montag</TD><TD>Anreise</TD><TD>Hafenrundfahrt</TD></TR>
      <TR><TD>Dienstag</TD><TD>Miniatur Wunderland</TD><TD>Freizeit</TD></TR>
      <TR><TD>Mittwoch</TD><TD>Elbphilharmonie</TD><TD>Rückfahrt</TD></TR>
    </TBODY>
  </TABLE>
  <P>Wir fahren mit dem Zug. Bitte Schülerausweis mitbringen!</P>
  <A HREF="https://www.hamburg.de" TARGET="_blank">Infos zu Hamburg</A>
  <IMG SRC="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" ALT="Platzhalterbild für Hamburg">
</BODY>
</HTML>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Klassenfahrt</title>
</head>
<body>
  <h1>Klassenfahrt in den Harz</h1>
  <p>Vom 12. bis 14. Mai fährt die 10b in den Harz.</p>
  <img src="bilder/berg.svg" alt="Berge">
  <table border="1">
    <caption>Unser Programm</caption>
    <tr><td>Tag</td><td>Programm</td></tr>
    <tr><td>Montag</td><td>Anreise</td></tr>
    <tr><td>Dienstag</td><td>Wanderung</td></tr>
    <tr><td>Mittwoch</td><td>Rückfahrt</td></tr>
  </table>
  <a href="https://de.wikipedia.org/wiki/Brocken">Mehr Infos</a>
</body>
</html>
`
    ],
    hints: [
      'Die Tabelle beginnt mit <code>&lt;table&gt;</code>, direkt danach kommt <code>&lt;caption&gt;Unser Programm&lt;/caption&gt;</code>. Die erste Zeile besteht aus <code>&lt;th&gt;</code>, die anderen aus <code>&lt;td&gt;</code>.',
      'Ein Link in einem neuen Tab: <code>&lt;a href="https://de.wikipedia.org/wiki/Brocken" target="_blank"&gt;Mehr Infos&lt;/a&gt;</code>'
    ],
    checks: [
      { label: 'Die &lt;h1&gt; enthält „Klassenfahrt“', test: h => h.text('h1').toLowerCase().includes('klassenfahrt') },
      { label: 'Ein Absatz &lt;p&gt; mit einer Info', test: h => h.$$('p').some(p => p.textContent.trim().length >= 10) },
      { label: 'Ein Bild mit <code>src</code> und <code>alt</code>', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('src') || '').trim() && (i.getAttribute('alt') || '').trim()) },
      { label: 'Die Tabelle hat eine Beschriftung &lt;caption&gt;', test: h => h.text('table caption').length > 0 },
      { label: 'Die Tabelle hat eine Kopfzeile mit mindestens 2 &lt;th&gt;', test: h => h.$$('table th').length >= 2 },
      { label: 'Die Tabelle hat mindestens 4 Zeilen (Kopfzeile + 3 Tage)', test: h => h.$$('table tr').length >= 4 },
      { label: 'Ein Link mit <code>https://…</code>-Adresse', test: h => h.$$('a').some(a => /^https?:\/\/\S+/i.test((a.getAttribute('href') || '').trim())) },
      { label: 'Der Link öffnet sich in einem neuen Tab (<code>target="_blank"</code>)', test: h => h.$$('a').some(a => /^https?:\/\//i.test((a.getAttribute('href') || '').trim()) && (a.getAttribute('target') || '').toLowerCase() === '_blank') }
    ],
    funFact: 'Der Brocken ist mit 1141 Metern der höchste Berg Norddeutschlands. An rund 300 Tagen im Jahr liegt er im Nebel – die Aussicht ist also echte Glückssache.'
  },

  {
    id: 98,
    world: 10,
    type: 'projekt',
    xp: 45,
    title: 'Projekt: Deine Fan-Seite',
    intro: `Jeder ist Fan von irgendwas: einer Band, einem Spiel, einem Verein, einer Serie. Jetzt bekommt dein Lieblingsthema seine eigene Fan-Seite! Du brauchst Bilder, Links zu offiziellen Seiten, ein Zitat und etwas Farbe. Ein <b>Zitat</b> setzt du in <code>&lt;blockquote&gt;</code> – das kennst du aus Welt 2.`,
    example: `<blockquote>Das Leben ist wie ein Videospiel. Jeder Fehler bringt dich weiter.</blockquote>`,
    task: `Bau eine Fan-Seite über dein Lieblingsthema:<ul><li>Eine <code>&lt;h1&gt;</code> mit dem Namen deines Lieblingsthemas.</li><li>Mindestens ein Absatz <code>&lt;p&gt;</code>: Warum bist du Fan?</li><li>Mindestens <b>2 Bilder oder GIFs</b>, jedes mit <code>alt</code>-Text.</li><li>Ein Zitat in <code>&lt;blockquote&gt;</code> (oder <code>&lt;q&gt;</code>).</li><li>Mindestens <b>2 Links</b> mit <code>https://…</code>-Adresse.</li><li>Eine Hintergrundfarbe für die Seite: <code>body { background-color: …; }</code> im <code>&lt;style&gt;</code>-Bereich.</li></ul>`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Meine Fan-Seite</title>
  <style>
    /* Hintergrundfarbe für body */
  </style>
</head>
<body>
  <!-- Überschrift und Absatz -->

  <!-- 2 Bilder oder GIFs -->

  <!-- Zitat -->

  <!-- 2 Links -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Meine Fan-Seite</title>
  <style>
    body {
      background-color: lightgreen;
    }
  </style>
</head>
<body>
  <!-- Überschrift und Absatz -->
  <h1>Minecraft</h1>
  <p>Ich bin Fan, weil man in Minecraft einfach alles bauen kann, was man sich vorstellt.</p>

  <!-- 2 Bilder oder GIFs -->
  <img src="bilder/berg.svg" alt="Berglandschaft wie in meiner Minecraft-Welt" width="250">
  <img src="bilder/stern.gif" alt="Ein funkelnder Stern" width="100">

  <!-- Zitat -->
  <blockquote>Erst bauen, dann staunen.</blockquote>

  <!-- 2 Links -->
  <ul>
    <li><a href="https://www.minecraft.net/de-de" target="_blank">Offizielle Seite</a></li>
    <li><a href="https://de.wikipedia.org/wiki/Minecraft" target="_blank">Minecraft bei Wikipedia</a></li>
  </ul>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Basketball</title>
</head>
<body style="background-color: #ffe0b3;">
  <H1>Basketball for life</H1>
  <P>Ich spiele jeden Freitag in der Schul-AG. <Q>Nur wer wirft, kann treffen.</Q></P>
  <A HREF="https://de.wikipedia.org/wiki/Basketball">Basketball bei Wikipedia</A>
  <A HREF="https://www.basketball-bund.de">Deutscher Basketball Bund</A>
  <IMG SRC="bilder/ball.gif" ALT="Ein springender Ball">
  <IMG SRC="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" ALT="Meine Katze schaut beim Training zu">
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Meine Fan-Seite</title>
  <style>
    body {
      background-color: lightgreen;
    }
  </style>
</head>
<body>
  <h1>Minecraft</h1>
  <p>Ich bin Fan, weil man in Minecraft alles bauen kann.</p>
  <img src="bilder/berg.svg">
  <img src="bilder/stern.gif">
  <blockquote>Erst bauen, dann staunen.</blockquote>
  <a href="https://www.minecraft.net/de-de">Offizielle Seite</a>
  <a href="https://de.wikipedia.org/wiki/Minecraft">Wikipedia</a>
</body>
</html>
`
    ],
    hints: [
      'Bilder und GIFs fügst du am schnellsten über den „Bilder“-Knopf ein. Denk bei jedem Bild an <code>alt="…"</code>.',
      'Zitat: <code>&lt;blockquote&gt;Dein Zitat&lt;/blockquote&gt;</code>. Hintergrund: Schreib in den style-Bereich <code>body { background-color: lightgreen; }</code>.'
    ],
    checks: [
      { label: 'Eine &lt;h1&gt; mit deinem Lieblingsthema', test: h => h.text('h1').length >= 2 },
      { label: 'Mindestens ein Absatz &lt;p&gt;', test: h => h.$$('p').some(p => p.textContent.trim().length >= 10) },
      { label: 'Mindestens 2 Bilder oder GIFs', test: h => h.$$('img').filter(i => (i.getAttribute('src') || '').trim()).length >= 2 },
      { label: 'Jedes Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) },
      { label: 'Ein Zitat in &lt;blockquote&gt; oder &lt;q&gt;', test: h => h.$$('blockquote, q').some(x => x.textContent.trim().length > 0) },
      { label: 'Mindestens 2 Links mit <code>https://…</code>-Adresse', test: h => h.$$('a').filter(a => /^https?:\/\/\S+/i.test((a.getAttribute('href') || '').trim())).length >= 2 },
      { label: 'Die Seite hat eine Hintergrundfarbe', test: h => { const c = h.css('body', 'background-color'); return !!c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent'; } }
    ],
    funFact: 'Die ersten Fan-Seiten im Internet entstanden schon Mitte der 1990er – oft mit blinkenden GIFs, Besucherzählern und Hintergrundmusik. Heute wären sie Kult.'
  },

  {
    id: 99,
    world: 10,
    type: 'projekt',
    xp: 45,
    title: 'Projekt: Deine Umfrage',
    intro: `Die Schülervertretung möchte wissen: <b>Was soll es öfter in der Mensa geben?</b> Bau dafür ein Umfrage-Formular. Du brauchst alles aus der Formular-Welt: ein Textfeld mit <code>&lt;label&gt;</code>, eine Auswahlliste, Checkboxen und einen Knopf zum Absenden. Zur Erinnerung: Ein <code>&lt;label for="name"&gt;</code> gehört zu dem Feld mit <code>id="name"</code>.`,
    example: `<label for="name">Dein Name:</label>
<input type="text" id="name" name="name" required>`,
    task: `Bau im <code>&lt;form&gt;</code> deine Umfrage:<ul><li>Ein Textfeld für den Namen mit passendem <code>&lt;label&gt;</code> (<code>for</code> und <code>id</code> gleich) und <code>required</code>.</li><li>Eine Auswahlliste <code>&lt;select&gt;</code> mit mindestens <b>3</b> <code>&lt;option&gt;</code>s (z. B. deine Klasse).</li><li>Mindestens <b>2 Checkboxen</b> (z. B. Pizza, Nudeln, Salat).</li><li>Einen Knopf mit der Aufschrift <b>Absenden</b>.</li></ul>`,
    starter: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mensa-Umfrage</title>
</head>
<body>
  <h1>Mensa-Umfrage</h1>
  <p>Was soll es öfter in der Mensa geben? Mach mit!</p>

  <form>
    <!-- 1. Name (label + input) -->

    <!-- 2. Auswahlliste: Klasse -->

    <!-- 3. Checkboxen: Lieblingsessen -->

    <!-- 4. Knopf: Absenden -->

  </form>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mensa-Umfrage</title>
</head>
<body>
  <h1>Mensa-Umfrage</h1>
  <p>Was soll es öfter in der Mensa geben? Mach mit!</p>

  <form>
    <!-- 1. Name (label + input) -->
    <label for="name">Dein Name:</label>
    <input type="text" id="name" name="name" required>
    <br><br>

    <!-- 2. Auswahlliste: Klasse -->
    <label for="klasse">Deine Klasse:</label>
    <select id="klasse" name="klasse">
      <option>10a</option>
      <option>10b</option>
      <option>10c</option>
    </select>
    <br><br>

    <!-- 3. Checkboxen: Lieblingsessen -->
    <p>Was soll es öfter geben?</p>
    <input type="checkbox" id="pizza" name="essen" value="pizza">
    <label for="pizza">Pizza</label><br>
    <input type="checkbox" id="nudeln" name="essen" value="nudeln">
    <label for="nudeln">Nudeln</label><br>
    <input type="checkbox" id="salat" name="essen" value="salat">
    <label for="salat">Salat</label>
    <br><br>

    <!-- 4. Knopf: Absenden -->
    <button type="submit">Absenden</button>
  </form>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Umfrage Schulhof</title>
</head>
<body>
  <H1>Umfrage: Neuer Schulhof</H1>
  <FORM>
    <INPUT TYPE="checkbox" ID="bank" NAME="wunsch"> <LABEL FOR="bank">Mehr Bänke</LABEL>
    <INPUT TYPE="checkbox" ID="korb" NAME="wunsch"> <LABEL FOR="korb">Basketballkorb</LABEL>
    <SELECT NAME="stufe">
      <OPTION>Klasse 5–6</OPTION>
      <OPTION>Klasse 7–8</OPTION>
      <OPTION>Klasse 9–10</OPTION>
    </SELECT>
    <LABEL FOR="vorname">Vorname:</LABEL>
    <INPUT TYPE="text" ID="vorname" NAME="vorname" REQUIRED>
    <INPUT TYPE="submit" VALUE="Absenden">
  </FORM>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Mensa-Umfrage</title>
</head>
<body>
  <h1>Mensa-Umfrage</h1>
  <form>
    Dein Name: <input type="text" name="name">
    <select name="klasse">
      <option>10a</option>
      <option>10b</option>
      <option>10c</option>
    </select>
    <input type="checkbox" name="essen" value="pizza"> Pizza
    <input type="checkbox" name="essen" value="nudeln"> Nudeln
    <button type="submit">Absenden</button>
  </form>
</body>
</html>
`
    ],
    hints: [
      'Arbeite die Kommentare im Formular nacheinander ab. Eine Checkbox: <code>&lt;input type="checkbox" id="pizza" name="essen"&gt;</code> mit <code>&lt;label for="pizza"&gt;Pizza&lt;/label&gt;</code>.',
      'Name: <code>&lt;label for="name"&gt;Dein Name:&lt;/label&gt; &lt;input type="text" id="name" required&gt;</code>. Knopf: <code>&lt;button type="submit"&gt;Absenden&lt;/button&gt;</code>.'
    ],
    checks: [
      { label: 'Es gibt ein Formular &lt;form&gt;', test: h => !!h.$('form') },
      { label: 'Im Formular gibt es ein Textfeld <code>type="text"</code>', test: h => h.$$('form input').some(i => i.type === 'text') },
      { label: 'Das Textfeld hat ein passendes &lt;label&gt; (<code>for</code> = <code>id</code>)', test: h => { const i = h.$$('form input').find(x => x.type === 'text'); return !!i && !!i.id && h.$$('label').some(l => l.getAttribute('for') === i.id); } },
      { label: 'Das Textfeld ist ein Pflichtfeld (<code>required</code>)', test: h => { const i = h.$$('form input').find(x => x.type === 'text'); return !!i && i.hasAttribute('required'); } },
      { label: 'Eine Auswahlliste &lt;select&gt; mit mindestens 3 Optionen', test: h => h.$$('form select').some(s => s.querySelectorAll('option').length >= 3) },
      { label: 'Mindestens 2 Checkboxen', test: h => h.$$('form input').filter(i => i.type === 'checkbox').length >= 2 },
      { label: 'Ein Knopf „Absenden“ im Formular', test: h => h.$$('form button, form input').some(b => (b.tagName === 'BUTTON' || b.type === 'submit') && ((b.tagName === 'BUTTON' ? b.textContent : b.value) || '').toLowerCase().includes('absenden')) }
    ],
    funFact: 'Online-Umfragen werden oft schneller beantwortet als Papier-Umfragen – und die Ergebnisse muss niemand mehr per Hand auszählen.'
  },

  {
    id: 100,
    world: 10,
    type: 'projekt',
    xp: 50,
    title: 'FINALE: Deine eigene Website',
    intro: `Du hast es geschafft – das ist das <b>letzte Level</b>! Vor 99 Leveln wusstest du vielleicht noch nicht, was ein Tag ist. Jetzt baust du eine komplette Website, ganz allein und von Anfang an. Das Thema wählst du selbst: dein Hobby, dein Haustier, deine Stadt, dein Lieblingsessen – alles ist erlaubt.<br><br>Diesmal gibt es <b>kein fertiges Grundgerüst</b>. Du schreibst alles selbst. Die Checkliste zeigt dir, was noch fehlt. Nimm dir Zeit – und sei stolz auf das, was du gelernt hast!`,
    example: '',
    task: `Bau deine eigene Website über ein Thema deiner Wahl. Sie braucht:<ul><li>ein vollständiges Grundgerüst mit <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html lang="de"&gt;</code>, <code>&lt;meta charset="UTF-8"&gt;</code> und einem <code>&lt;title&gt;</code></li><li>eine <code>&lt;h1&gt;</code> und mindestens eine <code>&lt;h2&gt;</code></li><li>mindestens einen Absatz <code>&lt;p&gt;</code></li><li>eine Liste (<code>&lt;ul&gt;</code> oder <code>&lt;ol&gt;</code>) mit mindestens 3 Punkten</li><li>einen Link</li><li>ein Bild oder GIF mit <code>alt</code>-Text</li><li>eine Tabelle <b>oder</b> ein Formular</li><li>ein bisschen Farbe mit CSS (<code>color</code> oder <code>background-color</code>)</li></ul>`,
    starter: `<!--
  FINALE: Deine eigene Website!
  Thema: frei wählbar.

  Tipp: Fang mit dem Grundgerüst an
  (DOCTYPE, html, head mit meta und title, body).
  Danach füllst du den body Stück für Stück.
-->

`,
    solution: `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Meine Katze Luna</title>
  <style>
    body {
      background-color: lavender;
      font-family: Verdana, sans-serif;
    }
    h1 {
      color: purple;
      text-align: center;
    }
  </style>
</head>
<body>
  <!-- Kopfbereich -->
  <h1>Meine Katze Luna</h1>
  <img src="bilder/katze-winkt.gif" alt="Eine Katze, die freundlich winkt" width="200">
  <p>Luna ist drei Jahre alt, ziemlich frech und schläft am liebsten auf meinen Schulsachen.</p>

  <!-- Liste -->
  <h2>Was Luna liebt</h2>
  <ul>
    <li>Sonnenplätze am Fenster</li>
    <li>Wollknäuel</li>
    <li>Thunfisch aus der Dose</li>
  </ul>

  <!-- Tabelle -->
  <h2>Ein Tag mit Luna</h2>
  <table border="1">
    <tr>
      <th>Uhrzeit</th>
      <th>Was passiert?</th>
    </tr>
    <tr>
      <td>7 Uhr</td>
      <td>Frühstück fordern</td>
    </tr>
    <tr>
      <td>12 Uhr</td>
      <td>Mittagsschlaf</td>
    </tr>
    <tr>
      <td>20 Uhr</td>
      <td>Wilde Jagd durch die Wohnung</td>
    </tr>
  </table>

  <!-- Link -->
  <p>Mehr über Katzen: <a href="https://de.wikipedia.org/wiki/Hauskatze" target="_blank">Hauskatze bei Wikipedia</a></p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>Weltraum</title>
</head>
<body style="background-color: midnightblue; color: white;">
  <h1>Mein Hobby: Weltraum</h1>
  <p>Seit ich klein bin, schaue ich nachts in die Sterne.</p>
  <img src="bilder/rakete-fliegt.gif" alt="Eine fliegende Rakete">
  <h2>Meine Lieblingsplaneten</h2>
  <ol>
    <li>Saturn</li>
    <li>Mars</li>
    <li>Jupiter</li>
  </ol>
  <h2>Weltraum-Newsletter</h2>
  <form>
    <label for="mail">Deine E-Mail:</label>
    <input type="email" id="mail" name="mail">
    <button type="submit">Anmelden</button>
  </form>
  <a href="https://www.esa.int">Zur ESA</a>
</body>
</html>
`,
      `<!DOCTYPE HTML>
<HTML LANG="de">
<HEAD>
  <META CHARSET="UTF-8">
  <TITLE>Pizza-Welt</TITLE>
  <STYLE>
    H1 { COLOR: red; }
  </STYLE>
</HEAD>
<BODY>
  <H1>Die Pizza-Welt</H1>
  <H2>Meine Top 3</H2>
  <UL>
    <LI>Margherita</LI>
    <LI>Salami</LI>
    <LI>Hawaii (ja, wirklich)</LI>
  </UL>
  <P>Pizza geht immer. Punkt.</P>
  <TABLE>
    <TR><TH>Pizza</TH><TH>Preis</TH></TR>
    <TR><TD>Margherita</TD><TD>7 Euro</TD></TR>
  </TABLE>
  <IMG SRC="meine-bilder/meine-pizza.jpg" ALT="Meine selbstgemachte Pizza">
  <A HREF="https://de.wikipedia.org/wiki/Pizza">Pizza bei Wikipedia</A>
</BODY>
</HTML>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine Katze Luna</title>
  <style>
    h1 { color: purple; }
  </style>
</head>
<body>
  <h1>Meine Katze Luna</h1>
  <img src="bilder/katze-winkt.gif" alt="Eine winkende Katze">
  <p>Luna ist drei Jahre alt und ziemlich frech.</p>
  <h2>Was Luna liebt</h2>
  <ul>
    <li>Sonnenplätze</li>
    <li>Wollknäuel</li>
    <li>Thunfisch</li>
  </ul>
  <a href="https://de.wikipedia.org/wiki/Hauskatze">Hauskatze bei Wikipedia</a>
</body>
</html>
`
    ],
    hints: [
      'Beginn mit dem Grundgerüst aus Level 91: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html lang="de"&gt;</code>, <code>&lt;head&gt;</code> mit <code>&lt;meta charset="UTF-8"&gt;</code> und <code>&lt;title&gt;</code>, danach <code>&lt;body&gt;</code>. Dann hakst du die Checkliste Punkt für Punkt ab.',
      'Für die Farbe reicht schon <code>&lt;style&gt; h1 { color: purple; } &lt;/style&gt;</code> im head. Für die Tabelle: <code>&lt;table&gt;</code> mit mindestens 2 <code>&lt;tr&gt;</code>. Schau dir auch deine Projekte aus Level 95 bis 99 noch einmal an.'
    ],
    checks: [
      { label: 'Ganz oben steht <code>&lt;!DOCTYPE html&gt;</code>', test: h => h.raw(/<!doctype html>/i) },
      { label: 'html, head und body sind vorhanden und geschlossen', test: h => h.balanced('html') && h.balanced('head') && h.balanced('body') },
      { label: 'Das &lt;html&gt;-Tag hat ein <code>lang</code>-Attribut', test: h => h.raw(/<html\s[^>]*lang\s*=\s*["']?[a-z]/i) },
      { label: 'Im head steht <code>&lt;meta charset="UTF-8"&gt;</code>', test: h => h.raw(/<meta\s[^>]*charset\s*=\s*["']?utf-8/i) },
      { label: 'Die Seite hat einen &lt;title&gt;', test: h => h.text('title').length > 0 },
      { label: 'Eine Hauptüberschrift &lt;h1&gt;', test: h => h.text('h1').length > 0 },
      { label: 'Mindestens eine Zwischenüberschrift &lt;h2&gt;', test: h => h.$$('h2').some(x => x.textContent.trim().length > 0) },
      { label: 'Mindestens ein Absatz &lt;p&gt;', test: h => h.$$('p').some(p => p.textContent.trim().length > 0) },
      { label: 'Eine Liste (&lt;ul&gt; oder &lt;ol&gt;) mit mindestens 3 Punkten', test: h => h.$$('ul, ol').some(l => l.querySelectorAll('li').length >= 3) },
      { label: 'Ein Link mit <code>href</code>', test: h => h.$$('a').some(a => (a.getAttribute('href') || '').trim().length > 0) },
      { label: 'Ein Bild oder GIF, jedes Bild mit <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('src') || '').trim() && (i.getAttribute('alt') || '').trim()) },
      { label: 'Eine Tabelle (mind. 2 Zeilen) oder ein Formular mit Eingabefeld und Knopf', test: h => h.$$('table tr').length >= 2 || h.$$('form').some(f => f.querySelector('input, select, textarea') && f.querySelector('button, input[type=submit]')) },
      { label: 'Ein bisschen Farbe: CSS mit <code>color</code> oder <code>background-color</code>', test: h => /<style[^>]*>[\s\S]*color\s*:[\s\S]*<\/style>/i.test(h.clean) || /style\s*=\s*["'][^"']*color\s*:/i.test(h.clean) }
    ],
    funFact: 'Die allererste Website der Welt ging 1991 online – gebaut von Tim Berners-Lee mit genau den Tags, die du jetzt kennst. Herzlichen Glückwunsch: Du kannst jetzt HTML!'
  }

]);
