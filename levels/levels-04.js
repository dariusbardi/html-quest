window.LEVELS = (window.LEVELS || []).concat([

  /* ===================== WELT 8: CSS – Farbe ins Spiel (76–80) ===================== */

  {
    id: 76,
    world: 8,
    type: 'lernen',
    xp: 15,
    title: 'Neue Schriftart mit font-family',
    intro: `Mit <code>font-family</code> wählst du die <b>Schriftart</b>. Nicht jede Schrift ist auf jedem Gerät installiert. Deshalb schreibst du nach einem <b>Komma</b> eine Ersatzschrift dazu – wie ein Plan B:<ul><li><code>sans-serif</code> – schlichte Schrift ohne Füßchen (wie Arial oder Verdana)</li><li><code>serif</code> – Schrift mit Füßchen, wie in Büchern (wie Georgia)</li></ul>`,
    example: `body {
  font-family: Arial, sans-serif;
}`,
    task: `Schreib in den <code>&lt;style&gt;</code>-Bereich zwei Regeln:<ul><li><code>body</code> bekommt <code>font-family: Verdana, sans-serif;</code></li><li><code>h1</code> bekommt <code>font-family: Georgia, serif;</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
  <style>
    /* Dein CSS hier */
  </style>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich liebe Spaghetti Bolognese – am besten mit extra viel Käse.</p>
  <p>Und zum Nachtisch Schokopudding.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
  <style>
    body {
      font-family: Verdana, sans-serif;
    }
    h1 {
      font-family: Georgia, serif;
    }
  </style>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich liebe Spaghetti Bolognese – am besten mit extra viel Käse.</p>
  <p>Und zum Nachtisch Schokopudding.</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
  <style>
    body{font-family:"Verdana",sans-serif}
    h1{font-family:'Georgia',serif}
  </style>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich liebe Spaghetti Bolognese – am besten mit extra viel Käse.</p>
  <p>Und zum Nachtisch Schokopudding.</p>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
  <style>
    H1 { font-family: Georgia, serif; }
    BODY { font-family: verdana, sans-serif; }
  </style>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich liebe Spaghetti Bolognese – am besten mit extra viel Käse.</p>
  <p>Und zum Nachtisch Schokopudding.</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
  <style>
    body {
      font-family: Verdana sans-serif;
    }
    h1 {
      font-family: Georgia serif;
    }
  </style>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich liebe Spaghetti Bolognese – am besten mit extra viel Käse.</p>
  <p>Und zum Nachtisch Schokopudding.</p>
</body>
</html>`
    ],
    hints: [
      'Eine Regel sieht so aus: <code>body { font-family: ...; }</code> – Doppelpunkt nach der Eigenschaft, Semikolon am Ende.',
      'Fast die Lösung: <code>body { font-family: Verdana, sans-serif; }</code> und <code>h1 { font-family: Georgia, serif; }</code> – das Komma nicht vergessen.'
    ],
    checks: [
      { label: 'Die Absätze haben die Schriftart Verdana (über <code>body</code>)', test: h => h.css('p', 'font-family').split(',')[0].replace(/["']/g, '').trim().toLowerCase() === 'verdana' },
      { label: 'Nach einem Komma steht die Ersatzschrift <code>sans-serif</code>', test: h => h.css('p', 'font-family').split(',').map(s => s.replace(/["']/g, '').trim().toLowerCase()).slice(1).includes('sans-serif') },
      { label: 'Die &lt;h1&gt;-Überschrift hat die Schriftart Georgia', test: h => h.css('h1', 'font-family').split(',')[0].replace(/["']/g, '').trim().toLowerCase() === 'georgia' }
    ],
    funFact: 'Die Schrift „Comic Sans“ wurde 1994 für eine Sprechblase in einem Microsoft-Programm entworfen – heute ist sie eine der bekanntesten Schriften der Welt.'
  },

  {
    id: 77,
    world: 8,
    type: 'lernen',
    xp: 15,
    title: 'Ausrichten mit text-align',
    intro: `Mit <code>text-align</code> bestimmst du, wie Text <b>ausgerichtet</b> wird – wie die Knöpfe in Word:<ul><li><code>left</code> – linksbündig (Standard)</li><li><code>center</code> – zentriert</li><li><code>right</code> – rechtsbündig</li></ul>Achtung: Es heißt <code>center</code> (amerikanisch), nicht „centre“.`,
    example: `h1 {
  text-align: center;
}`,
    task: `Mach aus der Seite ein Gedicht-Layout:<ul><li><code>h1</code> → <code>text-align: center;</code></li><li><code>p</code> → <code>text-align: center;</code></li><li><code>footer</code> → <code>text-align: right;</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Montagsgedicht</title>
  <style>
    /* Dein CSS hier */
  </style>
</head>
<body>
  <h1>Montagmorgen</h1>
  <p>Der Wecker klingelt, viel zu früh,</p>
  <p>mein Bett und ich, wir lieben uns – und wie!</p>
  <p>Doch Mathe ruft, ich muss jetzt los,</p>
  <p>der Montag ist ein Kloß im Hals – ganz groß.</p>
  <footer>– Gedicht von Lina, 10b</footer>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Montagsgedicht</title>
  <style>
    h1 {
      text-align: center;
    }
    p {
      text-align: center;
    }
    footer {
      text-align: right;
    }
  </style>
</head>
<body>
  <h1>Montagmorgen</h1>
  <p>Der Wecker klingelt, viel zu früh,</p>
  <p>mein Bett und ich, wir lieben uns – und wie!</p>
  <p>Doch Mathe ruft, ich muss jetzt los,</p>
  <p>der Montag ist ein Kloß im Hals – ganz groß.</p>
  <footer>– Gedicht von Lina, 10b</footer>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Montagsgedicht</title>
  <style>
    h1{text-align:center}
    p{text-align:center}
    footer{text-align:right}
  </style>
</head>
<body>
  <h1>Montagmorgen</h1>
  <p>Der Wecker klingelt, viel zu früh,</p>
  <p>mein Bett und ich, wir lieben uns – und wie!</p>
  <p>Doch Mathe ruft, ich muss jetzt los,</p>
  <p>der Montag ist ein Kloß im Hals – ganz groß.</p>
  <footer>– Gedicht von Lina, 10b</footer>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Montagsgedicht</title>
  <style>
    H1, P {
      text-align: CENTER;
    }
    FOOTER { text-align: right; }
  </style>
</head>
<body>
  <h1>Montagmorgen</h1>
  <p>Der Wecker klingelt, viel zu früh,</p>
  <p>mein Bett und ich, wir lieben uns – und wie!</p>
  <p>Doch Mathe ruft, ich muss jetzt los,</p>
  <p>der Montag ist ein Kloß im Hals – ganz groß.</p>
  <footer>– Gedicht von Lina, 10b</footer>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Montagsgedicht</title>
  <style>
    h1 {
      text-align: centre;
    }
    p {
      text-align: centre;
    }
    footer {
      text-align: right;
    }
  </style>
</head>
<body>
  <h1>Montagmorgen</h1>
  <p>Der Wecker klingelt, viel zu früh,</p>
  <p>mein Bett und ich, wir lieben uns – und wie!</p>
  <p>Doch Mathe ruft, ich muss jetzt los,</p>
  <p>der Montag ist ein Kloß im Hals – ganz groß.</p>
  <footer>– Gedicht von Lina, 10b</footer>
</body>
</html>`
    ],
    hints: [
      'Du brauchst drei Regeln: eine für <code>h1</code>, eine für <code>p</code> und eine für <code>footer</code>.',
      'Zum Beispiel: <code>footer { text-align: right; }</code> – die anderen beiden mit <code>center</code>.'
    ],
    checks: [
      { label: 'Die &lt;h1&gt;-Überschrift ist zentriert', test: h => h.cssIs('h1', 'text-align', 'center') },
      { label: 'Alle Absätze &lt;p&gt; sind zentriert', test: h => h.$$('p').length > 0 && h.$$('p').every(p => h.doc.defaultView.getComputedStyle(p).textAlign === 'center') },
      { label: 'Der &lt;footer&gt; ist rechtsbündig', test: h => h.cssIs('footer', 'text-align', 'right') }
    ],
    funFact: 'Es gibt auch noch justify (Blocksatz). Den kennst du aus Zeitungen: Jede Zeile ist links und rechts bündig.'
  },

  {
    id: 78,
    world: 8,
    type: 'lernen',
    xp: 20,
    title: 'Klassen-Selektor: .dringend',
    intro: `<code>p { … }</code> gestaltet <b>alle</b> Absätze. Sollen nur einige anders aussehen, gibst du ihnen im HTML eine <b>Klasse</b>: <code>class="dringend"</code>. Im CSS schreibst du dann einen <b>Punkt</b> vor den Namen: <code>.dringend { … }</code>. Eine Klasse darfst du so oft verwenden, wie du willst.`,
    example: `<style>
  .lecker {
    color: green;
  }
</style>

<p class="lecker">Pizza</p>
<p>Rosenkohl</p>`,
    task: `Markiere die dringenden Hausaufgaben:<ul><li>Gib den Listenpunkten mit <b>Mathe</b> und <b>Englisch</b> die Klasse <code>dringend</code>.</li><li>Schreib im CSS eine Regel <code>.dringend</code> mit <code>color: red;</code> und <code>background-color: yellow;</code></li></ul>Kunst bleibt normal.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Hausaufgaben</title>
  <style>
    /* Dein CSS hier */
  </style>
</head>
<body>
  <h1>Meine Hausaufgaben</h1>
  <ul>
    <li>Mathe: Seite 42, Nummer 3 bis 7</li>
    <li>Kunst: Selbstporträt zu Ende malen</li>
    <li>Englisch: Vokabeln Unit 4 lernen</li>
  </ul>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Hausaufgaben</title>
  <style>
    .dringend {
      color: red;
      background-color: yellow;
    }
  </style>
</head>
<body>
  <h1>Meine Hausaufgaben</h1>
  <ul>
    <li class="dringend">Mathe: Seite 42, Nummer 3 bis 7</li>
    <li>Kunst: Selbstporträt zu Ende malen</li>
    <li class="dringend">Englisch: Vokabeln Unit 4 lernen</li>
  </ul>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Hausaufgaben</title>
  <style>
    .dringend{color:#ff0000;background-color:#ffff00}
  </style>
</head>
<body>
  <h1>Meine Hausaufgaben</h1>
  <ul>
    <li class='dringend'>Mathe: Seite 42, Nummer 3 bis 7</li>
    <li>Kunst: Selbstporträt zu Ende malen</li>
    <li class='dringend'>Englisch: Vokabeln Unit 4 lernen</li>
  </ul>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Hausaufgaben</title>
  <style>
    .dringend {
      background-color: Yellow;
      color: Red;
    }
  </style>
</head>
<body>
  <h1>Meine Hausaufgaben</h1>
  <UL>
    <LI CLASS="dringend">Mathe: Seite 42, Nummer 3 bis 7</LI>
    <LI>Kunst: Selbstporträt zu Ende malen</LI>
    <LI CLASS="dringend">Englisch: Vokabeln Unit 4 lernen</LI>
  </UL>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Hausaufgaben</title>
  <style>
    dringend {
      color: red;
      background-color: yellow;
    }
  </style>
</head>
<body>
  <h1>Meine Hausaufgaben</h1>
  <ul>
    <li class="dringend">Mathe: Seite 42, Nummer 3 bis 7</li>
    <li>Kunst: Selbstporträt zu Ende malen</li>
    <li class="dringend">Englisch: Vokabeln Unit 4 lernen</li>
  </ul>
</body>
</html>`
    ],
    hints: [
      'Im HTML: <code>&lt;li class="dringend"&gt;Mathe: ...&lt;/li&gt;</code>. Im CSS: Punkt vor den Namen.',
      'Die CSS-Regel: <code>.dringend { color: red; background-color: yellow; }</code>'
    ],
    checks: [
      { label: 'Der Mathe-Punkt hat die Klasse <code>dringend</code>', test: h => { const li = h.$$('li').find(e => /mathe/i.test(e.textContent)); return !!li && li.classList.contains('dringend'); } },
      { label: 'Der Englisch-Punkt hat die Klasse <code>dringend</code>', test: h => { const li = h.$$('li').find(e => /englisch/i.test(e.textContent)); return !!li && li.classList.contains('dringend'); } },
      { label: '<code>.dringend</code> hat rote Schrift', test: h => h.cssIs('.dringend', 'color', 'red') },
      { label: '<code>.dringend</code> hat einen gelben Hintergrund', test: h => h.cssIs('.dringend', 'background-color', 'yellow') },
      { label: 'Der Kunst-Punkt ist NICHT rot', test: h => { const li = h.$$('li').find(e => /kunst/i.test(e.textContent)); return !!li && !li.classList.contains('dringend') && h.doc.defaultView.getComputedStyle(li).color !== 'rgb(255, 0, 0)'; } }
    ],
    funFact: 'Ein Element darf sogar mehrere Klassen gleichzeitig haben – getrennt durch Leerzeichen: class="dringend gross".'
  },

  {
    id: 79,
    world: 8,
    type: 'lernen',
    xp: 20,
    title: 'ID-Selektor: #sieger',
    intro: `Eine <b>id</b> gibt es auf einer Seite nur <b>ein einziges Mal</b>. Im CSS sprichst du eine id mit einer <b>Raute</b> an: <code>#sieger { … }</code>. Merke dir:<ul><li><code>.klasse</code> (Punkt) → für viele Elemente</li><li><code>#id</code> (Raute) → für genau ein Element</li></ul>`,
    example: `<style>
  #mvp {
    color: blue;
  }
</style>

<p id="mvp">Bester Spieler: Tom</p>`,
    task: `Die Gewinnerin der Bestenliste soll glänzen:<ul><li>Gib dem Absatz mit <b>Mia</b> die id <code>sieger</code>.</li><li>Schreib eine CSS-Regel <code>#sieger</code> mit <code>color: gold;</code> und <code>font-size: 24px;</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Bestenliste</title>
  <style>
    body {
      background-color: black;
      color: white;
    }
    /* Dein CSS hier */
  </style>
</head>
<body>
  <h1>Highscores</h1>
  <p>Platz 1: Mia – 9.999 Punkte</p>
  <p>Platz 2: Jonas – 8.450 Punkte</p>
  <p>Platz 3: Aylin – 7.120 Punkte</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Bestenliste</title>
  <style>
    body {
      background-color: black;
      color: white;
    }
    #sieger {
      color: gold;
      font-size: 24px;
    }
  </style>
</head>
<body>
  <h1>Highscores</h1>
  <p id="sieger">Platz 1: Mia – 9.999 Punkte</p>
  <p>Platz 2: Jonas – 8.450 Punkte</p>
  <p>Platz 3: Aylin – 7.120 Punkte</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Bestenliste</title>
  <style>
    body {
      background-color: black;
      color: white;
    }
    #sieger{color:#ffd700;font-size:24px}
  </style>
</head>
<body>
  <h1>Highscores</h1>
  <p id='sieger'>Platz 1: Mia – 9.999 Punkte</p>
  <p>Platz 2: Jonas – 8.450 Punkte</p>
  <p>Platz 3: Aylin – 7.120 Punkte</p>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Bestenliste</title>
  <style>
    body {
      background-color: black;
      color: white;
    }
    #sieger {
      font-size: 24px;
      color: Gold;
    }
  </style>
</head>
<body>
  <h1>Highscores</h1>
  <P ID="sieger">Platz 1: Mia – 9.999 Punkte</P>
  <p>Platz 2: Jonas – 8.450 Punkte</p>
  <p>Platz 3: Aylin – 7.120 Punkte</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Bestenliste</title>
  <style>
    body {
      background-color: black;
      color: white;
    }
    .sieger {
      color: gold;
      font-size: 24px;
    }
  </style>
</head>
<body>
  <h1>Highscores</h1>
  <p id="sieger">Platz 1: Mia – 9.999 Punkte</p>
  <p>Platz 2: Jonas – 8.450 Punkte</p>
  <p>Platz 3: Aylin – 7.120 Punkte</p>
</body>
</html>`
    ],
    hints: [
      'Im HTML: <code>&lt;p id="sieger"&gt;</code>. Im CSS kommt eine Raute vor den Namen: <code>#sieger</code>.',
      'Die Regel: <code>#sieger { color: gold; font-size: 24px; }</code>'
    ],
    checks: [
      { label: 'Der Absatz mit Mia hat die id <code>sieger</code>', test: h => { const p = h.$$('p').find(e => /mia/i.test(e.textContent)); return !!p && p.id === 'sieger'; } },
      { label: 'Die id <code>sieger</code> kommt nur einmal vor', test: h => h.$$('[id="sieger"]').length === 1 },
      { label: 'Im CSS gibt es eine Regel <code>#sieger</code>', test: h => h.raw(/#sieger\s*\{/i) },
      { label: '<code>#sieger</code> ist goldfarben', test: h => h.cssIs('#sieger', 'color', 'gold') },
      { label: '<code>#sieger</code> hat die Schriftgröße 24px', test: h => h.cssIs('#sieger', 'font-size', '24px') }
    ],
    funFact: 'Eine id kann man auch als Sprungmarke benutzen: Ein Link auf „#sieger“ springt direkt zu Mia.'
  },

  {
    id: 80,
    world: 8,
    type: 'projekt',
    xp: 45,
    title: 'BOSS: Deine gestylte Visitenkarte',
    intro: `Boss-Level! Du kennst jetzt Farben, Hintergrund, Schriftgröße, Schriftart, Ausrichtung, Klassen und ids. Damit baust du jetzt eine <b>Visitenkarte</b> über dich.`,
    example: '',
    task: `Bau deine Visitenkarte:<ul><li>ein <code>&lt;div class="karte"&gt;</code>, darin:</li><li>eine <code>&lt;h1 id="name"&gt;</code> mit deinem Namen</li><li>mindestens zwei <code>&lt;p class="info"&gt;</code>, z. B. Hobby und Lieblingsfach</li></ul>Das CSS kommt in den <code>&lt;style&gt;</code>-Bereich (kein style-Attribut):<ul><li><code>.karte</code>: <code>background-color: lightblue;</code>, <code>text-align: center;</code>, <code>font-family: Verdana, sans-serif;</code></li><li><code>#name</code>: <code>color: darkblue;</code>, <code>font-size: 32px;</code></li><li><code>.info</code>: <code>color: gray;</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Visitenkarte</title>
  <style>
    /* Dein CSS hier: .karte, #name und .info */
  </style>
</head>
<body>
  <!-- Deine Visitenkarte hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Visitenkarte</title>
  <style>
    .karte {
      background-color: lightblue;
      text-align: center;
      font-family: Verdana, sans-serif;
    }
    #name {
      color: darkblue;
      font-size: 32px;
    }
    .info {
      color: gray;
    }
  </style>
</head>
<body>
  <div class="karte">
    <h1 id="name">Alex Beispiel</h1>
    <p class="info">Hobby: Basketball und Gitarre</p>
    <p class="info">Lieblingsfach: Informatik</p>
  </div>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Visitenkarte</title>
  <style>
    .karte{background-color:#add8e6;text-align:center;font-family:"Verdana",sans-serif}
    #name{color:#00008b;font-size:32px}
    .info{color:grey}
  </style>
</head>
<body>
  <div class='karte'>
    <h1 id='name'>Sam</h1>
    <p class='info'>Hobby: Zeichnen</p>
    <p class='info'>Lieblingsfach: Kunst</p>
    <p class='info'>Lieblingsessen: Pizza</p>
  </div>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Visitenkarte</title>
  <style>
    .info { color: Gray; }
    #name { font-size: 32px; color: DarkBlue; }
    .karte { font-family: Verdana, sans-serif; text-align: center; background-color: LightBlue; }
  </style>
</head>
<body>
  <DIV CLASS="karte">
    <H1 ID="name">Alex Beispiel</H1>
    <P CLASS="info">Hobby: Fußball</P>
    <P CLASS="info">Lieblingsfach: Sport</P>
  </DIV>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Visitenkarte</title>
  <style>
    .karte {
      background-color: lightblue;
      text-align: center;
      font-family: Verdana, sans-serif;
    }
    .name {
      color: darkblue;
      font-size: 32px;
    }
    .info {
      color: gray;
    }
  </style>
</head>
<body>
  <div class="karte">
    <h1 class="name">Alex Beispiel</h1>
    <p class="info">Hobby: Basketball und Gitarre</p>
    <p class="info">Lieblingsfach: Informatik</p>
  </div>
</body>
</html>`
    ],
    hints: [
      'Struktur: <code>&lt;div class="karte"&gt;</code> → darin <code>&lt;h1 id="name"&gt;...&lt;/h1&gt;</code> und zwei <code>&lt;p class="info"&gt;...&lt;/p&gt;</code>. Im CSS: Punkt für Klassen, Raute für die id.',
      'CSS: <code>.karte { background-color: lightblue; text-align: center; font-family: Verdana, sans-serif; }</code>, <code>#name { color: darkblue; font-size: 32px; }</code>, <code>.info { color: gray; }</code>'
    ],
    checks: [
      { label: 'Es gibt ein &lt;div&gt; mit der Klasse <code>karte</code>', test: h => !!h.$('div.karte') },
      { label: 'In der Karte steht eine &lt;h1&gt; mit id <code>name</code> und deinem Namen', test: h => !!h.$('.karte h1#name') && h.text('#name').length > 1 },
      { label: 'In der Karte gibt es mindestens zwei Absätze mit der Klasse <code>info</code>', test: h => h.$$('.karte p.info').length >= 2 },
      { label: '<code>.karte</code> hat den Hintergrund lightblue', test: h => h.cssIs('.karte', 'background-color', 'lightblue') },
      { label: '<code>.karte</code> ist zentriert und nutzt Verdana', test: h => h.cssIs('.karte', 'text-align', 'center') && h.css('.karte', 'font-family').toLowerCase().includes('verdana') },
      { label: '<code>#name</code> ist darkblue und 32px groß', test: h => h.cssIs('#name', 'color', 'darkblue') && h.cssIs('#name', 'font-size', '32px') },
      { label: '<code>.info</code> hat graue Schrift', test: h => h.cssIs('.info', 'color', 'gray') },
      { label: 'Das CSS steht im &lt;style&gt;-Bereich (kein style-Attribut)', test: h => !!h.$('head style') && !h.$('body [style]') }
    ],
    funFact: 'Visitenkarten gibt es schon seit dem 17. Jahrhundert – damals ließ man sie bei einem Besuch als „Ich war hier“-Zettel zurück.'
  },
]);
