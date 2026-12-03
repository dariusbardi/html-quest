window.LEVELS = (window.LEVELS || []).concat([

  /* ===================== WELT 1: ERSTE SCHRITTE ===================== */

  {
    id: 1,
    world: 1,
    type: 'lernen',
    xp: 10,
    title: 'Hallo, HTML!',
    intro: `Willkommen bei HTML-Quest! <b>HTML</b> ist die Sprache, aus der jede Webseite gebaut ist. Links schreibst du Code, rechts siehst du sofort, was der Browser daraus macht. Du kannst hier nichts kaputt machen.<br><br>HTML arbeitet mit <b>Tags</b>. Ein Tag ist ein Wort in spitzen Klammern. Es sagt dem Browser, <i>was</i> etwas ist. <code>&lt;h1&gt;</code> heißt zum Beispiel: „Das ist eine große Überschrift“.<ul><li><b>Start-Tag:</b> <code>&lt;h1&gt;</code></li><li><b>End-Tag:</b> <code>&lt;/h1&gt;</code> – mit Schrägstrich</li></ul>Start-Tag, Text und End-Tag zusammen nennt man ein <b>Element</b>.`,
    example: `<h1>Hallo Welt!</h1>`,
    task: `Schreib eine Überschrift <code>&lt;h1&gt;</code> mit dem Text <b>Ich lerne HTML</b>.<br>Schau dir dazu das Beispiel an – nachmachen ist ausdrücklich erlaubt!`,
    starter: `<!-- Hallo! Schreib deinen Code unter diese Zeile. -->
`,
    solution: `<h1>Ich lerne HTML</h1>`,
    hints: [
      `Fang mit dem Start-Tag <code>&lt;h1&gt;</code> an, dann kommt dein Text, dann das End-Tag <code>&lt;/h1&gt;</code>.`,
      `Fast die Lösung: <code>&lt;h1&gt;Ich lerne HTML&lt;/h1&gt;</code> – achte auf den Schrägstrich im End-Tag.`
    ],
    alternatives: [
      `<H1>Ich lerne HTML</H1>`,
      `<!-- Hallo! Schreib deinen Code unter diese Zeile. -->

<h1>
  Ich lerne HTML!
</h1>`
    ],
    wrong: [
      `<h1>Ich lerne HTML<h1>`
    ],
    checks: [
      { label: `Es gibt eine Überschrift &lt;h1&gt;`, test: h => !!h.$('h1') },
      { label: `Die Überschrift wird mit &lt;/h1&gt; geschlossen`, test: h => h.balanced('h1') },
      { label: `Der Text lautet „Ich lerne HTML“`, test: h => h.text('h1').toLowerCase().replace(/[^a-zäöüß ]/g, '').replace(/\s+/g, ' ').trim() === 'ich lerne html' }
    ],
    funFact: 'HTML wurde 1991 von Tim Berners-Lee erfunden. Die allererste Webseite der Welt ist heute noch online – und sie besteht fast nur aus Text und Links.'
  },

  {
    id: 2,
    world: 1,
    type: 'lernen',
    xp: 10,
    title: 'Dein erster Absatz',
    intro: `Der meiste Text auf einer Webseite ist ganz normaler Fließtext. Dafür gibt es das Element <code>&lt;p&gt;</code>. Das <b>p</b> steht für <i>paragraph</i>, also <b>Absatz</b>. Es funktioniert genau wie <code>&lt;h1&gt;</code>: Start-Tag, Text, End-Tag.`,
    example: `<h1>Mein Wochenende</h1>
<p>Am Samstag war ich im Freibad.</p>`,
    task: `Unter der Überschrift fehlt noch Text. Schreib einen Absatz <code>&lt;p&gt;</code> mit dem Satz <b>Am liebsten esse ich Pizza.</b>`,
    starter: `<h1>Mein Lieblingsessen</h1>
<!-- Dein Absatz kommt hier drunter -->
`,
    solution: `<h1>Mein Lieblingsessen</h1>
<p>Am liebsten esse ich Pizza.</p>`,
    hints: [
      `Ein Absatz beginnt mit <code>&lt;p&gt;</code> und endet mit <code>&lt;/p&gt;</code>.`,
      `So sieht es aus: <code>&lt;p&gt;Am liebsten esse ich Pizza.&lt;/p&gt;</code>`
    ],
    alternatives: [
      `<h1>Mein Lieblingsessen</h1>
<P>Am liebsten esse ich Pizza</P>`,
      `<h1>Mein Lieblingsessen</h1>

<p>
  Am liebsten esse ich
  Pizza.
</p>`
    ],
    wrong: [
      `<h1>Mein Lieblingsessen</h1>
Am liebsten esse ich Pizza.`
    ],
    checks: [
      { label: `Die Überschrift &lt;h1&gt; ist noch da`, test: h => !!h.$('h1') },
      { label: `Es gibt einen Absatz &lt;p&gt;`, test: h => !!h.$('p') },
      { label: `Der Absatz wird mit &lt;/p&gt; geschlossen`, test: h => h.balanced('p') },
      { label: `Im Absatz steht „Am liebsten esse ich Pizza.“`, test: h => h.text('p').toLowerCase().includes('am liebsten esse ich pizza') }
    ],
    funFact: 'Pizza Margherita soll 1889 nach der italienischen Königin Margherita benannt worden sein – rot, weiß, grün wie die Flagge Italiens.'
  },

  {
    id: 3,
    world: 1,
    type: 'lernen',
    xp: 15,
    title: 'Mehrere Absätze',
    intro: `Wichtig: Der Browser <b>ignoriert Zeilenumbrüche</b> in deinem Code! Egal wie oft du Enter drückst – für ihn ist das nur ein Leerzeichen. Für mehrere Absätze braucht <b>jeder Absatz sein eigenes</b> <code>&lt;p&gt;</code>-Element (Start-Tag und End-Tag). Der Browser setzt dann automatisch etwas Abstand dazwischen.`,
    example: `<p>Erster Absatz.</p>
<p>Zweiter Absatz.</p>`,
    task: `Im Code stehen drei Sätze untereinander – in der Vorschau kleben sie aber in einer Zeile. Mach daraus <b>drei Absätze</b>, jeder Satz in sein eigenes <code>&lt;p&gt;</code>.`,
    starter: `<h1>Mein Haustier</h1>
<p>
  Ich habe einen Hund.
  Er heißt Bello.
  Bello liebt Würstchen.
</p>
`,
    solution: `<h1>Mein Haustier</h1>
<p>Ich habe einen Hund.</p>
<p>Er heißt Bello.</p>
<p>Bello liebt Würstchen.</p>`,
    hints: [
      `Jeder Satz bekommt vorne ein <code>&lt;p&gt;</code> und hinten ein <code>&lt;/p&gt;</code>.`,
      `Die erste Zeile sieht so aus: <code>&lt;p&gt;Ich habe einen Hund.&lt;/p&gt;</code> – die anderen beiden genauso.`
    ],
    alternatives: [
      `<h1>Mein Haustier</h1>

<P>Ich habe einen Hund.</P>

<P>Er heisst Bello.</P>

<P>Bello liebt Würstchen.</P>`,
      `<h1>Mein Haustier</h1>
<p>
  Ich habe einen Hund.
</p>
<p>
  Er heißt Bello.
</p>
<p>
  Bello liebt Würstchen.
</p>`
    ],
    wrong: [
      `<h1>Mein Haustier</h1>
<p>Ich habe einen Hund.</p>
<p>Er heißt Bello.
Bello liebt Würstchen.</p>`
    ],
    checks: [
      { label: `Es gibt drei Absätze &lt;p&gt;`, test: h => h.$$('p').length >= 3 },
      { label: `Alle Absätze werden mit &lt;/p&gt; geschlossen`, test: h => h.opens('p') >= 3 && h.balanced('p') },
      { label: `„Ich habe einen Hund.“ steht in einem eigenen Absatz`, test: h => h.$$('p').some(p => { const t = p.textContent.toLowerCase(); return t.includes('ich habe einen hund') && !t.includes('bello'); }) },
      { label: `„Er heißt Bello.“ steht in einem eigenen Absatz`, test: h => h.$$('p').some(p => { const t = p.textContent.toLowerCase(); return /er hei(ß|ss)t bello/.test(t) && !t.includes('hund') && !t.includes('würstchen'); }) },
      { label: `„Bello liebt Würstchen.“ steht in einem eigenen Absatz`, test: h => h.$$('p').some(p => { const t = p.textContent.toLowerCase(); return /bello liebt w(ü|ue)rstchen/.test(t) && !/hei(ß|ss)t/.test(t); }) }
    ]
  },

  {
    id: 4,
    world: 1,
    type: 'lernen',
    xp: 15,
    title: 'Überschriften von h1 bis h6',
    intro: `Es gibt nicht nur <code>&lt;h1&gt;</code>, sondern sechs Überschriften-Stufen: <code>&lt;h1&gt;</code> bis <code>&lt;h6&gt;</code>. Stell dir ein Buch vor: <code>&lt;h1&gt;</code> ist der Buchtitel, <code>&lt;h2&gt;</code> sind die Kapitel, <code>&lt;h3&gt;</code> die Unterkapitel usw. Je größer die Zahl, desto weniger wichtig ist die Überschrift. Faustregel: <b>Nur eine</b> <code>&lt;h1&gt;</code> pro Seite und keine Stufen überspringen.`,
    example: `<h1>Buchtitel</h1>
<h2>Kapitel 1</h2>
<h3>Unterkapitel 1.1</h3>
<h2>Kapitel 2</h2>`,
    task: `Bau das Inhaltsverzeichnis für einen Klassenfahrt-Bericht. Unter die vorhandene <code>&lt;h1&gt;</code> sollen in dieser Reihenfolge:<ul><li><code>&lt;h2&gt;</code> mit <b>Tag 1</b></li><li><code>&lt;h3&gt;</code> mit <b>Fernsehturm</b></li><li><code>&lt;h2&gt;</code> mit <b>Tag 2</b></li></ul>`,
    starter: `<h1>Klassenfahrt nach Berlin</h1>
<!-- Deine Überschriften kommen hier drunter -->
`,
    solution: `<h1>Klassenfahrt nach Berlin</h1>
<h2>Tag 1</h2>
<h3>Fernsehturm</h3>
<h2>Tag 2</h2>`,
    hints: [
      `Eine Zwischenüberschrift zweiter Stufe schreibst du so: <code>&lt;h2&gt;Tag 1&lt;/h2&gt;</code>.`,
      `Die Reihenfolge im Code: erst <code>&lt;h2&gt;Tag 1&lt;/h2&gt;</code>, dann <code>&lt;h3&gt;Fernsehturm&lt;/h3&gt;</code>, dann <code>&lt;h2&gt;Tag 2&lt;/h2&gt;</code>.`
    ],
    alternatives: [
      `<h1>Klassenfahrt nach Berlin</h1>
<H2>Tag 1</H2>
<H3>Fernsehturm</H3>
<H2>Tag 2</H2>`,
      `<h1>Klassenfahrt nach Berlin</h1>

<h2>Tag 1:</h2>

<h3>Der Fernsehturm</h3>

<h2>Tag 2:</h2>`
    ],
    wrong: [
      `<h1>Klassenfahrt nach Berlin</h1>
<h2>Tag 1</h2>
<h2>Tag 2</h2>
<h3>Fernsehturm</h3>`
    ],
    checks: [
      { label: `Es gibt genau eine &lt;h1&gt;`, test: h => h.$$('h1').length === 1 },
      { label: `Es gibt zwei &lt;h2&gt;: „Tag 1“ und „Tag 2“`, test: h => { const t = h.$$('h2').map(e => e.textContent.toLowerCase().replace(/\s+/g, ' ').trim()); return t.some(x => x.includes('tag 1')) && t.some(x => x.includes('tag 2')); } },
      { label: `Es gibt eine &lt;h3&gt; „Fernsehturm“`, test: h => h.text('h3').toLowerCase().includes('fernsehturm') },
      { label: `Reihenfolge stimmt: h1, h2, h3, h2`, test: h => h.$$('h1, h2, h3, h4, h5, h6').map(e => e.tagName).join(',') === 'H1,H2,H3,H2' },
      { label: `Alle Überschriften werden richtig geschlossen`, test: h => h.balanced('h2') && h.balanced('h3') }
    ],
    funFact: 'Suchmaschinen und Screenreader (Vorleseprogramme für blinde Menschen) nutzen die Überschriften wie ein Inhaltsverzeichnis, um sich auf der Seite zurechtzufinden.'
  },

  {
    id: 5,
    world: 1,
    type: 'lernen',
    xp: 20,
    title: 'Das Grundgerüst',
    intro: `Bisher hat der Browser fehlende Teile still ergänzt. Eine <b>richtige</b> HTML-Seite hat aber immer ein <b>Grundgerüst</b> – wie das Skelett eines Hauses:<ul><li><code>&lt;!DOCTYPE html&gt;</code> ganz oben sagt: „Achtung, modernes HTML!“ (kein End-Tag)</li><li><code>&lt;html&gt;</code> umschließt die ganze Seite</li><li><code>&lt;head&gt;</code> enthält Infos <i>über</i> die Seite, die man auf der Seite selbst nicht sieht</li><li><code>&lt;body&gt;</code> enthält alles, was man <b>sieht</b></li></ul>`,
    example: `<!DOCTYPE html>
<html>
  <head>
  </head>
  <body>
    <h1>Sichtbarer Inhalt</h1>
  </body>
</html>`,
    task: `Die Überschrift und der Absatz stehen noch „nackt“ da. Bau das komplette Grundgerüst drumherum: <code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code> und <code>&lt;body&gt;</code>. Überschrift und Absatz gehören in den <code>&lt;body&gt;</code>.`,
    starter: `<!-- Bau das Grundgerüst um diese zwei Zeilen herum -->
<h1>Mein erstes richtiges Dokument</h1>
<p>Jetzt mit Grundgerüst!</p>
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
  </head>
  <body>
    <h1>Mein erstes richtiges Dokument</h1>
    <p>Jetzt mit Grundgerüst!</p>
  </body>
</html>`,
    hints: [
      `Ganz oben steht <code>&lt;!DOCTYPE html&gt;</code>, dann öffnest du <code>&lt;html&gt;</code>. Darin kommen erst <code>&lt;head&gt;&lt;/head&gt;</code> und dann <code>&lt;body&gt;</code> … <code>&lt;/body&gt;</code>.`,
      `Schau dir das Beispiel an und ersetze die Zeile „Sichtbarer Inhalt“ durch deine Überschrift und deinen Absatz. Ganz unten nicht <code>&lt;/html&gt;</code> vergessen!`
    ],
    alternatives: [
      `<!doctype html>
<HTML>
<HEAD>
  <title>Test</title>
</HEAD>
<BODY>
  <H1>Mein erstes richtiges Dokument</H1>
  <P>Jetzt mit Grundgerüst!</P>
</BODY>
</HTML>`,
      `<!-- Bau das Grundgerüst um diese zwei Zeilen herum -->
<!DOCTYPE html>
<html>

<head></head>

<body>
<h1>Mein erstes richtiges Dokument</h1>
<p>Jetzt mit Grundgerüst!</p>
</body>

</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
    <h1>Mein erstes richtiges Dokument</h1>
  </head>
  <body>
    <p>Jetzt mit Grundgerüst!</p>
  </body>
</html>`
    ],
    checks: [
      { label: `Ganz oben steht &lt;!DOCTYPE html&gt;`, test: h => /^\s*<!doctype html>/i.test(h.clean) },
      { label: `&lt;html&gt; wird geöffnet und geschlossen`, test: h => h.balanced('html') },
      { label: `&lt;head&gt; wird geöffnet und geschlossen`, test: h => h.balanced('head') },
      { label: `&lt;body&gt; wird geöffnet und geschlossen`, test: h => h.balanced('body') },
      { label: `&lt;head&gt; steht vor &lt;body&gt;`, test: h => h.lc.indexOf('<head') > -1 && h.lc.indexOf('</head') < h.lc.indexOf('<body') },
      { label: `Überschrift und Absatz stehen im &lt;body&gt;`, test: h => { const b = h.lc.indexOf('<body'), e = h.lc.indexOf('</body'); return b > -1 && h.lc.indexOf('<h1') > b && h.lc.indexOf('</p>') < e && h.lc.indexOf('<p') > b; } }
    ],
    funFact: 'DOCTYPE steht für „Document Type“. Früher war diese Zeile ein langes Monster mit Internetadresse – seit HTML5 reicht die kurze Version mit nur zwei Wörtern.'
  },

  {
    id: 6,
    world: 1,
    type: 'lernen',
    xp: 15,
    title: 'Ein Titel für den Tab',
    intro: `Was in den <code>&lt;head&gt;</code> gehört? Zum Beispiel der <code>&lt;title&gt;</code>! Den siehst du nicht auf der Seite selbst, sondern oben im <b>Browser-Tab</b>. Auch Suchmaschinen und Lesezeichen benutzen ihn. Jede Seite braucht also einen guten Titel.`,
    example: `<head>
  <title>Mein Blog</title>
</head>`,
    task: `Gib der Seite im <code>&lt;head&gt;</code> den Titel <b>Meine Gaming-Seite</b>.`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <!-- Hier fehlt noch der Titel -->
  </head>
  <body>
    <h1>Willkommen auf meiner Gaming-Seite</h1>
    <p>Hier geht es um meine Lieblingsspiele.</p>
  </body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Gaming-Seite</title>
  </head>
  <body>
    <h1>Willkommen auf meiner Gaming-Seite</h1>
    <p>Hier geht es um meine Lieblingsspiele.</p>
  </body>
</html>`,
    hints: [
      `Der Titel kommt zwischen <code>&lt;head&gt;</code> und <code>&lt;/head&gt;</code>, nicht in den <code>&lt;body&gt;</code>.`,
      `Ersetze den Kommentar durch <code>&lt;title&gt;Meine Gaming-Seite&lt;/title&gt;</code>.`
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
  <head>
    <TITLE>Meine Gaming Seite</TITLE>
  </head>
  <body>
    <h1>Willkommen auf meiner Gaming-Seite</h1>
    <p>Hier geht es um meine Lieblingsspiele.</p>
  </body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
  </head>
  <body>
    <title>Meine Gaming-Seite</title>
    <h1>Willkommen auf meiner Gaming-Seite</h1>
    <p>Hier geht es um meine Lieblingsspiele.</p>
  </body>
</html>`
    ],
    checks: [
      { label: `Es gibt einen &lt;title&gt;, der auch geschlossen wird`, test: h => h.balanced('title') },
      { label: `Der &lt;title&gt; steht im &lt;head&gt;`, test: h => !!h.$('head title') && h.lc.indexOf('<title') < h.lc.indexOf('</head') },
      { label: `Der Titel lautet „Meine Gaming-Seite“`, test: h => h.doc.title.toLowerCase().replace(/[^a-zäöüß]/g, '') === 'meinegamingseite' },
      { label: `Das Grundgerüst ist noch vollständig`, test: h => /^\s*<!doctype html>/i.test(h.clean) && h.balanced('html') && h.balanced('head') && h.balanced('body') }
    ],
    funFact: 'Wenn du viele Tabs offen hast, ist der Titel oft das Einzige, woran du eine Seite erkennst – deshalb gehört das Wichtigste an den Anfang.'
  },

  {
    id: 7,
    world: 1,
    type: 'lernen',
    xp: 15,
    title: 'Geheime Notizen: Kommentare',
    intro: `Manchmal willst du dir im Code eine Notiz machen, die <b>niemand auf der Seite sehen</b> soll. Dafür gibt es Kommentare: Alles zwischen <code>&lt;!--</code> und <code>--&gt;</code> ignoriert der Browser komplett. Praktisch auch, um Code kurz „auszuschalten“, ohne ihn zu löschen – das nennt man <b>auskommentieren</b>. Du kennst Kommentare übrigens schon aus den Startercodes!`,
    example: `<!-- Das hier sieht nur, wer den Code liest -->
<p>Das hier sieht jeder.</p>`,
    task: `<ul><li>Schreib irgendwo einen Kommentar mit dem Text <b>Meine Top-Spiele</b>.</li><li>Der Spoiler-Absatz ist peinlich. Kommentiere ihn aus, sodass er in der Vorschau verschwindet, aber im Code stehen bleibt.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Lieblingsspiele</title>
  </head>
  <body>
    <h1>Meine Lieblingsspiele</h1>
    <p>Platz 1: Minecraft</p>
    <p>Spoiler: Ich bin noch nie über Level 3 hinausgekommen.</p>
  </body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Lieblingsspiele</title>
  </head>
  <body>
    <!-- Meine Top-Spiele -->
    <h1>Meine Lieblingsspiele</h1>
    <p>Platz 1: Minecraft</p>
    <!-- <p>Spoiler: Ich bin noch nie über Level 3 hinausgekommen.</p> -->
  </body>
</html>`,
    hints: [
      `Ein Kommentar sieht so aus: <code>&lt;!-- Meine Top-Spiele --&gt;</code>. Zum Auskommentieren setzt du <code>&lt;!--</code> vor den Absatz und <code>--&gt;</code> dahinter.`,
      `Die Spoiler-Zeile wird zu: <code>&lt;!-- &lt;p&gt;Spoiler: …&lt;/p&gt; --&gt;</code>`
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
  <head>
    <!-- Meine Top Spiele -->
    <title>Meine Lieblingsspiele</title>
  </head>
  <body>
    <h1>Meine Lieblingsspiele</h1>
    <p>Platz 1: Minecraft</p>
    <!--
    <p>Spoiler: Ich bin noch nie über Level 3 hinausgekommen.</p>
    -->
  </body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Lieblingsspiele</title>
  </head>
  <body>
    <!-- Meine Top-Spiele -->
    <h1>Meine Lieblingsspiele</h1>
    <p>Platz 1: Minecraft</p>
  </body>
</html>`
    ],
    checks: [
      { label: `Es gibt einen Kommentar mit „Meine Top-Spiele“`, test: h => /<!--(?:(?!-->)[\s\S])*meine\s+top[\s-]*spiele(?:(?!-->)[\s\S])*-->/i.test(h.code) },
      { label: `Der Spoiler ist in der Vorschau nicht mehr zu sehen`, test: h => !h.doc.body.textContent.toLowerCase().includes('spoiler') },
      { label: `Der Spoiler steht aber noch im Code (als Kommentar)`, test: h => h.code.toLowerCase().includes('spoiler') },
      { label: `„Platz 1: Minecraft“ ist weiterhin sichtbar`, test: h => h.doc.body.textContent.toLowerCase().includes('minecraft') }
    ],
    funFact: 'Kommentare sind zwar unsichtbar, aber nicht geheim: Jeder kann mit Rechtsklick → „Seitenquelltext anzeigen“ den Code samt Kommentaren lesen. Also keine Passwörter reinschreiben!'
  },

  {
    id: 8,
    world: 1,
    type: 'fehler',
    xp: 20,
    title: 'Fehlerjagd: Vergessene End-Tags',
    intro: `Zeit für deine erste Fehlersuche! Der häufigste Anfängerfehler: ein <b>vergessenes End-Tag</b> oder ein End-Tag ohne Schrägstrich. Der Browser versucht dann zu raten, wo etwas aufhört – und rät oft falsch. Schau dir die Vorschau an: Da stimmt doch was nicht …`,
    example: '',
    task: `Im Code der Vereinsseite haben sich <b>3 Fehler</b> versteckt. Finde und behebe sie, sodass jedes Start-Tag sein passendes End-Tag hat.`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <title>Mein Sportverein</title>
  </head>
  <body>
    <h1>FC Pausenhof
    <p>Wir trainieren jeden Dienstag.</p>
    <p>Neue Spieler sind immer willkommen!
    <h2>Unsere Erfolge<h2>
    <p>Platz 1 beim Schulturnier.</p>
  </body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Mein Sportverein</title>
  </head>
  <body>
    <h1>FC Pausenhof</h1>
    <p>Wir trainieren jeden Dienstag.</p>
    <p>Neue Spieler sind immer willkommen!</p>
    <h2>Unsere Erfolge</h2>
    <p>Platz 1 beim Schulturnier.</p>
  </body>
</html>`,
    hints: [
      `Geh Zeile für Zeile durch: Hat jede Zeile mit Start-Tag auch ein End-Tag mit <code>/</code>? Zwei Fehler sind fehlende End-Tags, einer ist ein vergessener Schrägstrich.`,
      `Schau dir die Zeilen mit <b>FC Pausenhof</b>, <b>willkommen!</b> und <b>Unsere Erfolge</b> genau an.`
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
  <head>
    <title>Mein Sportverein</title>
  </head>
  <body>
    <H1>FC Pausenhof</H1>
    <p>Wir trainieren jeden Dienstag.</p>
    <p>Neue Spieler sind immer willkommen!</P>
    <H2>Unsere Erfolge</H2>
    <p>Platz 1 beim Schulturnier.</p>
  </body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
    <title>Mein Sportverein</title>
  </head>
  <body>
    <h1>FC Pausenhof</h1>
    <p>Wir trainieren jeden Dienstag.</p>
    <p>Neue Spieler sind immer willkommen!</p>
    <h2>Unsere Erfolge<h2>
    <p>Platz 1 beim Schulturnier.</p>
  </body>
</html>`
    ],
    checks: [
      { label: `&lt;h1&gt; wird mit &lt;/h1&gt; geschlossen`, test: h => h.balanced('h1') },
      { label: `Die Hauptüberschrift enthält nur „FC Pausenhof“`, test: h => h.text('h1').toLowerCase() === 'fc pausenhof' },
      { label: `Alle drei &lt;p&gt; werden geschlossen`, test: h => h.opens('p') >= 3 && h.balanced('p') },
      { label: `&lt;h2&gt; wird richtig mit &lt;/h2&gt; geschlossen`, test: h => h.balanced('h2') }
    ],
    funFact: 'Der Begriff „Bug“ für Programmfehler wurde berühmt, als 1947 eine echte Motte einen Computer lahmlegte. Sie wurde ins Logbuch geklebt – mit dem Vermerk „first actual case of bug being found“.'
  },

  {
    id: 9,
    world: 1,
    type: 'verbessern',
    xp: 20,
    title: 'Ordnung bei den Überschriften',
    intro: `Diese Seite <i>funktioniert</i> zwar, aber die Überschriften sind wild durcheinander. Viele nehmen <code>&lt;h4&gt;</code> oder <code>&lt;h6&gt;</code>, weil ihnen die Schriftgröße gefällt. Aber die Zahl sagt, wie <b>wichtig</b> eine Überschrift ist, nicht wie groß sie aussehen soll. Das Aussehen änderst du später mit CSS.`,
    example: '',
    task: `Bring Ordnung rein:<ul><li><b>Meine Lieblingsmusik</b> ist die Hauptüberschrift → <code>&lt;h1&gt;</code></li><li><b>Rap</b> und <b>Pop</b> sind gleichwertige Unterpunkte → beide <code>&lt;h2&gt;</code></li></ul>Denk daran, Start- <i>und</i> End-Tag zu ändern.`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Musik</title>
  </head>
  <body>
    <h4>Meine Lieblingsmusik</h4>
    <h1>Rap</h1>
    <p>Läuft bei mir rauf und runter.</p>
    <h6>Pop</h6>
    <p>Perfekt zum Mitsingen unter der Dusche.</p>
  </body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Musik</title>
  </head>
  <body>
    <h1>Meine Lieblingsmusik</h1>
    <h2>Rap</h2>
    <p>Läuft bei mir rauf und runter.</p>
    <h2>Pop</h2>
    <p>Perfekt zum Mitsingen unter der Dusche.</p>
  </body>
</html>`,
    hints: [
      `Ändere z. B. <code>&lt;h4&gt;Meine Lieblingsmusik&lt;/h4&gt;</code> in <code>&lt;h1&gt;Meine Lieblingsmusik&lt;/h1&gt;</code>.`,
      `Am Ende gibt es eine <code>&lt;h1&gt;</code> (Lieblingsmusik) und zwei <code>&lt;h2&gt;</code> (Rap und Pop) – keine <code>&lt;h4&gt;</code> oder <code>&lt;h6&gt;</code> mehr.`
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Musik</title>
  </head>
  <body>
    <H1>Meine Lieblingsmusik</H1>

    <H2>Rap</H2>
    <p>Läuft bei mir rauf und runter.</p>

    <H2>Pop</H2>
    <p>Perfekt zum Mitsingen unter der Dusche.</p>
  </body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
    <title>Meine Musik</title>
  </head>
  <body>
    <h1>Meine Lieblingsmusik</h4>
    <h2>Rap</h1>
    <p>Läuft bei mir rauf und runter.</p>
    <h2>Pop</h6>
    <p>Perfekt zum Mitsingen unter der Dusche.</p>
  </body>
</html>`
    ],
    checks: [
      { label: `„Meine Lieblingsmusik“ ist die &lt;h1&gt;`, test: h => h.text('h1').toLowerCase() === 'meine lieblingsmusik' },
      { label: `Es gibt nur eine einzige &lt;h1&gt;`, test: h => h.$$('h1').length === 1 },
      { label: `„Rap“ und „Pop“ sind &lt;h2&gt;-Überschriften`, test: h => { const t = h.$$('h2').map(e => e.textContent.trim().toLowerCase()); return t.includes('rap') && t.includes('pop'); } },
      { label: `Keine &lt;h3&gt; bis &lt;h6&gt; mehr (keine Stufen übersprungen)`, test: h => !h.$('h3, h4, h5, h6') },
      { label: `Alle Überschriften sind richtig geschlossen`, test: h => h.balanced('h1') && h.balanced('h2') }
    ]
  },

  {
    id: 10,
    world: 1,
    type: 'projekt',
    xp: 50,
    title: 'Boss: Deine „Über mich“-Seite',
    intro: `<b>Boss-Level!</b> Jetzt baust du deine erste komplette Webseite ganz allein – mit allem, was du in Welt 1 gelernt hast: Grundgerüst, Titel, Überschriften, Absätze und Kommentare. Du darfst gern echte Infos über dich schreiben (oder dir eine Fantasie-Person ausdenken).`,
    example: '',
    task: `Baue eine „Über mich“-Seite mit:<ul><li>vollständigem Grundgerüst (<code>&lt;!DOCTYPE html&gt;</code>, <code>&lt;html&gt;</code>, <code>&lt;head&gt;</code>, <code>&lt;body&gt;</code>)</li><li>dem Titel <b>Über mich</b> im <code>&lt;head&gt;</code></li><li>einer <code>&lt;h1&gt;</code>, die mit <b>Hallo, ich bin …</b> beginnt (dein Name)</li><li>zwei <code>&lt;h2&gt;</code>: <b>Hobbys</b> und <b>Lieblingsessen</b></li><li>mindestens zwei Absätzen <code>&lt;p&gt;</code></li><li>einem eigenen Kommentar im <code>&lt;body&gt;</code></li></ul>`,
    starter: `<!-- BOSS-LEVEL: Baue hier deine komplette "Über mich"-Seite. -->
<!-- Checkliste: DOCTYPE, html, head mit title, body, h1, zwei h2, Absätze, ein Kommentar -->
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Über mich</title>
  </head>
  <body>
    <!-- Meine persönliche Seite -->
    <h1>Hallo, ich bin Mia</h1>
    <h2>Hobbys</h2>
    <p>Ich spiele Volleyball und zocke gern Mario Kart.</p>
    <h2>Lieblingsessen</h2>
    <p>Lasagne – am besten die von meiner Oma.</p>
  </body>
</html>`,
    hints: [
      `Starte mit dem Grundgerüst aus Level 5 und setze <code>&lt;title&gt;Über mich&lt;/title&gt;</code> in den <code>&lt;head&gt;</code>. Alles andere kommt in den <code>&lt;body&gt;</code>.`,
      `Im <code>&lt;body&gt;</code> z. B.: <code>&lt;!-- Meine Seite --&gt;</code>, <code>&lt;h1&gt;Hallo, ich bin Mia&lt;/h1&gt;</code>, <code>&lt;h2&gt;Hobbys&lt;/h2&gt;</code>, <code>&lt;p&gt;…&lt;/p&gt;</code>, <code>&lt;h2&gt;Lieblingsessen&lt;/h2&gt;</code>, <code>&lt;p&gt;…&lt;/p&gt;</code>.`
    ],
    alternatives: [
      `<!doctype html>
<html>
<head>
<title>Über mich</title>
</head>
<body>
<h1>Hallo ich bin Jonas</h1>
<!-- Das bin ich -->
<h2>Meine Hobbies</h2>
<p>Fußball und Zeichnen.</p>
<h2>Lieblingsessen</h2>
<p>Döner mit allem.</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
    <!-- Meine Seite -->
    <title>Über mich</title>
  </head>
  <body>
    <h1>Hallo, ich bin Mia</h1>
    <h2>Hobbys</h2>
    <p>Volleyball.</p>
    <h2>Lieblingsessen</h2>
    <p>Lasagne.</p>
  </body>
</html>`
    ],
    checks: [
      { label: `Grundgerüst komplett: DOCTYPE, &lt;html&gt;, &lt;head&gt;, &lt;body&gt;`, test: h => /^\s*<!doctype html>/i.test(h.clean) && h.balanced('html') && h.balanced('head') && h.balanced('body') },
      { label: `Der Titel lautet „Über mich“`, test: h => h.doc.title.toLowerCase().replace(/\s+/g, ' ').trim().includes('über mich') },
      { label: `Genau eine &lt;h1&gt;, die mit „Hallo, ich bin“ beginnt`, test: h => h.$$('h1').length === 1 && /^hallo,?\s+ich bin\s+\S/.test(h.text('h1').toLowerCase()) },
      { label: `&lt;h2&gt; „Hobbys“ ist vorhanden`, test: h => h.$$('h2').some(e => /hobb(y|ie)s/.test(e.textContent.toLowerCase())) },
      { label: `&lt;h2&gt; „Lieblingsessen“ ist vorhanden`, test: h => h.$$('h2').some(e => e.textContent.toLowerCase().includes('lieblingsessen')) },
      { label: `Mindestens zwei Absätze &lt;p&gt;, alle geschlossen`, test: h => h.$$('p').length >= 2 && h.balanced('p') },
      { label: `Ein eigener Kommentar steht im &lt;body&gt;`, test: h => { const m = h.code.match(/<body[^>]*>([\s\S]*)<\/body>/i); return !!m && /<!--[\s\S]*?-->/.test(m[1]); } }
    ],
    funFact: 'Glückwunsch – du hast gerade eine echte Webseite gebaut! Mit genau diesen Bausteinen sahen die meisten Seiten in den 90ern aus.'
  },

  /* ===================== WELT 2: TEXT GESTALTEN ===================== */

  {
    id: 11,
    world: 2,
    type: 'lernen',
    xp: 10,
    title: 'Wichtig! Text mit strong',
    intro: `Willkommen in <b>Welt 2: Text gestalten</b>! Hier lernst du, wie du einzelne Wörter hervorhebst, Zitate einbaust und mehr. Los geht’s mit <code>&lt;strong&gt;</code>: Damit markierst du Text als <b>besonders wichtig</b>. Der Browser zeigt ihn fett an. <code>&lt;strong&gt;</code> steht <i>innerhalb</i> eines Absatzes, genau um die wichtigen Wörter herum. Ein Element darf also in einem anderen Element stecken.`,
    example: `<p>Bitte <strong>nicht</strong> füttern!</p>`,
    task: `Mach im Absatz den Teil <b>Morgen ist Mathetest</b> mit <code>&lt;strong&gt;</code> wichtig.`,
    starter: `<h1>Wichtige Info</h1>
<p>Nicht vergessen: Morgen ist Mathetest!</p>
`,
    solution: `<h1>Wichtige Info</h1>
<p>Nicht vergessen: <strong>Morgen ist Mathetest</strong>!</p>`,
    hints: [
      `Setze <code>&lt;strong&gt;</code> direkt vor „Morgen“ und <code>&lt;/strong&gt;</code> direkt hinter „Mathetest“.`,
      `So sieht der Absatz aus: <code>&lt;p&gt;Nicht vergessen: &lt;strong&gt;Morgen ist Mathetest&lt;/strong&gt;!&lt;/p&gt;</code>`
    ],
    alternatives: [
      `<h1>Wichtige Info</h1>
<p>Nicht vergessen: <STRONG>Morgen ist Mathetest!</STRONG></p>`
    ],
    wrong: [
      `<h1>Wichtige Info</h1>
<p><strong>Nicht vergessen: Morgen ist Mathetest!</strong></p>`
    ],
    checks: [
      { label: `Es gibt ein &lt;strong&gt; im Absatz`, test: h => !!h.$('p strong') },
      { label: `&lt;strong&gt; wird mit &lt;/strong&gt; geschlossen`, test: h => h.balanced('strong') },
      { label: `„Morgen ist Mathetest“ ist hervorgehoben`, test: h => h.text('strong').toLowerCase().includes('morgen ist mathetest') },
      { label: `„Nicht vergessen“ ist NICHT fett`, test: h => !h.text('strong').toLowerCase().includes('vergessen') }
    ],
    funFact: 'Es gibt auch das b-Tag für fett. Der Unterschied: b macht nur fett, strong sagt dem Browser „das ist wichtig“. Für Inhalte ist strong fast immer die bessere Wahl.'
  },

  {
    id: 12,
    world: 2,
    type: 'lernen',
    xp: 10,
    title: 'Betonung mit em',
    intro: `Mit <code>&lt;em&gt;</code> (von <i>emphasis</i> = Betonung) zeigst du, welches Wort beim Vorlesen <i>betont</i> wird. Der Browser stellt es kursiv dar. Das kann die Bedeutung eines Satzes total verändern: „<i>Ich</i> war das nicht“ klingt anders als „Ich war das <i>nicht</i>“.`,
    example: `<p>Das war <em>so</em> knapp!</p>`,
    task: `Der Keks-Dieb verteidigt sich. Betone das Wort <b>nicht</b> mit <code>&lt;em&gt;</code> und mach das Wort <b>Ehrlich</b> mit <code>&lt;strong&gt;</code> wichtig.`,
    starter: `<h1>Wer hat den Keks gegessen?</h1>
<p>Ich habe den Keks nicht gegessen. Ehrlich!</p>
`,
    solution: `<h1>Wer hat den Keks gegessen?</h1>
<p>Ich habe den Keks <em>nicht</em> gegessen. <strong>Ehrlich</strong>!</p>`,
    hints: [
      `Nur das eine Wort kommt zwischen die Tags: <code>&lt;em&gt;nicht&lt;/em&gt;</code>.`,
      `Ganz: <code>&lt;p&gt;Ich habe den Keks &lt;em&gt;nicht&lt;/em&gt; gegessen. &lt;strong&gt;Ehrlich&lt;/strong&gt;!&lt;/p&gt;</code>`
    ],
    alternatives: [
      `<h1>Wer hat den Keks gegessen?</h1>
<p>Ich habe den Keks <EM>nicht</EM> gegessen. <STRONG>Ehrlich!</STRONG></p>`
    ],
    wrong: [
      `<h1>Wer hat den Keks gegessen?</h1>
<p>Ich habe den Keks <i>nicht</i> gegessen. <strong>Ehrlich</strong>!</p>`
    ],
    checks: [
      { label: `Es gibt ein &lt;em&gt;, das auch geschlossen wird`, test: h => !!h.$('em') && h.balanced('em') },
      { label: `Genau das Wort „nicht“ ist betont`, test: h => h.text('em').toLowerCase() === 'nicht' },
      { label: `„Ehrlich“ steht in &lt;strong&gt;`, test: h => h.text('strong').toLowerCase().replace(/[^a-z]/g, '') === 'ehrlich' },
      { label: `&lt;strong&gt; wird geschlossen`, test: h => h.balanced('strong') }
    ]
  },

  {
    id: 13,
    world: 2,
    type: 'lernen',
    xp: 15,
    title: 'Neue Zeile mit br',
    intro: `Du erinnerst dich: Der Browser ignoriert deine Zeilenumbrüche. Für Gedichte, Songtexte oder Adressen willst du aber neue Zeilen <b>innerhalb</b> eines Absatzes. Dafür gibt es <code>&lt;br&gt;</code> (<i>break</i>). Besonderheit: <code>&lt;br&gt;</code> ist ein <b>leeres Element</b> – es umschließt keinen Text und hat deshalb <b>kein End-Tag</b>.`,
    example: `<p>
  Max Mustermann<br>
  Schulstraße 1<br>
  12345 Lernstadt
</p>`,
    task: `Das Gedicht klebt in einer Zeile. Setze am Ende der ersten drei Zeilen ein <code>&lt;br&gt;</code>, sodass jede Gedichtzeile in einer eigenen Zeile steht. Alles soll in <b>einem</b> Absatz bleiben.`,
    starter: `<h1>Mein Montagsgedicht</h1>
<p>
  Montagmorgen, sieben Uhr,
  der Wecker brüllt, ich schlafe nur.
  Doch gibt’s zum Frühstück Pfannkuchen,
  muss mich keiner lange suchen.
</p>
`,
    solution: `<h1>Mein Montagsgedicht</h1>
<p>
  Montagmorgen, sieben Uhr,<br>
  der Wecker brüllt, ich schlafe nur.<br>
  Doch gibt’s zum Frühstück Pfannkuchen,<br>
  muss mich keiner lange suchen.
</p>`,
    hints: [
      `Schreib <code>&lt;br&gt;</code> direkt hinter das Komma bzw. den Punkt am Zeilenende.`,
      `Die erste Zeile wird zu: <code>Montagmorgen, sieben Uhr,&lt;br&gt;</code> – bei Zeile 2 und 3 genauso. Ein <code>&lt;/br&gt;</code> brauchst du nicht!`
    ],
    alternatives: [
      `<h1>Mein Montagsgedicht</h1>
<p>
  Montagmorgen, sieben Uhr,<br/>
  der Wecker brüllt, ich schlafe nur.<br />
  Doch gibt’s zum Frühstück Pfannkuchen,<BR>
  muss mich keiner lange suchen.
</p>`
    ],
    wrong: [
      `<h1>Mein Montagsgedicht</h1>
<p>
  Montagmorgen, sieben Uhr,</br>
  der Wecker brüllt, ich schlafe nur.</br>
  Doch gibt’s zum Frühstück Pfannkuchen,</br>
  muss mich keiner lange suchen.
</p>`
    ],
    checks: [
      { label: `Mindestens drei &lt;br&gt; im Gedicht`, test: h => h.$$('p br').length >= 3 },
      { label: `Das Gedicht bleibt in einem einzigen Absatz`, test: h => h.$$('p').length === 1 && h.balanced('p') },
      { label: `Kein &lt;/br&gt; – &lt;br&gt; braucht kein End-Tag`, test: h => h.closes('br') === 0 },
      { label: `Der Gedichttext ist noch komplett`, test: h => { const t = h.text('p').toLowerCase(); return t.includes('sieben uhr') && t.includes('lange suchen'); } }
    ],
    funFact: 'Manchmal siehst du br mit Schrägstrich am Ende, also br/. Das stammt aus einer älteren, strengeren HTML-Variante. Es funktioniert, ist heute aber nicht nötig.'
  },

  {
    id: 14,
    world: 2,
    type: 'verbessern',
    xp: 20,
    title: 'Trennlinien mit hr',
    intro: `Wenn auf einer Seite das Thema wechselt, hilft eine Trennlinie. Manche malen die mit Strichen <code>-------</code>. Besser: HTML hat dafür <code>&lt;hr&gt;</code> (<i>horizontal rule</i> = waagerechte Linie). Wie <code>&lt;br&gt;</code> ist <code>&lt;hr&gt;</code> ein leeres Element ohne End-Tag.`,
    example: `<p>Thema A</p>
<hr>
<p>Thema B</p>`,
    task: `Die Sportfest-News funktionieren, sind aber unsauber gebaut. Ersetze die beiden Strich-Absätze komplett durch je ein <code>&lt;hr&gt;</code>. Die drei Nachrichten-Absätze bleiben.`,
    starter: `<h1>Sportfest-News</h1>
<p>Die 10b gewinnt den Staffellauf!</p>
<p>------------------------------</p>
<p>Herr Meier stellt einen neuen Weitsprung-Rekord für Lehrer auf.</p>
<p>------------------------------</p>
<p>Die Mensa verteilt kostenlos Eis.</p>
`,
    solution: `<h1>Sportfest-News</h1>
<p>Die 10b gewinnt den Staffellauf!</p>
<hr>
<p>Herr Meier stellt einen neuen Weitsprung-Rekord für Lehrer auf.</p>
<hr>
<p>Die Mensa verteilt kostenlos Eis.</p>`,
    hints: [
      `Lösche die ganze Zeile <code>&lt;p&gt;-----…&lt;/p&gt;</code> und schreib stattdessen <code>&lt;hr&gt;</code>.`,
      `Am Ende stehen zwischen den drei Nachrichten jeweils nur noch <code>&lt;hr&gt;</code> – keine Striche mehr im Code.`
    ],
    alternatives: [
      `<h1>Sportfest-News</h1>
<p>Die 10b gewinnt den Staffellauf!</p>

<hr/>

<p>Herr Meier stellt einen neuen Weitsprung-Rekord für Lehrer auf.</p>

<HR>

<p>Die Mensa verteilt kostenlos Eis.</p>`
    ],
    wrong: [
      `<h1>Sportfest-News</h1>
<p>Die 10b gewinnt den Staffellauf!</p>
<hr>
<p>------------------------------</p>
<p>Herr Meier stellt einen neuen Weitsprung-Rekord für Lehrer auf.</p>
<hr>
<p>Die Mensa verteilt kostenlos Eis.</p>`
    ],
    checks: [
      { label: `Es gibt zwei Trennlinien &lt;hr&gt;`, test: h => h.$$('hr').length >= 2 },
      { label: `Keine gebastelten Strich-Linien mehr`, test: h => !h.raw(/-{3,}/) },
      { label: `Die drei Nachrichten-Absätze sind noch da`, test: h => h.$$('p').length === 3 },
      { label: `Kein &lt;/hr&gt; – &lt;hr&gt; braucht kein End-Tag`, test: h => h.closes('hr') === 0 }
    ]
  },

  {
    id: 15,
    world: 2,
    type: 'lernen',
    xp: 10,
    title: 'Textmarker mit mark',
    intro: `Kennst du den gelben Textmarker auf deinen Lernzetteln? Genau das macht <code>&lt;mark&gt;</code>: Es <b>markiert</b> Text, den man nicht übersehen soll. Der Browser malt einen gelben Hintergrund dahinter.`,
    example: `<p>Vokabeltest: <mark>Montag</mark>!</p>`,
    task: `Markiere auf dem Bio-Lernzettel zwei Stellen mit <code>&lt;mark&gt;</code>:<ul><li><b>Kraftwerke der Zelle</b></li><li><b>Freitag</b></li></ul>`,
    starter: `<h1>Lernzettel Bio</h1>
<p>Die Mitochondrien sind die Kraftwerke der Zelle.</p>
<p>Der Test ist am Freitag in der 3. Stunde.</p>
`,
    solution: `<h1>Lernzettel Bio</h1>
<p>Die Mitochondrien sind die <mark>Kraftwerke der Zelle</mark>.</p>
<p>Der Test ist am <mark>Freitag</mark> in der 3. Stunde.</p>`,
    hints: [
      `<code>&lt;mark&gt;</code> funktioniert wie <code>&lt;strong&gt;</code>: Start-Tag vor die Stelle, End-Tag dahinter.`,
      `Zum Beispiel: <code>am &lt;mark&gt;Freitag&lt;/mark&gt; in der</code>`
    ],
    alternatives: [
      `<h1>Lernzettel Bio</h1>
<p>Die Mitochondrien sind die <MARK>Kraftwerke der Zelle.</MARK></p>
<p>Der Test ist am <MARK>Freitag</MARK> in der 3. Stunde.</p>`
    ],
    wrong: [
      `<h1>Lernzettel Bio</h1>
<p>Die Mitochondrien sind die <mark>Kraftwerke der Zelle</mark>.</p>
<p>Der Test ist am Freitag in der 3. Stunde.</p>`
    ],
    checks: [
      { label: `Es gibt zwei &lt;mark&gt;-Markierungen`, test: h => h.$$('mark').length >= 2 },
      { label: `„Kraftwerke der Zelle“ ist markiert`, test: h => h.$$('mark').some(e => e.textContent.toLowerCase().includes('kraftwerke der zelle')) },
      { label: `„Freitag“ ist markiert`, test: h => h.$$('mark').some(e => e.textContent.toLowerCase().includes('freitag')) },
      { label: `Alle &lt;mark&gt; werden geschlossen`, test: h => h.balanced('mark') }
    ],
    funFact: 'Mitochondrien haben übrigens ihr eigenes Erbgut. Forscher vermuten, dass sie vor Urzeiten mal eigenständige Bakterien waren.'
  },

  {
    id: 16,
    world: 2,
    type: 'lernen',
    xp: 15,
    title: 'Hoch und tief: sub & sup',
    intro: `In Chemie und Mathe brauchst du ständig kleine Zahlen oben oder unten. Dafür gibt es:<ul><li><code>&lt;sub&gt;</code> (<i>subscript</i>) – tiefgestellt, z. B. H<sub>2</sub>O</li><li><code>&lt;sup&gt;</code> (<i>superscript</i>) – hochgestellt, z. B. x<sup>2</sup></li></ul>Nur die kleine Zahl kommt zwischen Start-Tag und End-Tag.`,
    example: `<p>CO<sub>2</sub> und 10<sup>3</sup> = 1000</p>`,
    task: `Mach die Formeln richtig:<ul><li>Bei <b>H2O</b> soll die 2 tiefgestellt sein.</li><li>Bei <b>a2 + b2 = c2</b> sollen alle drei 2en hochgestellt sein.</li></ul>`,
    starter: `<h1>Spickzettel Mathe und Chemie</h1>
<p>Wasser ist H2O.</p>
<p>Satz des Pythagoras: a2 + b2 = c2</p>
`,
    solution: `<h1>Spickzettel Mathe und Chemie</h1>
<p>Wasser ist H<sub>2</sub>O.</p>
<p>Satz des Pythagoras: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></p>`,
    hints: [
      `Nur die Ziffer kommt in den Tag: <code>H&lt;sub&gt;2&lt;/sub&gt;O</code>.`,
      `Für Pythagoras: <code>a&lt;sup&gt;2&lt;/sup&gt; + b&lt;sup&gt;2&lt;/sup&gt; = c&lt;sup&gt;2&lt;/sup&gt;</code>`
    ],
    alternatives: [
      `<h1>Spickzettel Mathe und Chemie</h1>
<p>Wasser ist H<SUB>2</SUB>O.</p>
<p>Satz des Pythagoras: a<SUP>2</SUP> + b<SUP>2</SUP> = c<SUP>2</SUP></p>`,
      `<h1>Spickzettel Mathe und Chemie</h1>
<p>Wasser ist H<sub>2</sub>O.</p>
<p>Satz des Pythagoras: a<sup>2</sup>+b<sup>2</sup>=c<sup>2</sup></p>`
    ],
    wrong: [
      `<h1>Spickzettel Mathe und Chemie</h1>
<p>Wasser ist H<sup>2</sup>O.</p>
<p>Satz des Pythagoras: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></p>`
    ],
    checks: [
      { label: `H&lt;sub&gt;2&lt;/sub&gt;O: die 2 ist tiefgestellt`, test: h => h.raw(/h\s*<sub>\s*2\s*<\/sub>\s*o/i) },
      { label: `Drei hochgestellte 2en mit &lt;sup&gt;`, test: h => h.$$('sup').filter(e => e.textContent.trim() === '2').length >= 3 },
      { label: `a², b² und c² stehen an der richtigen Stelle`, test: h => h.raw(/a\s*<sup>\s*2\s*<\/sup>\s*\+\s*b\s*<sup>\s*2\s*<\/sup>\s*=\s*c\s*<sup>\s*2\s*<\/sup>/i) },
      { label: `Alle &lt;sub&gt; und &lt;sup&gt; werden geschlossen`, test: h => h.balanced('sub') && h.balanced('sup') }
    ],
    funFact: 'Der Satz des Pythagoras war schon den Babyloniern bekannt – über 1000 Jahre bevor Pythagoras überhaupt geboren wurde.'
  },

  {
    id: 17,
    world: 2,
    type: 'lernen',
    xp: 15,
    title: 'Zitate: blockquote & q',
    intro: `Wenn du jemanden zitierst, gibt es zwei Möglichkeiten:<ul><li><code>&lt;q&gt;</code> für ein <b>kurzes Zitat im Satz</b> – der Browser setzt die Anführungszeichen automatisch!</li><li><code>&lt;blockquote&gt;</code> für ein <b>längeres Zitat als eigenen Block</b> – es wird eingerückt dargestellt.</li></ul>`,
    example: `<p>Mama sagt: <q>Räum dein Zimmer auf!</q></p>
<blockquote>Ein langes Zitat, das als eigener Block erscheint.</blockquote>`,
    task: `<ul><li>Mach aus <b>Wer früher kommt, hat mehr Pause.</b> ein <code>&lt;q&gt;</code>-Zitat (lösch dabei die Anführungszeichen, die macht der Browser).</li><li>Füge unter dem zweiten Absatz ein <code>&lt;blockquote&gt;</code> mit diesem Text ein: <b>Das Leben ist wie Fahrradfahren. Um die Balance zu halten, musst du in Bewegung bleiben.</b></li></ul>`,
    starter: `<h1>Zitate der Woche</h1>
<p>Unsere Lehrerin sagt immer: "Wer früher kommt, hat mehr Pause."</p>
<p>Lieblingszitat von Albert Einstein:</p>
<!-- Hier kommt das blockquote hin -->
`,
    solution: `<h1>Zitate der Woche</h1>
<p>Unsere Lehrerin sagt immer: <q>Wer früher kommt, hat mehr Pause.</q></p>
<p>Lieblingszitat von Albert Einstein:</p>
<blockquote>Das Leben ist wie Fahrradfahren. Um die Balance zu halten, musst du in Bewegung bleiben.</blockquote>`,
    hints: [
      `Das kurze Zitat: <code>&lt;q&gt;Wer früher kommt, hat mehr Pause.&lt;/q&gt;</code> – ohne die geraden Anführungszeichen.`,
      `Das lange Zitat ersetzt den Kommentar: <code>&lt;blockquote&gt;Das Leben ist wie Fahrradfahren. …&lt;/blockquote&gt;</code>`
    ],
    alternatives: [
      `<h1>Zitate der Woche</h1>
<p>Unsere Lehrerin sagt immer: <Q>Wer früher kommt, hat mehr Pause</Q></p>
<p>Lieblingszitat von Albert Einstein:</p>

<blockquote>
  <p>Das Leben ist wie Fahrradfahren. Um die Balance zu halten, musst du in Bewegung bleiben.</p>
</blockquote>`
    ],
    wrong: [
      `<h1>Zitate der Woche</h1>
<p>Unsere Lehrerin sagt immer: "<q>Wer früher kommt, hat mehr Pause.</q>"</p>
<p>Lieblingszitat von Albert Einstein:</p>
<blockquote>Das Leben ist wie Fahrradfahren. Um die Balance zu halten, musst du in Bewegung bleiben.</blockquote>`
    ],
    checks: [
      { label: `Es gibt ein &lt;q&gt; im Absatz`, test: h => !!h.$('p q') && h.balanced('q') },
      { label: `Das &lt;q&gt; enthält „Wer früher kommt, hat mehr Pause“`, test: h => /wer fr(ü|ue)her kommt,?\s*hat mehr pause/.test(h.text('q').toLowerCase()) },
      { label: `Keine doppelten Anführungszeichen mehr um das &lt;q&gt;-Zitat`, test: h => !h.raw(/"\s*<q|<\/q>\s*"|<q>\s*"|"\s*<\/q>/i) },
      { label: `Es gibt ein &lt;blockquote&gt;, das auch geschlossen wird`, test: h => !!h.$('blockquote') && h.balanced('blockquote') },
      { label: `Das &lt;blockquote&gt; enthält das Einstein-Zitat`, test: h => { const t = h.text('blockquote').toLowerCase(); return t.includes('fahrradfahren') && t.includes('in bewegung bleiben'); } }
    ],
    funFact: 'Einstein soll diesen Satz 1930 in einem Brief an seinen Sohn Eduard geschrieben haben.'
  },

  {
    id: 18,
    world: 2,
    type: 'lernen',
    xp: 15,
    title: 'Code zeigen: pre & code',
    intro: `Zwei Tags für Technik-Fans:<ul><li><code>&lt;code&gt;</code> markiert ein Stück Programmcode im Text und zeigt es in Computerschrift.</li><li><code>&lt;pre&gt;</code> (<i>preformatted</i> = vorformatiert) ist eine Ausnahme: Hier <b>behält der Browser alle Leerzeichen und Zeilenumbrüche</b> genau so, wie du sie getippt hast. Perfekt für längeren Code oder für Bilder aus Zeichen (ASCII-Kunst).</li></ul>`,
    example: `<p>Tippe <code>cd Desktop</code> ins Terminal.</p>
<pre>
  *
 ***
*****
</pre>`,
    task: `<ul><li>Markiere im Absatz <b>print("Hallo")</b> mit <code>&lt;code&gt;</code>.</li><li>Die ASCII-Katze ist zerquetscht, weil der Browser die Umbrüche ignoriert. Ersetze das <code>&lt;p&gt;</code> um die Katze durch <code>&lt;pre&gt;</code>, damit ihre Form erhalten bleibt.</li></ul>`,
    starter: `<h1>Code und Kunst</h1>
<p>In Python schreibt man print("Hallo") für eine Ausgabe.</p>
<!-- Diese Katze ist zerquetscht: -->
<p>
 /\\_/\\
( o.o )
 (")_(")
</p>
`,
    solution: `<h1>Code und Kunst</h1>
<p>In Python schreibt man <code>print("Hallo")</code> für eine Ausgabe.</p>
<pre>
 /\\_/\\
( o.o )
 (")_(")
</pre>`,
    hints: [
      `Für den Code: <code>&lt;code&gt;print("Hallo")&lt;/code&gt;</code>. Für die Katze: Tausche <code>&lt;p&gt;</code> gegen <code>&lt;pre&gt;</code> und <code>&lt;/p&gt;</code> gegen <code>&lt;/pre&gt;</code>.`,
      `Achte darauf, dass du an den Leerzeichen der Katze nichts änderst – sonst wird sie schief.`
    ],
    alternatives: [
      `<h1>Code und Kunst</h1>
<p>In Python schreibt man <CODE>print("Hallo")</CODE> für eine Ausgabe.</p>
<!-- Diese Katze ist jetzt in Form: -->
<PRE>
 /\\_/\\
( o.o )
 (")_(")
</PRE>`
    ],
    wrong: [
      `<h1>Code und Kunst</h1>
<p>In Python schreibt man print("Hallo") für eine Ausgabe.</p>
<pre>
 /\\_/\\
( o.o )
 (")_(")
</pre>`
    ],
    checks: [
      { label: `print("Hallo") steht in &lt;code&gt;`, test: h => !!h.$('p code') && h.text('p code').toLowerCase().replace(/\s/g, '').includes('print(') },
      { label: `&lt;code&gt; wird geschlossen`, test: h => h.balanced('code') },
      { label: `Die Katze steht in einem &lt;pre&gt;`, test: h => !!h.$('pre') && h.$('pre').textContent.includes('o.o') },
      { label: `&lt;pre&gt; wird geschlossen`, test: h => h.balanced('pre') },
      { label: `Die Katze steht nicht mehr in einem &lt;p&gt;`, test: h => !h.$$('p').some(p => p.textContent.includes('o.o')) }
    ],
    funFact: 'ASCII-Kunst gibt es seit den 1960ern. Weil Drucker damals keine Bilder konnten, malten Leute Bilder aus Buchstaben und Zeichen.'
  },

  {
    id: 19,
    world: 2,
    type: 'fehler',
    xp: 20,
    title: 'Fehlerjagd: Verknotete Tags',
    intro: `Elemente sind wie Kisten in Kisten: Was du <b>zuletzt geöffnet</b> hast, musst du <b>zuerst schließen</b>. Also <code>&lt;strong&gt;&lt;em&gt;…&lt;/em&gt;&lt;/strong&gt;</code> – nicht über Kreuz! Man nennt das <b>Verschachteln</b>. Der Browser repariert Fehler oft heimlich, aber der Code ist trotzdem falsch.`,
    example: `<!-- richtig -->
<p><strong><em>Hallo</em></strong></p>`,
    task: `In jedem der <b>3 Absätze</b> steckt ein Verschachtelungsfehler. Repariere alle 3, sodass jedes Tag in der richtigen Reihenfolge geschlossen wird. Die Hervorhebungen sollen erhalten bleiben.`,
    starter: `<h1>Mein Lieblingsgame</h1>
<p>Das Spiel ist <strong><em>mega spannend</strong></em>!</p>
<p>Der Endboss ist <em>richtig <strong>schwer</em></strong>.</p>
<p>Wichtig: <strong>Immer speichern!</p></strong>
`,
    solution: `<h1>Mein Lieblingsgame</h1>
<p>Das Spiel ist <strong><em>mega spannend</em></strong>!</p>
<p>Der Endboss ist <em>richtig <strong>schwer</strong></em>.</p>
<p>Wichtig: <strong>Immer speichern!</strong></p>`,
    hints: [
      `Lies jedes Tag-Paar von innen nach außen: Welches wurde zuletzt geöffnet? Das muss als Erstes wieder zu.`,
      `Zeile 1: <code>&lt;/em&gt;&lt;/strong&gt;</code>, Zeile 2: <code>&lt;/strong&gt;&lt;/em&gt;</code>, Zeile 3: erst <code>&lt;/strong&gt;</code>, dann <code>&lt;/p&gt;</code>.`
    ],
    alternatives: [
      `<h1>Mein Lieblingsgame</h1>
<P>Das Spiel ist <STRONG><EM>mega spannend</EM></STRONG>!</P>
<P>Der Endboss ist <EM>richtig <STRONG>schwer</STRONG></EM>.</P>
<P>Wichtig: <STRONG>Immer speichern!</STRONG></P>`
    ],
    wrong: [
      `<h1>Mein Lieblingsgame</h1>
<p>Das Spiel ist <strong><em>mega spannend</em></strong>!</p>
<p>Der Endboss ist <em>richtig <strong>schwer</strong></em>.</p>
<p>Wichtig: <strong>Immer speichern!</p></strong>`
    ],
    checks: [
      { label: `Absatz 1 („mega spannend“) ist richtig verschachtelt`, test: h => { const i = h.lc.indexOf('spannend'), s = h.lc.lastIndexOf('<p', i), e = h.lc.indexOf('</p>', i); if (i < 0 || s < 0 || e < 0) return false; const part = h.lc.slice(s, e + 4), st = []; for (const m of part.matchAll(/<(\/?)(strong|em|p)\b[^>]*>/g)) { if (!m[1]) st.push(m[2]); else if (st.pop() !== m[2]) return false; } return st.length === 0 && part.includes('<strong') && part.includes('<em'); } },
      { label: `Absatz 2 („schwer“) ist richtig verschachtelt`, test: h => { const i = h.lc.indexOf('schwer'), s = h.lc.lastIndexOf('<p', i), e = h.lc.indexOf('</p>', i); if (i < 0 || s < 0 || e < 0) return false; const part = h.lc.slice(s, e + 4), st = []; for (const m of part.matchAll(/<(\/?)(strong|em|p)\b[^>]*>/g)) { if (!m[1]) st.push(m[2]); else if (st.pop() !== m[2]) return false; } return st.length === 0 && part.includes('<strong') && part.includes('<em'); } },
      { label: `Absatz 3 („Immer speichern“) ist richtig verschachtelt`, test: h => { const i = h.lc.indexOf('speichern'), s = h.lc.lastIndexOf('<p', i), e = h.lc.indexOf('</p>', i); if (i < 0 || s < 0 || e < 0) return false; const part = h.lc.slice(s, e + 4), st = []; for (const m of part.matchAll(/<(\/?)(strong|em|p)\b[^>]*>/g)) { if (!m[1]) st.push(m[2]); else if (st.pop() !== m[2]) return false; } return st.length === 0 && part.includes('<strong'); } },
      { label: `Alle &lt;strong&gt; und &lt;em&gt; werden geschlossen`, test: h => h.balanced('strong') && h.balanced('em') && h.balanced('p') }
    ]
  },

  {
    id: 20,
    world: 2,
    type: 'projekt',
    xp: 50,
    title: 'Boss: Die Schülerzeitung',
    intro: `<b>Boss-Level!</b> Die Schülerzeitung braucht einen Online-Artikel – und du bist die Redaktion. Zeig, was du in Welt 1 und 2 gelernt hast: Grundgerüst, Überschriften, Absätze und alle Werkzeuge zum Text gestalten.`,
    example: '',
    task: `Schreib einen Artikel mit:<ul><li>vollständigem Grundgerüst und dem Titel <b>Schülerzeitung</b></li><li>der Schlagzeile <b>Sensation in der Mensa</b> als <code>&lt;h1&gt;</code></li><li>mindestens zwei Absätzen (z. B.: Ab Montag gibt es jeden Freitag Pizza …)</li><li>mindestens einem <code>&lt;strong&gt;</code> und einem <code>&lt;em&gt;</code></li><li>einem <code>&lt;mark&gt;</code> für die wichtigste Info</li><li>einer Trennlinie <code>&lt;hr&gt;</code></li><li>einem <code>&lt;blockquote&gt;</code> mit einem Zitat der Mensa-Chefin (Text darfst du erfinden)</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
  <head>
    <!-- Titel fehlt noch -->
  </head>
  <body>
    <!-- Hier kommt dein Artikel hin -->
  </body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
  <head>
    <title>Schülerzeitung</title>
  </head>
  <body>
    <h1>Sensation in der Mensa</h1>
    <p>Ab sofort gibt es <mark>jeden Freitag Pizza</mark> in der Mensa!</p>
    <p>Die Schülervertretung hat <strong>monatelang</strong> verhandelt – und es hat sich <em>wirklich</em> gelohnt.</p>
    <hr>
    <p>Die Mensa-Chefin sagt dazu:</p>
    <blockquote>Wir freuen uns riesig. Extra Käse gibt es auf Nachfrage!</blockquote>
  </body>
</html>`,
    hints: [
      `Fang mit <code>&lt;title&gt;Schülerzeitung&lt;/title&gt;</code> im <code>&lt;head&gt;</code> an. Danach im <code>&lt;body&gt;</code>: <code>&lt;h1&gt;</code>, Absätze, <code>&lt;hr&gt;</code>, <code>&lt;blockquote&gt;</code>.`,
      `<code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code> und <code>&lt;mark&gt;</code> kommen <i>in</i> deine Absätze, z. B. <code>&lt;p&gt;Es gibt &lt;mark&gt;jeden Freitag Pizza&lt;/mark&gt;!&lt;/p&gt;</code>.`
    ],
    alternatives: [
      `<!doctype html>
<html>
<head>
<title>Schülerzeitung – Ausgabe 3</title>
</head>
<body>
<h1>Sensation in der Mensa!</h1>
<p><strong>Ab Montag</strong> gibt es jeden Freitag Pizza.</p>
<p>Das ist <em>kein</em> Witz: <mark>Die Pizza kostet nur 2 Euro.</mark></p>
<hr/>
<blockquote>Wir haben lange dafür gekämpft. – Frau Yilmaz, Mensa-Chefin</blockquote>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
  <head>
    <title>Schülerzeitung</title>
  </head>
  <body>
    <h1>Sensation in der Mensa</h1>
    <p>Ab sofort gibt es <mark>jeden Freitag Pizza</mark> in der Mensa!</p>
    <p>Die SV hat <strong>monatelang</strong> verhandelt – und es hat sich <em>wirklich</em> gelohnt.</p>
    <p>Die Mensa-Chefin sagt: "Wir freuen uns riesig."</p>
  </body>
</html>`
    ],
    checks: [
      { label: `Grundgerüst komplett: DOCTYPE, &lt;html&gt;, &lt;head&gt;, &lt;body&gt;`, test: h => /^\s*<!doctype html>/i.test(h.clean) && h.balanced('html') && h.balanced('head') && h.balanced('body') },
      { label: `Der Titel lautet „Schülerzeitung“`, test: h => h.doc.title.toLowerCase().includes('schülerzeitung') },
      { label: `Die &lt;h1&gt; lautet „Sensation in der Mensa“`, test: h => h.text('h1').toLowerCase().includes('sensation in der mensa') },
      { label: `Mindestens zwei Absätze &lt;p&gt;, alle geschlossen`, test: h => h.$$('p').length >= 2 && h.balanced('p') },
      { label: `Mindestens ein &lt;strong&gt; und ein &lt;em&gt; mit Text`, test: h => h.text('strong') !== '' && h.text('em') !== '' && h.balanced('strong') && h.balanced('em') },
      { label: `Eine Info ist mit &lt;mark&gt; markiert`, test: h => h.text('mark') !== '' && h.balanced('mark') },
      { label: `Es gibt eine Trennlinie &lt;hr&gt;`, test: h => !!h.$('hr') },
      { label: `Es gibt ein &lt;blockquote&gt; mit einem Zitat`, test: h => h.text('blockquote').length >= 5 && h.balanced('blockquote') }
    ],
    funFact: 'Viele bekannte Journalist:innen haben bei der Schülerzeitung angefangen. Wer weiß – vielleicht ist das hier dein erster Artikel einer langen Karriere!'
  },

  /* ===================== WELT 3: LISTEN ===================== */

  {
    id: 21,
    world: 3,
    type: 'lernen',
    xp: 10,
    title: 'Aufzählungen mit ul',
    intro: `Willkommen in <b>Welt 3: Listen</b>! Einkaufszettel, Packlisten, Top 10 – Listen sind überall im Web. Eine Aufzählung mit Punkten heißt in HTML <code>&lt;ul&gt;</code> (<i>unordered list</i>). Jeder einzelne Punkt kommt in ein eigenes <code>&lt;li&gt;</code> (<i>list item</i>). Wichtig: Die <code>&lt;li&gt;</code> stehen immer <b>innerhalb</b> von <code>&lt;ul&gt;</code> … <code>&lt;/ul&gt;</code>.`,
    example: `<ul>
  <li>Milch</li>
  <li>Brot</li>
</ul>`,
    task: `Erstelle unter der Überschrift eine Aufzählung <code>&lt;ul&gt;</code> mit drei Punkten: <b>Zahnbürste</b>, <b>Schlafsack</b> und <b>Ladekabel</b>.`,
    starter: `<h1>Packliste Klassenfahrt</h1>
<!-- Deine Liste kommt hier drunter -->
`,
    solution: `<h1>Packliste Klassenfahrt</h1>
<ul>
  <li>Zahnbürste</li>
  <li>Schlafsack</li>
  <li>Ladekabel</li>
</ul>`,
    hints: [
      `Erst <code>&lt;ul&gt;</code> öffnen, dann drei Zeilen <code>&lt;li&gt;…&lt;/li&gt;</code>, dann <code>&lt;/ul&gt;</code>.`,
      `Die erste Zeile in der Liste: <code>&lt;li&gt;Zahnbürste&lt;/li&gt;</code>`
    ],
    alternatives: [
      `<h1>Packliste Klassenfahrt</h1>
<UL>
  <LI>Zahnbürste</LI>

  <LI>Schlafsack</LI>

  <LI>Ladekabel</LI>
</UL>`,
      `<h1>Packliste Klassenfahrt</h1>
<ul><li>Zahnbuerste</li><li>Schlafsack</li><li>Ladekabel fürs Handy</li></ul>`
    ],
    wrong: [
      `<h1>Packliste Klassenfahrt</h1>
<li>Zahnbürste</li>
<li>Schlafsack</li>
<li>Ladekabel</li>`
    ],
    checks: [
      { label: `Es gibt eine Liste &lt;ul&gt;, die auch geschlossen wird`, test: h => !!h.$('ul') && h.balanced('ul') },
      { label: `Die Liste hat drei Punkte &lt;li&gt;`, test: h => h.$$('ul > li').length >= 3 },
      { label: `Alle &lt;li&gt; werden geschlossen`, test: h => h.balanced('li') },
      { label: `Zahnbürste, Schlafsack und Ladekabel stehen in der Liste`, test: h => { const t = h.$$('ul > li').map(e => e.textContent.toLowerCase()); return [/zahnb(ü|ue)rste/, /schlafsack/, /ladekabel/].every(w => t.some(x => w.test(x))); } }
    ],
    funFact: 'Beim li-Tag darf man das End-Tag laut HTML-Regeln sogar weglassen. Sauberer ist es aber, es immer zu schreiben – dann gibt es keine Überraschungen.'
  },

  {
    id: 22,
    world: 3,
    type: 'lernen',
    xp: 10,
    title: 'Nummeriert mit ol',
    intro: `Wenn die <b>Reihenfolge wichtig</b> ist – etwa bei einer Anleitung oder einer Rangliste – nimmst du <code>&lt;ol&gt;</code> (<i>ordered list</i>). Die Punkte sind wieder <code>&lt;li&gt;</code>, aber der Browser nummeriert sie <b>automatisch</b> durch: 1., 2., 3. … Du musst also keine Zahlen selbst tippen!`,
    example: `<ol>
  <li>Aufstehen</li>
  <li>Kaffee</li>
</ol>`,
    task: `Schreib die Anleitung als nummerierte Liste <code>&lt;ol&gt;</code> mit diesen vier Schritten in genau dieser Reihenfolge:<ul><li>Wasser kochen</li><li>Nudeln rein</li><li>3 Minuten warten</li><li>Genießen</li></ul>`,
    starter: `<h1>Instant-Nudeln in 4 Schritten</h1>
<!-- Deine nummerierte Liste kommt hier drunter -->
`,
    solution: `<h1>Instant-Nudeln in 4 Schritten</h1>
<ol>
  <li>Wasser kochen</li>
  <li>Nudeln rein</li>
  <li>3 Minuten warten</li>
  <li>Genießen</li>
</ol>`,
    hints: [
      `Genau wie bei <code>&lt;ul&gt;</code>, nur mit <code>&lt;ol&gt;</code> und <code>&lt;/ol&gt;</code> außen herum.`,
      `Erste Zeile: <code>&lt;li&gt;Wasser kochen&lt;/li&gt;</code>. Die Nummern (1., 2., …) schreibst du NICHT selbst.`
    ],
    alternatives: [
      `<h1>Instant-Nudeln in 4 Schritten</h1>
<OL>
  <LI>Wasser kochen</LI>
  <LI>Nudeln rein</LI>
  <LI>3 Minuten warten</LI>
  <LI>Geniessen!</LI>
</OL>`
    ],
    wrong: [
      `<h1>Instant-Nudeln in 4 Schritten</h1>
<ol>
  <li>1. Wasser kochen</li>
  <li>2. Nudeln rein</li>
  <li>3. 3 Minuten warten</li>
  <li>4. Genießen</li>
</ol>`
    ],
    checks: [
      { label: `Es gibt eine nummerierte Liste &lt;ol&gt;, die geschlossen wird`, test: h => !!h.$('ol') && h.balanced('ol') },
      { label: `Die Liste hat vier Schritte &lt;li&gt;`, test: h => h.$$('ol > li').length === 4 && h.balanced('li') },
      { label: `Schritt 1 ist „Wasser kochen“`, test: h => { const li = h.$$('ol > li'); return li.length > 0 && li[0].textContent.toLowerCase().includes('wasser kochen'); } },
      { label: `Schritt 4 ist „Genießen“`, test: h => { const li = h.$$('ol > li'); return li.length === 4 && /genie(ß|ss)en/.test(li[3].textContent.toLowerCase()); } },
      { label: `Keine selbst getippten Nummern wie „1.“ in den Punkten`, test: h => !h.$$('ol > li').some(e => /^\s*\d+[.)]/.test(e.textContent)) }
    ]
  },

  {
    id: 23,
    world: 3,
    type: 'lernen',
    xp: 15,
    title: 'Listen-Tuning: start, reversed, type',
    intro: `Zeit für dein erstes <b>Attribut</b>! Ein Attribut ist eine Zusatzinfo im Start-Tag, z. B. <code>&lt;ol start="5"&gt;</code>. Vor dem <code>=</code> steht der <b>Name</b> des Attributs (<code>start</code>), dahinter in Anführungszeichen sein <b>Wert</b> (<code>5</code>). Für <code>&lt;ol&gt;</code> gibt es drei praktische Attribute:<ul><li><code>start="5"</code> – fängt bei 5 an zu zählen</li><li><code>reversed</code> – zählt rückwärts (braucht keinen Wert)</li><li><code>type="A"</code> – nummeriert mit A, B, C (auch <code>"a"</code> oder <code>"I"</code> für römische Zahlen)</li></ul>`,
    example: `<ol start="3" type="I">
  <li>wird zu III.</li>
</ol>`,
    task: `Tune die drei Listen:<ul><li>Der Countdown soll rückwärts zählen → <code>reversed</code></li><li>Die Hausaufgaben sollen bei <b>5</b> anfangen → <code>start="5"</code></li><li>Die Quiz-Antworten sollen A, B, C haben → <code>type="A"</code></li></ul>`,
    starter: `<h1>Listen-Tuning</h1>

<h2>Countdown: Beste Pausensnacks</h2>
<ol>
  <li>Brezel</li>
  <li>Pizzaschnecke</li>
  <li>Schokocroissant</li>
</ol>

<h2>Mathe-Hausaufgaben (ab Aufgabe 5)</h2>
<ol>
  <li>Seite 42, Nr. 3</li>
  <li>Seite 43, Nr. 7</li>
</ol>

<h2>Quiz: Was ist die Hauptstadt von Frankreich?</h2>
<ol>
  <li>Berlin</li>
  <li>Paris</li>
  <li>Madrid</li>
</ol>
`,
    solution: `<h1>Listen-Tuning</h1>

<h2>Countdown: Beste Pausensnacks</h2>
<ol reversed>
  <li>Brezel</li>
  <li>Pizzaschnecke</li>
  <li>Schokocroissant</li>
</ol>

<h2>Mathe-Hausaufgaben (ab Aufgabe 5)</h2>
<ol start="5">
  <li>Seite 42, Nr. 3</li>
  <li>Seite 43, Nr. 7</li>
</ol>

<h2>Quiz: Was ist die Hauptstadt von Frankreich?</h2>
<ol type="A">
  <li>Berlin</li>
  <li>Paris</li>
  <li>Madrid</li>
</ol>`,
    hints: [
      `Attribute kommen in das Start-Tag, durch ein Leerzeichen getrennt: <code>&lt;ol reversed&gt;</code>.`,
      `Die drei Start-Tags: <code>&lt;ol reversed&gt;</code>, <code>&lt;ol start="5"&gt;</code> und <code>&lt;ol type="A"&gt;</code> (großes A!).`
    ],
    alternatives: [
      `<h1>Listen-Tuning</h1>

<h2>Countdown: Beste Pausensnacks</h2>
<OL REVERSED>
  <li>Brezel</li>
  <li>Pizzaschnecke</li>
  <li>Schokocroissant</li>
</OL>

<h2>Mathe-Hausaufgaben (ab Aufgabe 5)</h2>
<ol start='5'>
  <li>Seite 42, Nr. 3</li>
  <li>Seite 43, Nr. 7</li>
</ol>

<h2>Quiz: Was ist die Hauptstadt von Frankreich?</h2>
<ol type='A'>
  <li>Berlin</li>
  <li>Paris</li>
  <li>Madrid</li>
</ol>`
    ],
    wrong: [
      `<h1>Listen-Tuning</h1>

<h2>Countdown: Beste Pausensnacks</h2>
<ol reversed>
  <li>Brezel</li>
  <li>Pizzaschnecke</li>
  <li>Schokocroissant</li>
</ol>

<h2>Mathe-Hausaufgaben (ab Aufgabe 5)</h2>
<ol start="5">
  <li>Seite 42, Nr. 3</li>
  <li>Seite 43, Nr. 7</li>
</ol>

<h2>Quiz: Was ist die Hauptstadt von Frankreich?</h2>
<ol type="a">
  <li>Berlin</li>
  <li>Paris</li>
  <li>Madrid</li>
</ol>`
    ],
    checks: [
      { label: `Alle drei Listen sind noch da`, test: h => h.$$('ol').length === 3 },
      { label: `Der Countdown zählt rückwärts (reversed)`, test: h => { const o = h.$$('ol')[0]; return !!o && o.hasAttribute('reversed'); } },
      { label: `Die Hausaufgaben starten bei 5 (start="5")`, test: h => { const o = h.$$('ol')[1]; return !!o && (o.getAttribute('start') || '').trim() === '5'; } },
      { label: `Die Quiz-Antworten haben A, B, C (type="A")`, test: h => { const o = h.$$('ol')[2]; return !!o && o.getAttribute('type') === 'A'; } }
    ],
    funFact: 'Paris war übrigens richtig – Antwort B!'
  },

  {
    id: 24,
    world: 3,
    type: 'lernen',
    xp: 20,
    title: 'Listen in Listen',
    intro: `Listen kann man <b>verschachteln</b>, um Unterpunkte zu bauen. Der Trick: Die Unterliste kommt <b>in</b> das <code>&lt;li&gt;</code> hinein – also <i>vor</i> dessen <code>&lt;/li&gt;</code>. Der Browser rückt sie dann ein.`,
    example: `<ul>
  <li>Obst
    <ul>
      <li>Äpfel</li>
      <li>Bananen</li>
    </ul>
  </li>
</ul>`,
    task: `Gib beiden Hobbys eine Unterliste <code>&lt;ul&gt;</code>:<ul><li>Unter <b>Sport</b>: <b>Fußball</b> und <b>Schwimmen</b></li><li>Unter <b>Musik</b>: <b>Gitarre</b> und <b>Hip-Hop hören</b></li></ul>`,
    starter: `<h1>Meine Hobbys</h1>
<ul>
  <li>Sport</li>
  <li>Musik</li>
</ul>
`,
    solution: `<h1>Meine Hobbys</h1>
<ul>
  <li>Sport
    <ul>
      <li>Fußball</li>
      <li>Schwimmen</li>
    </ul>
  </li>
  <li>Musik
    <ul>
      <li>Gitarre</li>
      <li>Hip-Hop hören</li>
    </ul>
  </li>
</ul>`,
    hints: [
      `Nimm das <code>&lt;/li&gt;</code> hinter „Sport“ weg, schreib dort die neue <code>&lt;ul&gt;</code> mit zwei <code>&lt;li&gt;</code> hin und schließe erst danach mit <code>&lt;/li&gt;</code>.`,
      `Schau dir das Beispiel an: <code>&lt;li&gt;Sport &lt;ul&gt;&lt;li&gt;Fußball&lt;/li&gt;&lt;li&gt;Schwimmen&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;</code> – bei Musik genauso.`
    ],
    alternatives: [
      `<h1>Meine Hobbys</h1>
<ul>
  <li>Sport <ul><li>Fussball</li><li>Schwimmen</li></ul></li>
  <li>Musik <ul><li>Gitarre</li><li>Hip-Hop hören</li></ul></li>
</ul>`
    ],
    wrong: [
      `<h1>Meine Hobbys</h1>
<ul>
  <li>Sport</li>
  <ul>
    <li>Fußball</li>
    <li>Schwimmen</li>
  </ul>
  <li>Musik</li>
  <ul>
    <li>Gitarre</li>
    <li>Hip-Hop hören</li>
  </ul>
</ul>`
    ],
    checks: [
      { label: `Es gibt zwei Unterlisten in Listenpunkten`, test: h => h.$$('ul > li > ul').length >= 2 },
      { label: `Unter „Sport“ stehen Fußball und Schwimmen`, test: h => { const li = h.$$('ul > li').find(e => e.firstChild && e.firstChild.textContent.trim().toLowerCase().startsWith('sport')); const u = li && li.querySelector('ul'); if (!u) return false; const t = u.textContent.toLowerCase(); return /fu(ß|ss)ball/.test(t) && t.includes('schwimmen'); } },
      { label: `Unter „Musik“ stehen Gitarre und Hip-Hop hören`, test: h => { const li = h.$$('ul > li').find(e => e.firstChild && e.firstChild.textContent.trim().toLowerCase().startsWith('musik')); const u = li && li.querySelector('ul'); if (!u) return false; const t = u.textContent.toLowerCase(); return t.includes('gitarre') && t.includes('hip'); } },
      { label: `Unterlisten stehen INNERHALB eines &lt;li&gt; (nicht direkt in der &lt;ul&gt;)`, test: h => h.$$('ul > ul').length === 0 && h.$$('li ul').length >= 2 },
      { label: `Alle &lt;ul&gt; und &lt;li&gt; werden geschlossen`, test: h => h.balanced('ul') && h.balanced('li') }
    ]
  },

  {
    id: 25,
    world: 3,
    type: 'lernen',
    xp: 15,
    title: 'Begriffe erklären mit dl',
    intro: `Für Begriff-Erklärung-Paare (wie in einem Lexikon oder Glossar) gibt es die <b>Beschreibungsliste</b> <code>&lt;dl&gt;</code> (<i>description list</i>). Sie hat zwei Sorten Einträge:<ul><li><code>&lt;dt&gt;</code> – der Begriff (<i>term</i>)</li><li><code>&lt;dd&gt;</code> – die Erklärung dazu (<i>description</i>), wird eingerückt</li></ul>`,
    example: `<dl>
  <dt>HTML</dt>
  <dd>Die Sprache für Webseiten.</dd>
</dl>`,
    task: `Erweitere das Gamer-Lexikon um zwei Einträge (jeweils <code>&lt;dt&gt;</code> + <code>&lt;dd&gt;</code>):<ul><li><b>AFK</b> – Away from Keyboard, also gerade nicht am Gerät.</li><li><b>Noob</b> – Jemand, der ganz neu im Spiel ist.</li></ul>`,
    starter: `<h1>Gamer-Lexikon für Eltern</h1>
<dl>
  <dt>GG</dt>
  <dd>Good Game – sagt man nach einem fairen Spiel.</dd>
  <!-- Deine Begriffe hier drunter -->
</dl>
`,
    solution: `<h1>Gamer-Lexikon für Eltern</h1>
<dl>
  <dt>GG</dt>
  <dd>Good Game – sagt man nach einem fairen Spiel.</dd>
  <dt>AFK</dt>
  <dd>Away from Keyboard, also gerade nicht am Gerät.</dd>
  <dt>Noob</dt>
  <dd>Jemand, der ganz neu im Spiel ist.</dd>
</dl>`,
    hints: [
      `Ein Eintrag besteht aus zwei Zeilen: <code>&lt;dt&gt;AFK&lt;/dt&gt;</code> und darunter <code>&lt;dd&gt;Away from Keyboard …&lt;/dd&gt;</code>.`,
      `Schreib beide Einträge zwischen den GG-Eintrag und <code>&lt;/dl&gt;</code>, für Noob genauso wie für AFK.`
    ],
    alternatives: [
      `<h1>Gamer-Lexikon für Eltern</h1>
<DL>
  <DT>GG</DT>
  <DD>Good Game – sagt man nach einem fairen Spiel.</DD>

  <DT>AFK</DT>
  <DD>Away from Keyboard – gerade nicht am Gerät.</DD>

  <DT>Noob</DT>
  <DD>Jemand, der ganz neu im Spiel ist.</DD>
</DL>`
    ],
    wrong: [
      `<h1>Gamer-Lexikon für Eltern</h1>
<dl>
  <dt>GG</dt>
  <dd>Good Game – sagt man nach einem fairen Spiel.</dd>
  <dt>AFK</dt>
  <dt>Away from Keyboard, also gerade nicht am Gerät.</dt>
  <dt>Noob</dt>
  <dt>Jemand, der ganz neu im Spiel ist.</dt>
</dl>`
    ],
    checks: [
      { label: `Es gibt drei Begriffe &lt;dt&gt; in der &lt;dl&gt;`, test: h => h.$$('dl > dt').length >= 3 },
      { label: `„AFK“ ist ein Begriff`, test: h => h.$$('dt').some(e => e.textContent.trim().toLowerCase() === 'afk') },
      { label: `„Noob“ ist ein Begriff`, test: h => h.$$('dt').some(e => e.textContent.trim().toLowerCase() === 'noob') },
      { label: `Zu jedem Begriff gibt es eine Erklärung &lt;dd&gt;`, test: h => h.$$('dl > dd').length >= h.$$('dl > dt').length && h.$$('dl > dd').length >= 3 },
      { label: `Alle &lt;dt&gt; und &lt;dd&gt; werden geschlossen`, test: h => h.balanced('dt') && h.balanced('dd') && h.balanced('dl') }
    ],
    funFact: '„Noob“ kommt vom englischen „newbie“ (Neuling). Das Wort gibt es schon seit den frühen Internetforen der 90er.'
  }

]);
