window.LEVELS = (window.LEVELS || []).concat([

  /* ===================== WELT 9: Bilder & GIFs (81–90) ===================== */

  {
    id: 81,
    world: 9,
    type: 'lernen',
    xp: 10,
    title: 'Bilder und Pfade',
    intro: `Willkommen in Welt 9! Hier dreht sich alles um <b>Bilder und GIFs</b>. Zur Erinnerung: Ein Bild fügst du mit dem <b>Tag</b> <code>&lt;img&gt;</code> ein. Es braucht kein End-Tag, aber zwei <b>Attribute</b> (Zusatzinfos im Start-Tag):<ul><li><code>src</code> – wo das Bild liegt (der <b>Pfad</b>)</li><li><code>alt</code> – ein Ersatztext, falls das Bild nicht lädt</li></ul>Ein Pfad ist wie eine Wegbeschreibung: <code>bilder/katze.svg</code> heißt „Geh in den Ordner <b>bilder</b> und nimm dort die Datei <b>katze.svg</b>“. Der Schrägstrich <code>/</code> trennt Ordner und Dateiname. Achte genau auf die Schreibweise – auch Groß- und Kleinbuchstaben und die Endung (<code>.svg</code>, <code>.jpg</code>, <code>.png</code>, <code>.gif</code>) müssen stimmen.`,
    example: `<img src="bilder/katze.svg" alt="Eine Katze">`,
    task: `Füge unter dem Absatz zwei Bilder aus dem Ordner <code>bilder</code> ein:<ul><li>das Bild <code>berg.svg</code></li><li>das Bild <code>rakete.svg</code></li></ul>Jedes Bild bekommt einen passenden <code>alt</code>-Text, z. B. „Ein hoher Berg“.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Ausflug</title>
</head>
<body>
  <h1>Mein Ausflug</h1>
  <p>Erst waren wir in den Bergen, dann im Raumfahrt-Museum.</p>
  <!-- Deine zwei Bilder hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Ausflug</title>
</head>
<body>
  <h1>Mein Ausflug</h1>
  <p>Erst waren wir in den Bergen, dann im Raumfahrt-Museum.</p>
  <img src="bilder/berg.svg" alt="Ein hoher Berg">
  <img src="bilder/rakete.svg" alt="Eine Rakete im Museum">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Ausflug</title>
</head>
<body>
  <h1>Mein Ausflug</h1>
  <p>Erst waren wir in den Bergen, dann im Raumfahrt-Museum.</p>
  <IMG ALT='Rakete' SRC='bilder/rakete.svg'>
  <IMG ALT='Berge mit Schnee' SRC='bilder/berg.svg'>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Ausflug</title>
</head>
<body>
  <h1>Mein Ausflug</h1>
  <p>Erst waren wir in den Bergen, dann im Raumfahrt-Museum.</p>
  <img alt="Berg" src="./bilder/berg.svg" width="200">
  <img alt="Rakete" src="./bilder/rakete.svg" width="200">
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Ausflug</title>
</head>
<body>
  <h1>Mein Ausflug</h1>
  <p>Erst waren wir in den Bergen, dann im Raumfahrt-Museum.</p>
  <img src="berg.svg" alt="Ein hoher Berg">
  <img src="rakete.svg" alt="Eine Rakete">
</body>
</html>
`
    ],
    hints: [
      'Ein Bild sieht so aus: <code>&lt;img src="ORDNER/DATEI" alt="Beschreibung"&gt;</code>. Der Ordner heißt <code>bilder</code>.',
      'Fast die Lösung: <code>&lt;img src="bilder/berg.svg" alt="Ein hoher Berg"&gt;</code> – und genauso mit <code>rakete.svg</code>.'
    ],
    checks: [
      { label: 'Es gibt ein Bild mit <code>src="bilder/berg.svg"</code>', test: h => h.$$('img').some(i => /^(\.\/)?bilder\/berg\.svg$/.test((i.getAttribute('src') || '').trim())) },
      { label: 'Es gibt ein Bild mit <code>src="bilder/rakete.svg"</code>', test: h => h.$$('img').some(i => /^(\.\/)?bilder\/rakete\.svg$/.test((i.getAttribute('src') || '').trim())) },
      { label: 'Jedes Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) }
    ],
    funFact: 'Der Schrägstrich in Pfaden stammt aus dem Betriebssystem Unix von 1969. Windows benutzt auf der Festplatte zwar den umgekehrten Schrägstrich \\, im Web gilt aber immer der normale /.'
  },

  {
    id: 82,
    world: 9,
    type: 'lernen',
    xp: 10,
    title: 'GIFs – Bilder, die sich bewegen',
    intro: `Ein <b>GIF</b> ist ein Bildformat, das aus mehreren Einzelbildern bestehen kann. Die werden schnell hintereinander gezeigt – wie bei einem Daumenkino. Das Beste: Für HTML ist ein GIF einfach ein Bild! Du fügst es <b>genauso</b> mit <code>&lt;img&gt;</code> ein. Nur die Endung ist <code>.gif</code>.<br>Diese GIFs sind schon in der App: <code>katze-winkt.gif</code>, <code>hund-wedelt.gif</code>, <code>rakete-fliegt.gif</code>, <code>ball.gif</code>, <code>stern.gif</code>, <code>herz.gif</code> – alle im Ordner <code>bilder</code>. Tipp: Über den Knopf <b>„Bilder“</b> unten links kannst du sie dir ansehen und mit „Einfügen“ direkt in den Code setzen.`,
    example: `<img src="bilder/ball.gif" alt="Ein hüpfender Ball">`,
    task: `Füge zwei GIFs ein:<ul><li>das GIF <code>bilder/katze-winkt.gif</code></li><li>ein zweites GIF deiner Wahl aus der Liste oben</li></ul>Beide bekommen einen <code>alt</code>-Text.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>GIF-Zoo</title>
</head>
<body>
  <h1>Hallo aus dem GIF-Zoo</h1>
  <p>Hier bewegt sich alles!</p>
  <!-- Deine zwei GIFs hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>GIF-Zoo</title>
</head>
<body>
  <h1>Hallo aus dem GIF-Zoo</h1>
  <p>Hier bewegt sich alles!</p>
  <img src="bilder/katze-winkt.gif" alt="Eine Katze winkt">
  <img src="bilder/hund-wedelt.gif" alt="Ein Hund wedelt mit dem Schwanz">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>GIF-Zoo</title>
</head>
<body>
  <h1>Hallo aus dem GIF-Zoo</h1>
  <p>Hier bewegt sich alles!</p>
  <IMG SRC='bilder/stern.gif' ALT='Funkelnder Stern'>
  <IMG SRC='bilder/katze-winkt.gif' ALT='Winkende Katze'>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>GIF-Zoo</title>
</head>
<body>
  <h1>Hallo aus dem GIF-Zoo</h1>
  <p>Hier bewegt sich alles!</p>
  <img alt="Katze sagt Hallo" src="bilder/katze-winkt.gif" width="150">
  <img alt="Rakete startet" src="bilder/rakete-fliegt.gif" width="150">
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>GIF-Zoo</title>
</head>
<body>
  <h1>Hallo aus dem GIF-Zoo</h1>
  <p>Hier bewegt sich alles!</p>
  <img src="bilder/katze.svg" alt="Eine Katze">
  <img src="bilder/ball.gif" alt="Ein Ball">
</body>
</html>
`
    ],
    hints: [
      'Ein GIF fügst du genau wie ein Bild ein – nur mit der Endung <code>.gif</code>.',
      'Fast die Lösung: <code>&lt;img src="bilder/katze-winkt.gif" alt="Eine Katze winkt"&gt;</code> und z. B. <code>&lt;img src="bilder/ball.gif" alt="Ein hüpfender Ball"&gt;</code>'
    ],
    checks: [
      { label: 'Das GIF <code>bilder/katze-winkt.gif</code> ist eingefügt', test: h => h.$$('img').some(i => /^(\.\/)?bilder\/katze-winkt\.gif$/.test((i.getAttribute('src') || '').trim())) },
      { label: 'Es gibt mindestens zwei GIFs (Endung .gif)', test: h => h.$$('img').filter(i => /\.gif$/i.test((i.getAttribute('src') || '').trim())).length >= 2 },
      { label: 'Jedes Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) }
    ],
    funFact: 'Das GIF-Format wurde 1987 erfunden. Sein Erfinder Steve Wilhite sagte, man spricht es „Dschiff“ aus – die meisten sagen trotzdem „Giff“.'
  },

  {
    id: 83,
    world: 9,
    type: 'lernen',
    xp: 15,
    title: 'Bilder aus dem Internet',
    intro: `Du kannst auch Bilder einbauen, die irgendwo im Internet liegen. Dann steht in <code>src</code> keine Ordner-Angabe, sondern die komplette <b>Internetadresse</b> des Bildes. So kommst du dran:<ul><li>Such im Browser ein Bild (z. B. auf Wikipedia).</li><li><b>Rechtsklick</b> auf das Bild → <b>„Bildadresse kopieren“</b>.</li><li>Im Editor bei <code>src="…"</code> einfügen (Strg+V).</li></ul>Die Adresse beginnt mit <code>https://</code> und endet oft mit <code>.jpg</code>, <code>.png</code> oder <code>.gif</code>. Wichtig: Das klappt nur mit Internet, und manche Seiten blockieren es. Nimm nicht „Link kopieren“ – das ist die Adresse der Seite, nicht des Bildes.`,
    example: `<img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Eine Katze">`,
    task: `Füge ein Bild aus dem Internet ein:<ul><li>Die Adresse in <code>src</code> beginnt mit <code>https://</code>.</li><li>Das Bild hat einen <code>alt</code>-Text.</li></ul>Kein Internet oder es klappt nicht? Dann nimm die Adresse aus dem Beispiel oben.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Tiere aus dem Netz</title>
</head>
<body>
  <h1>Tiere aus dem Netz</h1>
  <p>Dieses Bild habe ich im Internet gefunden:</p>
  <!-- Dein Bild aus dem Internet hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Tiere aus dem Netz</title>
</head>
<body>
  <h1>Tiere aus dem Netz</h1>
  <p>Dieses Bild habe ich im Internet gefunden:</p>
  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Eine getigerte Katze">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Tiere aus dem Netz</title>
</head>
<body>
  <h1>Tiere aus dem Netz</h1>
  <p>Dieses Bild habe ich im Internet gefunden:</p>
  <IMG ALT='Ein Würfel mit Farbverlauf' SRC='https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png'>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Tiere aus dem Netz</title>
</head>
<body>
  <h1>Tiere aus dem Netz</h1>
  <p>Dieses Bild habe ich im Internet gefunden:</p>
  <img alt="Katze" width="300" src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg">
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Tiere aus dem Netz</title>
</head>
<body>
  <h1>Tiere aus dem Netz</h1>
  <p>Dieses Bild habe ich im Internet gefunden:</p>
  <img src="upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Eine Katze">
</body>
</html>
`
    ],
    hints: [
      'Die Adresse muss vollständig sein – also mit <code>https://</code> am Anfang. Sonst sucht der Browser das Bild in einem Ordner auf deinem Computer.',
      'Fast die Lösung: <code>&lt;img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Eine Katze"&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt ein Bild, dessen <code>src</code> mit <code>https://</code> (oder <code>http://</code>) beginnt', test: h => h.$$('img').some(i => /^https?:\/\/\S+/i.test((i.getAttribute('src') || '').trim())) },
      { label: 'Das Internet-Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').some(i => /^https?:\/\//i.test((i.getAttribute('src') || '').trim()) && (i.getAttribute('alt') || '').trim().length > 0) }
    ],
    funFact: 'Wenn du ein Bild von einer fremden Seite direkt einbindest, lädt dein Browser es jedes Mal von deren Server. Das nennt man „Hotlinking“ – deshalb blockieren manche Seiten das.'
  },

  {
    id: 84,
    world: 9,
    type: 'lernen',
    xp: 15,
    title: 'Eigene Bilder hochladen',
    intro: `Du willst dein eigenes Foto oder GIF zeigen? Kein Problem:<ul><li>Klick unten links auf den Knopf <b>„Bilder“</b>.</li><li>Wähle <b>„Eigenes Bild hochladen“</b> und such die Datei auf deinem Computer aus. Du kannst sie auch in den Editor ziehen oder mit <b>Strg+V</b> einfügen.</li><li>Danach schreibst du – genau wie bei einer echten Website – einfach den <b>Dateinamen</b> in <code>src</code>, z. B. <code>urlaub.jpg</code>.</li></ul>Bei einer echten Website liegt das Bild als Datei direkt neben der <code>index.html</code>. Genau so speichert HTML-Quest dein Projekt auch als ZIP.<br>Tipp: Am besten Dateinamen ohne Leerzeichen und ohne ä, ö, ü – HTML-Quest benennt solche Dateien beim Hochladen automatisch um. Und lade keine Fotos von anderen Personen hoch, ohne sie vorher zu fragen.`,
    example: `<img src="urlaub.jpg" alt="Ich am Strand">`,
    task: `Lade ein eigenes Bild hoch und füge es unter der Überschrift ein (<code>src="DATEINAME.jpg"</code> – der Name steht unter „Bilder“). Gib ihm einen <code>alt</code>-Text. Schreib darunter einen <code>&lt;p&gt;</code>-Absatz, was auf dem Bild zu sehen ist (mindestens drei Wörter).<br>Du hast gerade kein eigenes Bild? Dann nimm ein mitgeliefertes, z. B. <code>bilder/hund.svg</code>.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Bild</title>
</head>
<body>
  <h1>Mein Bild</h1>
  <!-- Dein Bild hier, z. B. <img src="dateiname.jpg" alt="..."> -->

  <!-- Dein Absatz hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Bild</title>
</head>
<body>
  <h1>Mein Bild</h1>
  <img src="urlaub.jpg" alt="Ich am Strand in Italien">
  <p>Das bin ich im Sommerurlaub am Meer.</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Bild</title>
</head>
<body>
  <h1>Mein Bild</h1>
  <IMG ALT='Ein brauner Hund' SRC='bilder/hund.svg'>
  <P>Das ist mein Lieblingshund.</P>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Bild</title>
</head>
<body>
  <h1>Mein Bild</h1>
  <img alt="Mein Kater Leo schläft" width="300" src="meine-bilder/kater-leo.png">
  <p>Mein Kater Leo schläft auf dem Sofa.</p>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Bild</title>
</head>
<body>
  <h1>Mein Bild</h1>
  <img src="urlaub.jpg">
  <p>Das bin ich im Sommerurlaub am Meer.</p>
</body>
</html>
`
    ],
    hints: [
      'Der Knopf „Bilder“ ist unten links. Nach dem Hochladen steht dort der Dateiname, z. B. <code>urlaub.jpg</code> – genau den schreibst du in <code>src</code>.',
      'Fast die Lösung: <code>&lt;img src="urlaub.jpg" alt="Ich am Strand"&gt;</code> und darunter <code>&lt;p&gt;Das bin ich im Urlaub.&lt;/p&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt ein Bild mit einer Bildadresse in <code>src</code> (mit Dateiname)', test: h => h.$$('img').some(i => { const s = (i.getAttribute('src') || '').trim(); return s.length > 0 && !/\/$/.test(s) && !/\.\.\.$/.test(s); }) },
      { label: 'Das Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) },
      { label: 'Es gibt einen Absatz &lt;p&gt; mit mindestens drei Wörtern', test: h => h.$$('p').some(p => p.textContent.trim().split(/\s+/).filter(Boolean).length >= 3) }
    ],
    funFact: 'Ein Handyfoto ist oft über 4000 Pixel breit – viel breiter als jeder normale Bildschirm. Im nächsten Level lernst du, wie du es kleiner machst.'
  },

  {
    id: 85,
    world: 9,
    type: 'lernen',
    xp: 15,
    title: 'Bildgröße mit width',
    intro: `Bilder und GIFs haben ganz unterschiedliche Größen. Mit dem Attribut <code>width</code> legst du die <b>Breite in Pixeln</b> fest (ein Pixel ist ein winziger Bildpunkt auf dem Bildschirm). Der Trick: Gib <b>nur</b> <code>width</code> an! Dann rechnet der Browser die Höhe selbst aus, und das Bild bleibt im richtigen Verhältnis. Wenn du <code>width</code> und <code>height</code> gleichzeitig angibst und die Zahlen nicht passen, wird das Bild <b>verzerrt</b> – wie ein Foto, das man in die Länge zieht.`,
    example: `<img src="bilder/stern.gif" alt="Stern" width="150">`,
    task: `Die drei GIFs sind unterschiedlich groß, und der Ball ist zerquetscht. Mach sie alle gleich groß:<ul><li>Jedes Bild bekommt <code>width="150"</code>.</li><li>Lösche das <code>height</code>-Attribut beim Ball.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Reihe</title>
</head>
<body>
  <h1>Meine GIF-Reihe</h1>
  <img src="bilder/ball.gif" alt="Hüpfender Ball" width="300" height="80">
  <img src="bilder/stern.gif" alt="Funkelnder Stern">
  <img src="bilder/herz.gif" alt="Pochendes Herz" width="60">
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Reihe</title>
</head>
<body>
  <h1>Meine GIF-Reihe</h1>
  <img src="bilder/ball.gif" alt="Hüpfender Ball" width="150">
  <img src="bilder/stern.gif" alt="Funkelnder Stern" width="150">
  <img src="bilder/herz.gif" alt="Pochendes Herz" width="150">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Reihe</title>
</head>
<body>
  <h1>Meine GIF-Reihe</h1>
  <IMG WIDTH='150' SRC='bilder/ball.gif' ALT='Hüpfender Ball'>
  <IMG WIDTH='150' SRC='bilder/stern.gif' ALT='Funkelnder Stern'>
  <IMG WIDTH='150' SRC='bilder/herz.gif' ALT='Pochendes Herz'>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Reihe</title>
</head>
<body>
  <h1>Meine GIF-Reihe</h1>
  <img width="150" alt="Ball" src="bilder/ball.gif">
  <img width="150" alt="Stern" src="bilder/stern.gif">
  <img width="150" alt="Herz" src="bilder/herz.gif">
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Reihe</title>
</head>
<body>
  <h1>Meine GIF-Reihe</h1>
  <img src="bilder/ball.gif" alt="Hüpfender Ball" width="150" height="80">
  <img src="bilder/stern.gif" alt="Funkelnder Stern" width="150">
  <img src="bilder/herz.gif" alt="Pochendes Herz" width="150">
</body>
</html>
`
    ],
    hints: [
      'Schreib in jedes <code>&lt;img&gt;</code> das Attribut <code>width="150"</code> und lösch <code>height="80"</code> komplett.',
      'Fast die Lösung: <code>&lt;img src="bilder/ball.gif" alt="Hüpfender Ball" width="150"&gt;</code> – bei Stern und Herz genauso.'
    ],
    checks: [
      { label: 'Alle drei GIFs sind noch da', test: h => h.$$('img').filter(i => /\.gif$/i.test((i.getAttribute('src') || '').trim())).length >= 3 },
      { label: 'Jedes Bild hat <code>width="150"</code>', test: h => h.$$('img').length >= 3 && h.$$('img').every(i => parseInt(i.getAttribute('width'), 10) === 150) },
      { label: 'Kein Bild hat ein <code>height</code>-Attribut (nichts wird verzerrt)', test: h => h.$$('img').every(i => !i.hasAttribute('height')) }
    ],
    funFact: 'Ein Full-HD-Bildschirm ist 1920 Pixel breit und 1080 Pixel hoch – das sind über 2 Millionen Bildpunkte.'
  },

  {
    id: 86,
    world: 9,
    type: 'lernen',
    xp: 15,
    title: 'Bild und Text zusammen',
    intro: `Ein <code>&lt;img&gt;</code> verhält sich im Text wie ein sehr großer Buchstabe: Es steht einfach <b>in der Zeile</b>. Deshalb kannst du ein kleines Bild sogar mitten in einen Satz setzen. Soll das Bild lieber <b>unter</b> dem Text stehen, machst du vorher mit <code>&lt;br&gt;</code> einen Zeilenumbruch.<br>Neu ist das Attribut <code>title</code>: Sein Text erscheint als kleines Hinweisfenster (<b>Tooltip</b>), wenn man mit der Maus über das Bild fährt. Nicht verwechseln: <code>alt</code> ist der Ersatztext, wenn das Bild fehlt – <code>title</code> ist der Extra-Hinweis beim Drüberfahren.`,
    example: `<p>Ich <img src="bilder/stern.gif" alt="mag" width="25"> Sterne!</p>
<p>Schau mal:<br>
  <img src="bilder/berg.svg" alt="Berg" width="200" title="Die Zugspitze">
</p>`,
    task: `<ul><li>Setz im ersten Absatz zwischen „Ich“ und „Pizza!“ das GIF <code>bilder/herz.gif</code> mit <code>alt="liebe"</code> und <code>width="30"</code>.</li><li>Im zweiten Absatz: Mach nach dem Doppelpunkt ein <code>&lt;br&gt;</code> und setz dahinter das Bild <code>bilder/pizza.svg</code> (mit <code>alt</code> und <code>width="200"</code>).</li><li>Das Pizzabild bekommt <code>title="Mmmh, lecker!"</code>.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich <!-- Herz-GIF hier --> Pizza!</p>
  <p>Das ist meine Lieblingspizza: <!-- Zeilenumbruch und Pizzabild hier --></p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich <img src="bilder/herz.gif" alt="liebe" width="30"> Pizza!</p>
  <p>Das ist meine Lieblingspizza:<br>
    <img src="bilder/pizza.svg" alt="Eine Pizza mit Salami" width="200" title="Mmmh, lecker!">
  </p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <P>Ich <IMG ALT='liebe' WIDTH='30' SRC='bilder/herz.gif'> Pizza!</P>
  <P>Das ist meine Lieblingspizza:<BR><IMG TITLE='Mmmh, lecker!' SRC='bilder/pizza.svg' ALT='Pizza' WIDTH='200'></P>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich <img width="30" alt="liebe" src="bilder/herz.gif"> Pizza!</p>
  <p>Das ist meine Lieblingspizza: <br />
    <img title="mmmh, lecker" alt="Leckere Pizza" width="200" src="bilder/pizza.svg">
  </p>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Lieblingsessen</title>
</head>
<body>
  <h1>Mein Lieblingsessen</h1>
  <p>Ich <img src="bilder/herz.gif" alt="liebe" width="30"> Pizza!</p>
  <p>Das ist meine Lieblingspizza:<br>
    <img src="bilder/pizza.svg" alt="Mmmh, lecker!" width="200">
  </p>
</body>
</html>
`
    ],
    hints: [
      'Das Herz-GIF kommt direkt in den Satz: <code>Ich &lt;img …&gt; Pizza!</code>. Beim zweiten Absatz zuerst <code>&lt;br&gt;</code>, dann das <code>&lt;img&gt;</code> – beides noch vor <code>&lt;/p&gt;</code>.',
      'Fast die Lösung: <code>&lt;p&gt;Das ist meine Lieblingspizza:&lt;br&gt;&lt;img src="bilder/pizza.svg" alt="Pizza" width="200" title="Mmmh, lecker!"&gt;&lt;/p&gt;</code>'
    ],
    checks: [
      { label: 'Das Herz-GIF steht in einem Absatz &lt;p&gt;', test: h => h.$$('p img').some(i => /(^|\/)herz\.gif$/i.test((i.getAttribute('src') || '').trim())) },
      { label: 'Das Herz-GIF hat <code>alt</code> und <code>width="30"</code>', test: h => h.$$('img').some(i => /herz\.gif$/i.test((i.getAttribute('src') || '').trim()) && (i.getAttribute('alt') || '').trim().length > 0 && parseInt(i.getAttribute('width'), 10) === 30) },
      { label: 'Direkt vor dem Pizzabild steht ein &lt;br&gt;', test: h => h.$$('img').some(i => /pizza\.svg$/i.test((i.getAttribute('src') || '').trim()) && !!i.previousElementSibling && i.previousElementSibling.tagName === 'BR') },
      { label: 'Das Pizzabild hat <code>alt</code> und <code>width="200"</code>', test: h => h.$$('img').some(i => /pizza\.svg$/i.test((i.getAttribute('src') || '').trim()) && (i.getAttribute('alt') || '').trim().length > 0 && parseInt(i.getAttribute('width'), 10) === 200) },
      { label: 'Das Pizzabild hat den Tooltip <code>title="Mmmh, lecker!"</code>', test: h => h.$$('img').some(i => /pizza\.svg$/i.test((i.getAttribute('src') || '').trim()) && /lecker/i.test(i.getAttribute('title') || '')) }
    ],
    funFact: 'Auf dem Handy gibt es keine Maus zum Drüberfahren – deshalb sieht man dort den title-Tooltip meistens gar nicht. Wichtige Infos gehören also lieber in den normalen Text.'
  },

  {
    id: 87,
    world: 9,
    type: 'lernen',
    xp: 15,
    title: 'Rahmen und runde Ecken',
    intro: `Mit dem <code>style</code>-Attribut kannst du auch Bilder verschönern. Zwei neue CSS-Eigenschaften:<ul><li><code>border</code> – ein <b>Rahmen</b>. Er braucht drei Werte: Dicke, Linienart und Farbe, z. B. <code>border: 3px solid black;</code>. Linienarten: <code>solid</code> (durchgezogen), <code>dashed</code> (gestrichelt), <code>dotted</code> (gepunktet).</li><li><code>border-radius</code> – macht die <b>Ecken rund</b>, z. B. <code>border-radius: 12px;</code>. Mit <code>50%</code> wird ein quadratisches Bild sogar kreisrund.</li></ul>`,
    example: `<img src="bilder/rakete.svg" alt="Rakete" width="200" style="border: 4px dotted blue; border-radius: 20px;">`,
    task: `Gib den beiden Bildern ein <code>style</code>-Attribut:<ul><li>Hund: <code>border: 3px solid black; border-radius: 12px;</code></li><li>Katze: <code>border: 5px dashed orange; border-radius: 50%;</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Porträts</title>
</head>
<body>
  <h1>Haustier-Porträts</h1>
  <img src="bilder/hund.svg" alt="Ein Hund" width="200">
  <img src="bilder/katze.svg" alt="Eine Katze" width="200">
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Porträts</title>
</head>
<body>
  <h1>Haustier-Porträts</h1>
  <img src="bilder/hund.svg" alt="Ein Hund" width="200" style="border: 3px solid black; border-radius: 12px;">
  <img src="bilder/katze.svg" alt="Eine Katze" width="200" style="border: 5px dashed orange; border-radius: 50%;">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Porträts</title>
</head>
<body>
  <h1>Haustier-Porträts</h1>
  <IMG STYLE='border-radius:12px; border:solid 3px black' SRC='bilder/hund.svg' ALT='Ein Hund' WIDTH='200'>
  <IMG STYLE='border-radius:50%; border:orange dashed 5px' SRC='bilder/katze.svg' ALT='Eine Katze' WIDTH='200'>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Porträts</title>
</head>
<body>
  <h1>Haustier-Porträts</h1>
  <img style="border: 3px solid #000000; border-radius: 12px;" src="bilder/hund.svg" alt="Ein Hund" width="200">
  <img style="border: 5px dashed orange; border-radius: 50%;" src="bilder/katze.svg" alt="Eine Katze" width="200">
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Porträts</title>
</head>
<body>
  <h1>Haustier-Porträts</h1>
  <img src="bilder/hund.svg" alt="Ein Hund" width="200" style="border: 3px black; border-radius: 12px;">
  <img src="bilder/katze.svg" alt="Eine Katze" width="200" style="border: 5px dashed orange; border-radius: 50%;">
</body>
</html>
`
    ],
    hints: [
      'Das <code>style</code>-Attribut kommt in das <code>&lt;img&gt;</code>-Tag, z. B. <code>style="border: …; border-radius: …;"</code>. Vergiss die Linienart (<code>solid</code> oder <code>dashed</code>) nicht – ohne sie gibt es keinen Rahmen.',
      'Fast die Lösung für den Hund: <code>&lt;img src="bilder/hund.svg" alt="Ein Hund" width="200" style="border: 3px solid black; border-radius: 12px;"&gt;</code>'
    ],
    checks: [
      { label: 'Hund: Rahmen 3px, durchgezogen (solid), schwarz', test: h => h.css('img[src$="hund.svg"]', 'border-top-width') === '3px' && h.cssIs('img[src$="hund.svg"]', 'border-top-style', 'solid') && h.cssIs('img[src$="hund.svg"]', 'border-top-color', 'black') },
      { label: 'Hund: runde Ecken mit <code>border-radius: 12px</code>', test: h => h.css('img[src$="hund.svg"]', 'border-top-left-radius') === '12px' },
      { label: 'Katze: Rahmen 5px, gestrichelt (dashed), orange', test: h => h.css('img[src$="katze.svg"]', 'border-top-width') === '5px' && h.cssIs('img[src$="katze.svg"]', 'border-top-style', 'dashed') && h.cssIs('img[src$="katze.svg"]', 'border-top-color', 'orange') },
      { label: 'Katze: kreisrund mit <code>border-radius: 50%</code>', test: h => h.cssIs('img[src$="katze.svg"]', 'border-top-left-radius', '50%') }
    ],
    funFact: 'Bevor es border-radius gab, mussten Webdesigner für jede runde Ecke ein eigenes kleines Bild basteln und in die Ecke kleben.'
  },

  {
    id: 88,
    world: 9,
    type: 'fehler',
    xp: 20,
    title: 'Fehlersuche: Kaputte Bilder',
    intro: `Wenn ein Bild nicht erscheint, siehst du nur ein kleines Symbol oder den <code>alt</code>-Text. Typische Gründe:<ul><li><b>Tippfehler im Pfad</b> oder falsche Endung, z. B. <code>.jpg</code> statt <code>.gif</code></li><li><code>scr</code> statt <code>src</code> – der Browser kennt <code>scr</code> nicht</li><li>ein <b>fehlendes Anführungszeichen</b> – dann „verschluckt“ <code>src</code> den Rest, auch den <code>alt</code>-Text</li></ul>`,
    example: '',
    task: `In dieser GIF-Sammlung stecken <b>3 Fehler</b> – bei jedem Bild einer. Finde und behebe sie, sodass alle drei GIFs richtig angezeigt werden und jedes einen <code>alt</code>-Text hat. Die Dateien heißen <code>hund-wedelt.gif</code>, <code>rakete-fliegt.gif</code> und <code>katze-winkt.gif</code>.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Sammlung</title>
</head>
<body>
  <h1>Meine GIF-Sammlung</h1>
  <p>Meine drei Lieblings-GIFs:</p>
  <img scr="bilder/hund-wedelt.gif" alt="Hund wedelt mit dem Schwanz" width="150">
  <img src="bilder/rakete-fliegt.jpg" alt="Eine Rakete fliegt" width="150">
  <img src="bilder/katze-winkt.gif alt="Eine Katze winkt" width="150">
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Sammlung</title>
</head>
<body>
  <h1>Meine GIF-Sammlung</h1>
  <p>Meine drei Lieblings-GIFs:</p>
  <img src="bilder/hund-wedelt.gif" alt="Hund wedelt mit dem Schwanz" width="150">
  <img src="bilder/rakete-fliegt.gif" alt="Eine Rakete fliegt" width="150">
  <img src="bilder/katze-winkt.gif" alt="Eine Katze winkt" width="150">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Sammlung</title>
</head>
<body>
  <h1>Meine GIF-Sammlung</h1>
  <p>Meine drei Lieblings-GIFs:</p>
  <IMG SRC='bilder/hund-wedelt.gif' ALT='Hund wedelt mit dem Schwanz' WIDTH='150'>
  <IMG SRC='bilder/rakete-fliegt.gif' ALT='Eine Rakete fliegt' WIDTH='150'>
  <IMG SRC='bilder/katze-winkt.gif' ALT='Eine Katze winkt' WIDTH='150'>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Sammlung</title>
</head>
<body>
  <h1>Meine GIF-Sammlung</h1>
  <p>Meine drei Lieblings-GIFs:</p>
  <img scr="bilder/hund-wedelt.gif" alt="Hund wedelt mit dem Schwanz" width="150">
  <img src="bilder/rakete-fliegt.gif" alt="Eine Rakete fliegt" width="150">
  <img src="bilder/katze-winkt.gif" alt="Eine Katze winkt" width="150">
</body>
</html>
`
    ],
    hints: [
      'Schau dir jedes <code>&lt;img&gt;</code> Buchstabe für Buchstabe an: Heißt das Attribut wirklich <code>src</code>? Stimmt die Endung? Hat jeder Wert ein Anführungszeichen am Anfang <b>und</b> am Ende?',
      'Die Fehler: <code>scr</code> → <code>src</code>, <code>rakete-fliegt.jpg</code> → <code>rakete-fliegt.gif</code> und nach <code>katze-winkt.gif</code> fehlt das schließende <code>"</code>.'
    ],
    checks: [
      { label: 'Kein <code>scr</code> mehr: Das Hunde-GIF hat ein richtiges <code>src</code>', test: h => !h.raw(/\sscr\s*=/i) && h.$$('img').some(i => /^(\.\/)?bilder\/hund-wedelt\.gif$/.test((i.getAttribute('src') || '').trim())) },
      { label: 'Die Rakete hat die richtige Endung: <code>bilder/rakete-fliegt.gif</code>', test: h => h.$$('img').some(i => /^(\.\/)?bilder\/rakete-fliegt\.gif$/.test((i.getAttribute('src') || '').trim())) },
      { label: 'Beim Katzen-GIF ist das Anführungszeichen wieder da: <code>src="bilder/katze-winkt.gif"</code>', test: h => h.$$('img').some(i => /^(\.\/)?bilder\/katze-winkt\.gif$/.test((i.getAttribute('src') || '').trim())) },
      { label: 'Es sind drei Bilder und jedes hat einen <code>alt</code>-Text', test: h => h.$$('img').length >= 3 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) }
    ],
    funFact: 'Wenn ein Bild nicht lädt, kannst du im Browser mit Rechtsklick → „Untersuchen“ nachsehen, welche Adresse er gesucht hat. So finden auch Profis ihre Tippfehler.'
  },

  {
    id: 89,
    world: 9,
    type: 'verbessern',
    xp: 20,
    title: 'Bildrechte und gute alt-Texte',
    intro: `Diese Seite funktioniert – ist aber nicht fair und nicht barrierefrei.<ul><li><b>Bildrechte:</b> Fast jedes Bild im Internet gehört jemandem. Wenn du ein fremdes Bild benutzt, gib die <b>Quelle</b> an – am besten als Bildunterschrift mit <code>&lt;figure&gt;</code> und <code>&lt;figcaption&gt;</code>. Gut geeignet sind Bilder von Wikimedia Commons, die man mit Quellenangabe frei nutzen darf.</li><li><b>alt-Texte:</b> Blinde Menschen lassen sich Webseiten von einem <b>Screenreader</b> vorlesen. Der liest den <code>alt</code>-Text vor. „bild1“ hilft niemandem – beschreib kurz, was zu sehen ist.</li></ul>`,
    example: `<figure>
  <img src="https://upload.wikimedia.org/…/Bild.jpg" alt="Ein Leuchtturm am Meer">
  <figcaption>Quelle: Wikimedia Commons</figcaption>
</figure>`,
    task: `Verbessere die Seite:<ul><li>Ersetze <code>alt="bild1"</code> und <code>alt="bild2"</code> durch Beschreibungen, was auf den Bildern zu sehen ist.</li><li>Pack das Katzenfoto aus dem Internet in ein <code>&lt;figure&gt;</code> mit einer <code>&lt;figcaption&gt;</code>, die mit <b>Quelle:</b> beginnt, z. B. „Quelle: Wikimedia Commons“.</li></ul>Das Bergbild stammt aus der App und braucht keine Quelle.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Tiere und Natur</title>
</head>
<body>
  <h1>Tiere und Natur</h1>
  <p>Mein Lieblingstier:</p>
  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="bild1">
  <p>Mein Lieblingsort:</p>
  <img src="bilder/berg.svg" alt="bild2">
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Tiere und Natur</title>
</head>
<body>
  <h1>Tiere und Natur</h1>
  <p>Mein Lieblingstier:</p>
  <figure>
    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Eine getigerte Katze schaut in die Kamera">
    <figcaption>Quelle: Wikimedia Commons</figcaption>
  </figure>
  <p>Mein Lieblingsort:</p>
  <img src="bilder/berg.svg" alt="Ein Berg mit Schnee auf dem Gipfel">
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Tiere und Natur</title>
</head>
<body>
  <h1>Tiere und Natur</h1>
  <p>Mein Lieblingstier:</p>
  <FIGURE>
    <FIGCAPTION>Quelle: upload.wikimedia.org (Wikimedia Commons)</FIGCAPTION>
    <IMG ALT='Katze mit grünen Augen' SRC='https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg'>
  </FIGURE>
  <p>Mein Lieblingsort:</p>
  <IMG ALT='Hohe Berge' SRC='bilder/berg.svg'>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Tiere und Natur</title>
</head>
<body>
  <h1>Tiere und Natur</h1>
  <p>Mein Lieblingstier:</p>
  <figure>
    <img alt="Getigerte Katze" src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg">
    <figcaption>Eine Katze. quelle: Wikimedia Commons</figcaption>
  </figure>
  <p>Mein Lieblingsort:</p>
  <figure>
    <img alt="Berglandschaft" src="bilder/berg.svg">
    <figcaption>Die Berge</figcaption>
  </figure>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Tiere und Natur</title>
</head>
<body>
  <h1>Tiere und Natur</h1>
  <p>Mein Lieblingstier:</p>
  <figure>
    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="bild1">
    <figcaption>Quelle: Wikimedia Commons</figcaption>
  </figure>
  <p>Mein Lieblingsort:</p>
  <img src="bilder/berg.svg" alt="bild2">
</body>
</html>
`
    ],
    hints: [
      'Ein guter <code>alt</code>-Text beantwortet die Frage: „Was würde ich jemandem am Telefon über das Bild erzählen?“ Für die Quelle: <code>&lt;figure&gt;</code> um das Bild, darin <code>&lt;figcaption&gt;Quelle: …&lt;/figcaption&gt;</code>.',
      'Fast die Lösung: <code>&lt;figure&gt;&lt;img src="https://…Cat03.jpg" alt="Eine getigerte Katze"&gt;&lt;figcaption&gt;Quelle: Wikimedia Commons&lt;/figcaption&gt;&lt;/figure&gt;</code> und beim Berg z. B. <code>alt="Ein Berg mit Schnee"</code>.'
    ],
    checks: [
      { label: 'Kein <code>alt</code>-Text heißt mehr „bild1“, „bild2“ o. Ä.', test: h => h.$$('img').length >= 2 && h.$$('img').every(i => !/^\s*(bild|foto|image|img|picture|pic|grafik)\s*\d*\s*$/i.test(i.getAttribute('alt') || '')) },
      { label: 'Jeder <code>alt</code>-Text beschreibt das Bild (mindestens 5 Zeichen)', test: h => h.$$('img').length >= 2 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length >= 5) },
      { label: 'Das Internet-Bild steht in einem &lt;figure&gt;', test: h => h.$$('figure img').some(i => /^https?:\/\//i.test((i.getAttribute('src') || '').trim())) },
      { label: 'Die &lt;figcaption&gt; nennt die Quelle („Quelle: …“)', test: h => h.$$('figure').some(f => { const i = f.querySelector('img'); const c = f.querySelector('figcaption'); return !!i && !!c && /^https?:\/\//i.test((i.getAttribute('src') || '').trim()) && /quelle\s*:\s*\S{2,}/i.test(c.textContent); }) }
    ],
    funFact: 'Das alt-Attribut gibt es schon seit 1995. Auch Suchmaschinen lesen alt-Texte – so finden sie heraus, was auf einem Bild zu sehen ist.'
  },

  {
    id: 90,
    world: 9,
    type: 'projekt',
    xp: 50,
    title: 'BOSS: Deine GIF-Galerie',
    intro: `Boss-Level! Du kannst jetzt Bilder aus dem Ordner, aus dem Internet und eigene Fotos einbauen, GIFs zeigen, die Größe ändern, Rahmen setzen und Quellen angeben. Bau daraus deine eigene <b>Galerie</b> oder <b>Meme-Seite</b> – das Thema bestimmst du: Tiere, Essen, Sport, Games oder einfach lustige GIFs.`,
    example: '',
    task: `Bau deine Galerie im Grundgerüst:<ul><li>eine <code>&lt;h1&gt;</code> mit einem Titel</li><li>einen kurzen <code>&lt;p&gt;</code>-Text, worum es geht</li><li>mindestens <b>drei</b> Bilder oder GIFs, davon mindestens <b>ein GIF</b></li><li>jedes Bild in einem eigenen <code>&lt;figure&gt;</code> mit <code>&lt;figcaption&gt;</code></li><li>jedes Bild mit <code>alt</code>-Text</li><li>einen Link <code>&lt;a href="…"&gt;</code>, z. B. zu einer Seite mit mehr Bildern</li></ul>Extra (freiwillig): <code>width</code>, ein Rahmen mit <code>style</code> oder ein Bild aus dem Internet mit „Quelle: …“.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Galerie</title>
</head>
<body>
  <!-- Deine Überschrift und dein Text hier -->

  <!-- Deine Bilder hier: jedes in <figure> mit <figcaption> -->

  <!-- Dein Link hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Galerie</title>
</head>
<body>
  <h1>Meine GIF-Galerie</h1>
  <p>Hier sammle ich meine Lieblingsbilder und GIFs rund um Tiere und den Weltraum.</p>

  <figure>
    <img src="bilder/katze-winkt.gif" alt="Eine Katze winkt fröhlich" width="150">
    <figcaption>Die Katze sagt Hallo!</figcaption>
  </figure>

  <figure>
    <img src="bilder/hund-wedelt.gif" alt="Ein Hund wedelt mit dem Schwanz" width="150">
    <figcaption>Wenn es Leckerlis gibt</figcaption>
  </figure>

  <figure>
    <img src="bilder/rakete.svg" alt="Eine rote Rakete" width="150" style="border: 3px solid black; border-radius: 12px;">
    <figcaption>Ab ins All</figcaption>
  </figure>

  <p>Mehr Bilder findest du bei <a href="https://commons.wikimedia.org" target="_blank">Wikimedia Commons</a>.</p>
</body>
</html>
`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meme-Seite</title>
</head>
<body>
  <H1>Meine Meme-Seite</H1>
  <P>Die besten Bilder der Woche.</P>
  <FIGURE><IMG ALT='Stern funkelt' SRC='bilder/stern.gif'><FIGCAPTION>Ich nach der Mathearbeit</FIGCAPTION></FIGURE>
  <FIGURE><IMG ALT='Pizza' SRC='bilder/pizza.svg'><FIGCAPTION>Freitag in der Mensa</FIGCAPTION></FIGURE>
  <FIGURE>
    <IMG ALT='Getigerte Katze' SRC='https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg'>
    <FIGCAPTION>Montagmorgen. Quelle: Wikimedia Commons</FIGCAPTION>
  </FIGURE>
  <A HREF='#top'>Nach oben</A>
</body>
</html>
`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Galerie</title>
</head>
<body>
  <h1>Sport-GIFs</h1>
  <p>Bewegung muss sein!</p>
  <figure>
    <figcaption>Der Ball ist rund</figcaption>
    <img alt="Ein hüpfender Ball" width="120" src="bilder/ball.gif">
  </figure>
  <figure>
    <figcaption>Volle Liebe fürs Team</figcaption>
    <img alt="Ein pochendes Herz" width="120" src="bilder/herz.gif">
  </figure>
  <figure>
    <figcaption>Mein Trikotfoto</figcaption>
    <img alt="Ich im Trikot" width="120" src="meine-bilder/trikot.jpg">
  </figure>
  <a href="https://www.sportschau.de">Zur Sportschau</a>
</body>
</html>
`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine GIF-Galerie</title>
</head>
<body>
  <h1>Meine GIF-Galerie</h1>
  <p>Hier sammle ich meine Lieblings-GIFs.</p>
  <figure>
    <img src="bilder/katze-winkt.gif" alt="Eine Katze winkt">
    <figcaption>Hallo!</figcaption>
  </figure>
  <img src="bilder/hund-wedelt.gif" alt="Ein Hund wedelt">
  <img src="bilder/ball.gif">
  <a href="https://commons.wikimedia.org">Mehr Bilder</a>
</body>
</html>
`
    ],
    hints: [
      'So sieht ein Galerie-Bild aus: <code>&lt;figure&gt;&lt;img src="bilder/katze-winkt.gif" alt="Eine Katze winkt"&gt;&lt;figcaption&gt;Hallo!&lt;/figcaption&gt;&lt;/figure&gt;</code> – davon brauchst du drei.',
      'Checkliste: <code>&lt;h1&gt;</code>, <code>&lt;p&gt;</code>, 3× <code>&lt;figure&gt;</code> mit <code>&lt;img … alt="…"&gt;</code> und <code>&lt;figcaption&gt;</code> (mindestens ein <code>.gif</code>), dazu <code>&lt;a href="https://commons.wikimedia.org"&gt;Mehr Bilder&lt;/a&gt;</code>.'
    ],
    checks: [
      { label: 'Es gibt eine &lt;h1&gt;-Überschrift mit Text', test: h => h.text('h1').length > 0 },
      { label: 'Es gibt einen kurzen Text in einem &lt;p&gt;', test: h => h.$$('p').some(p => p.textContent.trim().length >= 5) },
      { label: 'Es gibt mindestens drei Bilder oder GIFs', test: h => h.$$('img').length >= 3 },
      { label: 'Mindestens ein Bild ist ein GIF (Endung .gif)', test: h => h.$$('img').some(i => /\.gif(\?.*)?$/i.test((i.getAttribute('src') || '').trim())) },
      { label: 'Jedes Bild hat einen <code>alt</code>-Text', test: h => h.$$('img').length > 0 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) },
      { label: 'Jedes Bild steht in einem &lt;figure&gt;', test: h => h.$$('img').length > 0 && h.$$('img').every(i => !!i.closest('figure')) && h.balanced('figure') },
      { label: 'Mindestens drei &lt;figure&gt; haben eine &lt;figcaption&gt; mit Text', test: h => h.$$('figure').filter(f => { const c = f.querySelector('figcaption'); return !!c && c.textContent.trim().length > 0; }).length >= 3 },
      { label: 'Es gibt einen Link mit <code>href</code>', test: h => h.$$('a').some(a => (a.getAttribute('href') || '').trim().length > 0) }
    ],
    funFact: 'Das Wort „Meme“ hat sich der Biologe Richard Dawkins schon 1976 ausgedacht – lange bevor es das Internet für alle gab. Er meinte damit Ideen, die sich von Mensch zu Mensch verbreiten.'
  }
]);
