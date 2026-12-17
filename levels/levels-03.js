window.LEVELS = (window.LEVELS || []).concat([
  // ───────────── Welt 6: Formulare ─────────────
  {
    id: 51,
    world: 6,
    type: 'lernen',
    xp: 10,
    title: 'Dein erstes Formular',
    intro: `Willkommen in <b>Welt 6: Formulare</b>! Formulare kennst du vom Login, von Umfragen oder Bestellungen. In HTML steht alles in einem Container <code>&lt;form&gt;</code> … <code>&lt;/form&gt;</code>. Darin sammelt ein <code>&lt;input&gt;</code> die Eingabe. Wichtig: <code>&lt;input&gt;</code> hat <b>kein End-Tag</b>. Die Zusatzangaben im Tag heißen <b>Attribute</b>: <code>type="text"</code> macht ein Textfeld, <code>name="…"</code> gibt dem Feld einen Namen.`,
    example: `<form>
  <input type="text" name="spiel">
</form>`,
    task: `Bau unter die Überschrift ein Formular <code>&lt;form&gt;&lt;/form&gt;</code>. Schreib darin ein Textfeld <code>&lt;input&gt;</code> mit <code>type="text"</code> und <code>name="vorname"</code>.`,
    starter: `<h1>Mein Steckbrief</h1>
<!-- Dein Formular hier drunter -->
`,
    solution: `<h1>Mein Steckbrief</h1>
<form>
  <input type="text" name="vorname">
</form>`,
    alternatives: [
      `<h1>Mein Steckbrief</h1>
<FORM>
  <INPUT TYPE='text' NAME='vorname'>
</FORM>`,
      `<h1>Mein Steckbrief</h1>
<form><input name="vorname" type="text"></form>`
    ],
    wrong: [
      `<h1>Mein Steckbrief</h1>
<form>
  <input type="text" name="vorname">
`
    ],
    hints: [
      'Erst den Container: <code>&lt;form&gt;</code> … <code>&lt;/form&gt;</code>. Das Textfeld kommt dazwischen.',
      'So sieht das Feld aus: <code>&lt;input type="text" name="vorname"&gt;</code> – ohne End-Tag.'
    ],
    checks: [
      { label: 'Es gibt ein Formular &lt;form&gt; … &lt;/form&gt;', test: h => !!h.$('form') && h.balanced('form') },
      { label: 'Im Formular steckt ein &lt;input&gt;', test: h => !!h.$('form input') },
      { label: 'Das Feld hat <code>type="text"</code>', test: h => h.$$('form input').some(i => (i.getAttribute('type') || '').trim().toLowerCase() === 'text') },
      { label: 'Das Feld hat <code>name="vorname"</code>', test: h => h.$$('form input').some(i => (i.getAttribute('name') || '').trim().toLowerCase() === 'vorname') }
    ],
    funFact: 'Jedes Mal, wenn du bei einer Suchmaschine etwas eintippst, benutzt du ein Formular mit einem einzigen Textfeld.'
  },
  {
    id: 52,
    world: 6,
    type: 'lernen',
    xp: 10,
    title: 'Beschriftung mit label',
    intro: `Ein Feld ohne Beschriftung ist ein Rätsel. Dafür gibt es <code>&lt;label&gt;</code>. So verbindest du Label und Feld: Das Label bekommt <code>for="…"</code>, das Feld bekommt <code>id="…"</code> – mit <b>genau demselben Wert</b>. Dann gilt: Klick auf den Text, und der Cursor springt ins Feld.`,
    example: `<label for="essen">Lieblingsessen:</label>
<input type="text" id="essen" name="essen">`,
    task: `Gib dem Textfeld <code>id="vorname"</code>. Schreib davor ein <code>&lt;label&gt;</code> mit dem Text <b>Vorname:</b> und <code>for="vorname"</code>.`,
    starter: `<form>
  <!-- Dein label hier hin -->
  <input type="text" name="vorname">
</form>
`,
    solution: `<form>
  <label for="vorname">Vorname:</label>
  <input type="text" id="vorname" name="vorname">
</form>`,
    alternatives: [
      `<form>
  <label for='vorname'>Vorname:</label>
  <input id='vorname' type='text' name='vorname'>
</form>`,
      `<FORM>
  <LABEL FOR="vorname">Vorname:</LABEL>
  <INPUT NAME="vorname" TYPE="text" ID="vorname">
</FORM>`
    ],
    wrong: [
      `<form>
  <label for="name">Vorname:</label>
  <input type="text" id="vorname" name="vorname">
</form>`
    ],
    hints: [
      'Das Feld braucht <code>id="vorname"</code>, das Label <code>for="vorname"</code>. Beide Werte müssen exakt gleich sein.',
      'Fast die Lösung: <code>&lt;label for="vorname"&gt;Vorname:&lt;/label&gt;</code> und dann <code>&lt;input type="text" id="vorname" name="vorname"&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt ein &lt;label&gt; … &lt;/label&gt;', test: h => !!h.$('label') && h.balanced('label') },
      { label: 'Das Label hat den Text „Vorname“', test: h => h.$$('label').some(l => l.textContent.toLowerCase().includes('vorname')) },
      { label: 'Das Textfeld hat <code>id="vorname"</code>', test: h => !!h.$('input#vorname') },
      { label: 'Das Label ist über <code>for="vorname"</code> mit dem Feld verbunden', test: h => h.$$('label').some(l => !!l.control && l.control.id === 'vorname') }
    ],
    funFact: 'Labels helfen auf dem Handy: Statt das kleine Feld zu treffen, kannst du einfach auf den Text tippen.'
  },
  {
    id: 53,
    world: 6,
    type: 'lernen',
    xp: 10,
    title: 'Grauer Beispieltext: placeholder',
    intro: `Mit dem Attribut <code>placeholder="…"</code> steht ein grauer Beispieltext im leeren Feld. Sobald du tippst, verschwindet er. Er zeigt, <b>was</b> man eintragen soll. Ein Label ersetzt er aber nicht – deshalb brauchst du beides.`,
    example: `<label for="stadt">Wohnort:</label>
<input type="text" id="stadt" name="stadt" placeholder="z. B. Hamburg">`,
    task: `<ul><li>Gib dem Feld <b>Lieblingsessen</b> das Attribut <code>placeholder="z. B. Pizza"</code>.</li><li>Bau darunter ein zweites Feld: ein <code>&lt;label for="spiel"&gt;</code> mit dem Text <b>Lieblingsspiel:</b> und ein Textfeld mit <code>id="spiel"</code> und einem Placeholder, z. B. <b>z. B. Minecraft</b>.</li></ul>`,
    starter: `<form>
  <label for="essen">Lieblingsessen:</label>
  <input type="text" id="essen" name="essen">
  <br>
  <!-- Hier kommt das Feld für dein Lieblingsspiel hin -->
</form>
`,
    solution: `<form>
  <label for="essen">Lieblingsessen:</label>
  <input type="text" id="essen" name="essen" placeholder="z. B. Pizza">
  <br>
  <label for="spiel">Lieblingsspiel:</label>
  <input type="text" id="spiel" name="spiel" placeholder="z. B. Minecraft">
</form>`,
    alternatives: [
      `<form>
  <label for='essen'>Lieblingsessen:</label>
  <input placeholder='z. B. Pizza' type='text' id='essen' name='essen'>
  <br>
  <label for='spiel'>Lieblingsspiel:</label>
  <input placeholder='z.B. Fortnite' id='spiel' type='text'>
</form>`,
      `<FORM>
  <LABEL FOR="essen">Lieblingsessen:</LABEL>
  <INPUT TYPE="text" ID="essen" NAME="essen" PLACEHOLDER="z. B. Pizza">
  <BR>
  <LABEL FOR="spiel">Lieblingsspiel:</LABEL>
  <INPUT TYPE="text" ID="spiel" NAME="spiel" PLACEHOLDER="z. B. Minecraft">
</FORM>`
    ],
    wrong: [
      `<form>
  <label for="essen">Lieblingsessen:</label>
  <input type="text" id="essen" name="essen" placeholder="z. B. Pizza">
  <br>
  <label for="spiele">Lieblingsspiel:</label>
  <input type="text" id="spiel" name="spiel" placeholder="z. B. Minecraft">
</form>`
    ],
    hints: [
      'Der Placeholder ist einfach ein weiteres Attribut im <code>&lt;input&gt;</code>-Tag: <code>placeholder="z. B. Pizza"</code>.',
      'Fürs zweite Feld: <code>&lt;label for="spiel"&gt;Lieblingsspiel:&lt;/label&gt;</code> und <code>&lt;input type="text" id="spiel" name="spiel" placeholder="z. B. Minecraft"&gt;</code>'
    ],
    checks: [
      { label: 'Das Essen-Feld hat den Placeholder „z. B. Pizza“', test: h => (h.attr('#essen', 'placeholder') || '').toLowerCase().includes('pizza') },
      { label: 'Es gibt ein Textfeld mit <code>id="spiel"</code>', test: h => !!h.$('input#spiel') },
      { label: 'Ein Label „Lieblingsspiel“ ist mit <code>for="spiel"</code> verbunden', test: h => h.$$('label').some(l => !!l.control && l.control.id === 'spiel' && l.textContent.toLowerCase().includes('spiel')) },
      { label: 'Das Spiel-Feld hat einen Placeholder', test: h => (h.attr('#spiel', 'placeholder') || '').trim().length > 0 }
    ]
  },
  {
    id: 54,
    world: 6,
    type: 'lernen',
    xp: 15,
    title: 'Besondere Feldtypen',
    intro: `Das Attribut <code>type</code> bestimmt, was für ein Feld es wird:<ul><li><code>type="email"</code> – für E-Mail-Adressen (mit @)</li><li><code>type="password"</code> – zeigt nur Punkte statt Buchstaben</li><li><code>type="number"</code> – nur Zahlen</li><li><code>type="date"</code> – mit Kalender</li></ul>Auf dem Handy erscheint dann sogar die passende Tastatur.`,
    example: `<label for="pw">Passwort:</label>
<input type="password" id="pw" name="pw">`,
    task: `Alle vier Felder sind gerade noch <code>type="text"</code>. Ändere die Typen: <b>E-Mail</b> → <code>email</code>, <b>Passwort</b> → <code>password</code>, <b>Alter</b> → <code>number</code>, <b>Geburtstag</b> → <code>date</code>.`,
    starter: `<h1>Gamer-Account erstellen</h1>
<form>
  <label for="mail">E-Mail:</label>
  <input type="text" id="mail" name="mail">
  <br>
  <label for="passwort">Passwort:</label>
  <input type="text" id="passwort" name="passwort">
  <br>
  <label for="alter">Alter:</label>
  <input type="text" id="alter" name="alter">
  <br>
  <label for="geburtstag">Geburtstag:</label>
  <input type="text" id="geburtstag" name="geburtstag">
</form>
`,
    solution: `<h1>Gamer-Account erstellen</h1>
<form>
  <label for="mail">E-Mail:</label>
  <input type="email" id="mail" name="mail">
  <br>
  <label for="passwort">Passwort:</label>
  <input type="password" id="passwort" name="passwort">
  <br>
  <label for="alter">Alter:</label>
  <input type="number" id="alter" name="alter">
  <br>
  <label for="geburtstag">Geburtstag:</label>
  <input type="date" id="geburtstag" name="geburtstag">
</form>`,
    alternatives: [
      `<h1>Gamer-Account erstellen</h1>
<form>
  <label for="mail">E-Mail:</label>
  <input type='email' id='mail' name='mail'>
  <br>
  <label for="passwort">Passwort:</label>
  <input id='passwort' type='password' name='passwort'>
  <br>
  <label for="alter">Alter:</label>
  <input id='alter' name='alter' type='number'>
  <br>
  <label for="geburtstag">Geburtstag:</label>
  <input type='date' id='geburtstag' name='geburtstag'>
</form>`,
      `<h1>Gamer-Account erstellen</h1>
<FORM>
  <LABEL FOR="mail">E-Mail:</LABEL>
  <INPUT TYPE="EMAIL" ID="mail" NAME="mail">
  <BR>
  <LABEL FOR="passwort">Passwort:</LABEL>
  <INPUT TYPE="PASSWORD" ID="passwort" NAME="passwort">
  <BR>
  <LABEL FOR="alter">Alter:</LABEL>
  <INPUT TYPE="NUMBER" ID="alter" NAME="alter">
  <BR>
  <LABEL FOR="geburtstag">Geburtstag:</LABEL>
  <INPUT TYPE="DATE" ID="geburtstag" NAME="geburtstag">
</FORM>`
    ],
    wrong: [
      `<h1>Gamer-Account erstellen</h1>
<form>
  <label for="mail">E-Mail:</label>
  <input type="e-mail" id="mail" name="mail">
  <br>
  <label for="passwort">Passwort:</label>
  <input type="passwort" id="passwort" name="passwort">
  <br>
  <label for="alter">Alter:</label>
  <input type="number" id="alter" name="alter">
  <br>
  <label for="geburtstag">Geburtstag:</label>
  <input type="date" id="geburtstag" name="geburtstag">
</form>`
    ],
    hints: [
      'Du musst nur das Wort hinter <code>type=</code> austauschen – der Rest bleibt gleich.',
      'Die vier Werte sind englisch: <code>email</code> (ohne Bindestrich), <code>password</code>, <code>number</code>, <code>date</code>.'
    ],
    checks: [
      { label: 'E-Mail-Feld hat <code>type="email"</code>', test: h => !!h.$('#mail') && h.$('#mail').type === 'email' },
      { label: 'Passwort-Feld hat <code>type="password"</code>', test: h => !!h.$('#passwort') && h.$('#passwort').type === 'password' },
      { label: 'Alter-Feld hat <code>type="number"</code>', test: h => !!h.$('#alter') && h.$('#alter').type === 'number' },
      { label: 'Geburtstag-Feld hat <code>type="date"</code>', test: h => !!h.$('#geburtstag') && h.$('#geburtstag').type === 'date' }
    ],
    funFact: 'Ein Passwortfeld versteckt die Buchstaben nur auf dem Bildschirm – gegen neugierige Blicke über die Schulter.'
  },
  {
    id: 55,
    world: 6,
    type: 'fehler',
    xp: 15,
    title: 'Fehlerjagd: Login kaputt',
    intro: `Das Login-Formular der Schul-App funktioniert nicht richtig. Bei Formularen reicht ein kleiner Tippfehler: im Tag-Namen, im <code>type</code> oder bei <code>for</code> und <code>id</code>. Denk dran: <code>for</code> und <code>id</code> müssen exakt gleich sein.`,
    example: '',
    task: `Im Code stecken <b>3 Fehler</b>. Finde und behebe sie. Schau dir genau an: die Tag-Namen, die <code>type</code>-Werte und die Paare aus <code>for</code> und <code>id</code>.`,
    starter: `<h1>Login</h1>
<from>
  <label for="mail">E-Mail:</label>
  <input type="emial" id="email" name="email">
  <br>
  <label for="pw">Passwort:</label>
  <input type="password" id="pw" name="pw">
</form>
`,
    solution: `<h1>Login</h1>
<form>
  <label for="email">E-Mail:</label>
  <input type="email" id="email" name="email">
  <br>
  <label for="pw">Passwort:</label>
  <input type="password" id="pw" name="pw">
</form>`,
    alternatives: [
      `<h1>Login</h1>
<form>
  <label for="mail">E-Mail:</label>
  <input type="email" id="mail" name="email">
  <br>
  <label for="pw">Passwort:</label>
  <input type="password" id="pw" name="pw">
</form>`,
      `<h1>Login</h1>
<FORM>
  <label for='email'>E-Mail:</label>
  <input type='email' id='email' name='email'>
  <br>
  <label for='pw'>Passwort:</label>
  <input type='password' id='pw' name='pw'>
</FORM>`
    ],
    wrong: [
      `<h1>Login</h1>
<form>
  <label for="mail">E-Mail:</label>
  <input type="email" id="email" name="email">
  <br>
  <label for="pw">Passwort:</label>
  <input type="password" id="pw" name="pw">
</form>`
    ],
    hints: [
      'Fehler 1 steckt gleich im zweiten Tag – lies es Buchstabe für Buchstabe. Fehler 2 ist ein Buchstabendreher im <code>type</code>.',
      'Richtig wäre: <code>&lt;form&gt;</code> statt <code>&lt;from&gt;</code>, <code>type="email"</code> statt <code>"emial"</code>, und beim ersten Label <code>for="email"</code> (passend zur id).'
    ],
    checks: [
      { label: 'Das Formular heißt richtig &lt;form&gt; und wird geschlossen', test: h => !h.raw(/<\/?from[\s>]/i) && h.balanced('form') && !!h.$('form') },
      { label: 'Das E-Mail-Feld hat <code>type="email"</code>', test: h => h.$$('input').some(i => i.type === 'email') },
      { label: 'Jedes Label ist mit einem Feld verbunden (for = id)', test: h => h.$$('label').length >= 2 && h.$$('label').every(l => !!l.control) },
      { label: 'Das Passwort-Feld ist noch da', test: h => h.$$('input').some(i => i.type === 'password') }
    ]
  },
  {
    id: 56,
    world: 6,
    type: 'lernen',
    xp: 15,
    title: 'Ankreuzen: Checkbox und Radio',
    intro: `Zum Ankreuzen gibt es zwei Typen:<ul><li><code>type="checkbox"</code> – ein Kästchen. Man darf <b>beliebig viele</b> ankreuzen.</li><li><code>type="radio"</code> – ein runder Knopf. Aus einer Gruppe darf man <b>nur einen</b> wählen.</li></ul>Radiobuttons gehören zu einer Gruppe, wenn sie den <b>gleichen <code>name</code></b> haben. Mit <code>value</code> legst du fest, was gespeichert wird. Das Label steht hier meist <b>hinter</b> dem Knopf.`,
    example: `<input type="radio" id="ja" name="antwort" value="ja">
<label for="ja">Ja</label>
<input type="radio" id="nein" name="antwort" value="nein">
<label for="nein">Nein</label>`,
    task: `Umfrage zur Klassenfahrt:<ul><li>Ergänze zwei Radiobuttons für <b>Hamburg</b> und <b>München</b> – beide mit <code>name="ziel"</code> und je einem Label (for/id).</li><li>Bau darunter eine Checkbox mit dem Label <b>Ich kann schwimmen</b>.</li></ul>`,
    starter: `<form>
  <p>Wohin soll die Klassenfahrt gehen?</p>
  <input type="radio" id="berlin" name="ziel" value="berlin">
  <label for="berlin">Berlin</label>
  <!-- Hamburg und München hier -->

  <p>Und noch was:</p>
  <!-- Checkbox hier -->
</form>
`,
    solution: `<form>
  <p>Wohin soll die Klassenfahrt gehen?</p>
  <input type="radio" id="berlin" name="ziel" value="berlin">
  <label for="berlin">Berlin</label>
  <input type="radio" id="hamburg" name="ziel" value="hamburg">
  <label for="hamburg">Hamburg</label>
  <input type="radio" id="muenchen" name="ziel" value="muenchen">
  <label for="muenchen">München</label>

  <p>Und noch was:</p>
  <input type="checkbox" id="schwimmen" name="schwimmen">
  <label for="schwimmen">Ich kann schwimmen</label>
</form>`,
    alternatives: [
      `<form>
  <p>Wohin soll die Klassenfahrt gehen?</p>
  <input type="radio" id="berlin" name="ziel" value="berlin">
  <label for="berlin">Berlin</label>
  <input type='radio' name='ziel' id='hh' value='hamburg'>
  <label for='hh'>Hamburg</label>
  <input type='radio' name='ziel' id='m' value='münchen'>
  <label for='m'>München</label>

  <p>Und noch was:</p>
  <input type='checkbox' id='schwimmen'>
  <label for='schwimmen'>Ich kann schwimmen</label>
</form>`,
      `<form>
  <p>Wohin soll die Klassenfahrt gehen?</p>
  <input type="radio" id="berlin" name="ziel" value="berlin">
  <label for="berlin">Berlin</label>
  <label><INPUT TYPE="RADIO" NAME="ziel" VALUE="hamburg"> Hamburg</label>
  <label><INPUT TYPE="RADIO" NAME="ziel" VALUE="muenchen"> Muenchen</label>

  <p>Und noch was:</p>
  <label><INPUT TYPE="CHECKBOX" NAME="schwimmen"> Ich kann schwimmen</label>
</form>`
    ],
    wrong: [
      `<form>
  <p>Wohin soll die Klassenfahrt gehen?</p>
  <input type="radio" id="berlin" name="ziel" value="berlin">
  <label for="berlin">Berlin</label>
  <input type="radio" id="hamburg" name="hamburg" value="hamburg">
  <label for="hamburg">Hamburg</label>
  <input type="radio" id="muenchen" name="muenchen" value="muenchen">
  <label for="muenchen">München</label>

  <p>Und noch was:</p>
  <input type="checkbox" id="schwimmen" name="schwimmen">
  <label for="schwimmen">Ich kann schwimmen</label>
</form>`
    ],
    hints: [
      'Kopiere den Berlin-Radiobutton samt Label und ändere <code>id</code>, <code>value</code>, <code>for</code> und den Text. Der <code>name</code> bleibt bei allen <code>ziel</code>.',
      'Die Checkbox: <code>&lt;input type="checkbox" id="schwimmen" name="schwimmen"&gt;</code> und dahinter <code>&lt;label for="schwimmen"&gt;Ich kann schwimmen&lt;/label&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt mindestens 3 Radiobuttons', test: h => h.$$('input').filter(i => i.type === 'radio').length >= 3 },
      { label: 'Alle Radiobuttons haben <code>name="ziel"</code>', test: h => { const r = h.$$('input').filter(i => i.type === 'radio'); return r.length >= 3 && r.every(i => i.name.trim().toLowerCase() === 'ziel'); } },
      { label: 'Hamburg und München haben je ein verbundenes Label', test: h => { const ok = w => h.$$('label').some(l => w.some(x => l.textContent.toLowerCase().includes(x)) && l.control && l.control.type === 'radio'); return ok(['hamburg']) && ok(['münchen', 'muenchen', 'munchen']); } },
      { label: 'Es gibt eine Checkbox mit dem Label „Ich kann schwimmen“', test: h => h.$$('label').some(l => l.textContent.toLowerCase().includes('schwimm') && l.control && l.control.type === 'checkbox') }
    ],
    funFact: 'Der Name „Radiobutton“ kommt von alten Autoradios: Drückte man eine Sendertaste, sprang die vorher gedrückte wieder heraus.'
  },
  {
    id: 57,
    world: 6,
    type: 'lernen',
    xp: 10,
    title: 'Auswahl per Dropdown',
    intro: `Bei vielen Möglichkeiten nimmst du ein <b>Dropdown-Menü</b>: <code>&lt;select&gt;</code> ist die Box, jede Wahlmöglichkeit steht in einem <code>&lt;option&gt;</code>. Der Text zwischen den option-Tags ist das, was man sieht.`,
    example: `<label for="tier">Haustier:</label>
<select id="tier" name="tier">
  <option value="katze">Katze</option>
  <option value="hund">Hund</option>
</select>`,
    task: `Bau unter das Label ein <code>&lt;select&gt;</code> mit <code>id="klasse"</code> und <code>name="klasse"</code>. Es soll drei Optionen haben: <b>10a</b>, <b>10b</b> und <b>10c</b>.`,
    starter: `<form>
  <label for="klasse">Deine Klasse:</label>
  <!-- Dein Dropdown hier -->
</form>
`,
    solution: `<form>
  <label for="klasse">Deine Klasse:</label>
  <select id="klasse" name="klasse">
    <option value="10a">10a</option>
    <option value="10b">10b</option>
    <option value="10c">10c</option>
  </select>
</form>`,
    alternatives: [
      `<form>
  <label for="klasse">Deine Klasse:</label>
  <select name='klasse' id='klasse'>
    <option>10a</option>
    <option>10b</option>
    <option>10c</option>
  </select>
</form>`,
      `<form>
  <label for="klasse">Deine Klasse:</label>
  <SELECT ID="klasse" NAME="klasse">
    <OPTION VALUE="10a">10 a</OPTION>
    <OPTION VALUE="10b">10B</OPTION>
    <OPTION VALUE="10c">10c</OPTION>
  </SELECT>
</form>`
    ],
    wrong: [
      `<form>
  <label for="klasse">Deine Klasse:</label>
  <select name="klasse">
    <option value="10a">10a</option>
    <option value="10b">10b</option>
    <option value="10c">10c</option>
  </select>
</form>`
    ],
    hints: [
      'Gerüst: <code>&lt;select id="klasse" name="klasse"&gt;</code> … <code>&lt;/select&gt;</code>, dazwischen die Optionen.',
      'Eine Option sieht so aus: <code>&lt;option value="10a"&gt;10a&lt;/option&gt;</code> – und das Ganze dreimal.'
    ],
    checks: [
      { label: 'Es gibt ein &lt;select&gt; … &lt;/select&gt;', test: h => !!h.$('select') && h.balanced('select') },
      { label: 'Das Dropdown hat <code>id="klasse"</code> (passend zum Label)', test: h => !!h.$('select#klasse') },
      { label: 'Es hat mindestens 3 &lt;option&gt;', test: h => h.$$('select option').length >= 3 },
      { label: 'Die Optionen 10a, 10b und 10c sind dabei', test: h => { const t = h.$$('select option').map(o => o.textContent.replace(/\s+/g, '').toLowerCase()); return ['10a', '10b', '10c'].every(k => t.includes(k)); } }
    ]
  },
  {
    id: 58,
    world: 6,
    type: 'lernen',
    xp: 10,
    title: 'Viel Platz: textarea',
    intro: `Ein <code>&lt;input&gt;</code> hat nur eine Zeile. Für längere Texte gibt es <code>&lt;textarea&gt;</code>, ein großes Feld mit mehreren Zeilen. Anders als input hat es ein <b>End-Tag</b>: <code>&lt;/textarea&gt;</code>. Mit <code>rows</code> legst du die Anzahl der Zeilen fest.`,
    example: `<label for="wunsch">Dein Wunsch:</label>
<textarea id="wunsch" name="wunsch" rows="3"></textarea>`,
    task: `Schreib ein <code>&lt;label&gt;</code> mit dem Text <b>Deine Nachricht:</b> und darunter eine <code>&lt;textarea&gt;</code> mit <code>id="nachricht"</code>, <code>name="nachricht"</code> und <code>rows="5"</code>.`,
    starter: `<h1>Kummerkasten der SV</h1>
<form>
  <!-- Label und textarea hier -->
</form>
`,
    solution: `<h1>Kummerkasten der SV</h1>
<form>
  <label for="nachricht">Deine Nachricht:</label>
  <br>
  <textarea id="nachricht" name="nachricht" rows="5"></textarea>
</form>`,
    alternatives: [
      `<h1>Kummerkasten der SV</h1>
<form>
  <label for='nachricht'>Deine Nachricht:</label>
  <textarea rows='5' name='nachricht' id='nachricht'></textarea>
</form>`,
      `<h1>Kummerkasten der SV</h1>
<FORM>
  <LABEL FOR="nachricht">Deine Nachricht:</LABEL><BR>
  <TEXTAREA ID="nachricht" NAME="nachricht" ROWS="5"></TEXTAREA>
</FORM>`
    ],
    wrong: [
      `<h1>Kummerkasten der SV</h1>
<form>
  <label for="nachricht">Deine Nachricht:</label>
  <br>
  <textarea id="nachricht" name="nachricht" rows="5">
</form>`
    ],
    hints: [
      'Das Label kennst du schon: <code>&lt;label for="nachricht"&gt;Deine Nachricht:&lt;/label&gt;</code>',
      'Die textarea: <code>&lt;textarea id="nachricht" name="nachricht" rows="5"&gt;&lt;/textarea&gt;</code> – End-Tag nicht vergessen.'
    ],
    checks: [
      { label: 'Es gibt eine &lt;textarea&gt; mit End-Tag', test: h => !!h.$('textarea') && h.balanced('textarea') },
      { label: 'Die textarea hat <code>id="nachricht"</code>', test: h => !!h.$('textarea#nachricht') },
      { label: 'Ein Label „Deine Nachricht“ ist mit ihr verbunden', test: h => h.$$('label').some(l => !!l.control && l.control.id === 'nachricht' && l.textContent.toLowerCase().includes('nachricht')) },
      { label: 'Sie ist 5 Zeilen hoch (<code>rows="5"</code>)', test: h => (h.attr('textarea', 'rows') || '').trim() === '5' }
    ]
  },
  {
    id: 59,
    world: 6,
    type: 'verbessern',
    xp: 20,
    title: 'Formular verbessern',
    intro: `Zwei neue Bausteine: Ein echter <b>Knopf</b> zum Abschicken ist <code>&lt;button type="submit"&gt;Absenden&lt;/button&gt;</code>. Und mit dem Attribut <code>required</code> wird ein Feld zum <b>Pflichtfeld</b>: Der Browser schickt das Formular nicht ab, solange es leer ist. <code>required</code> braucht keinen Wert, du schreibst es einfach in den Tag.`,
    example: `<input type="text" id="name" name="name" required>
<button type="submit">Los geht's</button>`,
    task: `Dieses Formular für die Fußball-AG ist schlecht gebaut. Verbessere es:<ul><li>Mach aus „Name:“ und „E-Mail:“ echte <code>&lt;label&gt;</code>s, verbunden mit <code>id="name"</code> und <code>id="email"</code>.</li><li>Das E-Mail-Feld bekommt <code>type="email"</code>.</li><li>Beide Felder bekommen <code>required</code>.</li><li>Ersetze das fette „Absenden“ durch <code>&lt;button type="submit"&gt;Absenden&lt;/button&gt;</code>.</li></ul>`,
    starter: `<h1>Anmeldung Fußball-AG</h1>
<form>
  Name:
  <input type="text" name="name">
  <br>
  E-Mail:
  <input type="text" name="email">
  <br>
  <p><b>Absenden</b></p>
</form>
`,
    solution: `<h1>Anmeldung Fußball-AG</h1>
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required>
  <br>
  <label for="email">E-Mail:</label>
  <input type="email" id="email" name="email" required>
  <br>
  <button type="submit">Absenden</button>
</form>`,
    alternatives: [
      `<h1>Anmeldung Fußball-AG</h1>
<form>
  <label for='name'>Name:</label>
  <input required type='text' id='name' name='name'>
  <br>
  <label for='email'>E-Mail:</label>
  <input required type='email' id='email' name='email'>
  <p><button type='submit'>Absenden</button></p>
</form>`,
      `<h1>Anmeldung Fußball-AG</h1>
<FORM>
  <LABEL FOR="name">Name:</LABEL>
  <INPUT TYPE="text" ID="name" NAME="name" REQUIRED>
  <BR>
  <LABEL FOR="email">E-Mail:</LABEL>
  <INPUT TYPE="email" ID="email" NAME="email" required="required">
  <BR>
  <BUTTON>Absenden</BUTTON>
</FORM>`
    ],
    wrong: [
      `<h1>Anmeldung Fußball-AG</h1>
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required>
  <br>
  <label for="email">E-Mail:</label>
  <input type="email" id="email" name="email">
  <br>
  <button type="submit">Absenden</button>
</form>`
    ],
    hints: [
      'Gehe Schritt für Schritt vor: erst die Labels mit <code>for</code>/<code>id</code>, dann <code>type="email"</code>, dann <code>required</code>, zum Schluss der Button.',
      'Das E-Mail-Feld sieht am Ende so aus: <code>&lt;input type="email" id="email" name="email" required&gt;</code>. Und <code>&lt;p&gt;&lt;b&gt;Absenden&lt;/b&gt;&lt;/p&gt;</code> wird zu <code>&lt;button type="submit"&gt;Absenden&lt;/button&gt;</code>.'
    ],
    checks: [
      { label: '„Name“ ist ein &lt;label&gt;, verbunden mit <code>id="name"</code>', test: h => { const i = h.$('input#name'); return !!i && Array.from(i.labels || []).some(l => l.textContent.toLowerCase().includes('name')); } },
      { label: '„E-Mail“ ist ein &lt;label&gt;, verbunden mit <code>id="email"</code>', test: h => { const i = h.$('input#email'); return !!i && Array.from(i.labels || []).some(l => l.textContent.toLowerCase().includes('mail')); } },
      { label: 'Das E-Mail-Feld hat <code>type="email"</code>', test: h => !!h.$('#email') && h.$('#email').type === 'email' },
      { label: 'Beide Felder sind Pflichtfelder (<code>required</code>)', test: h => !!h.$('#name') && !!h.$('#email') && h.$('#name').required && h.$('#email').required },
      { label: 'Es gibt einen &lt;button&gt; „Absenden“', test: h => !!h.$('button') && h.balanced('button') && h.text('button').toLowerCase().includes('absenden') },
      { label: 'Das fette „Absenden“ ohne Button ist weg', test: h => !h.$$('b, strong, p').some(e => !e.querySelector('button') && !e.closest('button') && e.textContent.toLowerCase().includes('absenden')) }
    ],
    funFact: 'Probier es aus: Klick in der Vorschau auf „Absenden“, während ein Pflichtfeld leer ist – der Browser meldet sich sofort.'
  },
  {
    id: 60,
    world: 6,
    type: 'projekt',
    xp: 50,
    title: 'BOSS: Anmeldung Klassenfahrt',
    intro: `Boss-Level! Für die Klassenfahrt braucht eure Lehrerin ein Anmeldeformular. Zeig, was du in dieser Welt gelernt hast: Labels, Feldtypen, Radiobuttons, Dropdown, Textarea, Pflichtfeld und Button. Das Grundgerüst steht schon.`,
    example: '',
    task: `Bau ein Anmeldeformular mit:<ul><li>Überschrift <code>&lt;h1&gt;</code> <b>Anmeldung Klassenfahrt</b></li><li>Textfeld für den Namen mit <code>id="name"</code> und <code>required</code></li><li>einem E-Mail-Feld (<code>type="email"</code>)</li><li>mindestens 2 Radiobuttons für den Zimmerwunsch (z. B. 2er- oder 4er-Zimmer) mit <code>name="zimmer"</code></li><li>einem Dropdown <code>&lt;select&gt;</code> mit <code>id="klasse"</code> und mindestens 3 Klassen</li><li>einer <code>&lt;textarea&gt;</code> für Allergien oder Hinweise</li><li>einem verbundenen <code>&lt;label&gt;</code> zu <b>jedem</b> Feld</li><li>einem <code>&lt;button&gt;</code> mit dem Text <b>Anmelden</b></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
</head>
<body>
  <!-- Überschrift hier -->

  <form>
    <!-- Deine Felder hier -->

  </form>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
</head>
<body>
  <h1>Anmeldung Klassenfahrt</h1>

  <form>
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    <br>
    <label for="email">E-Mail:</label>
    <input type="email" id="email" name="email">

    <p>Zimmerwunsch:</p>
    <input type="radio" id="zimmer2" name="zimmer" value="2er">
    <label for="zimmer2">2er-Zimmer</label>
    <input type="radio" id="zimmer4" name="zimmer" value="4er">
    <label for="zimmer4">4er-Zimmer</label>
    <br>
    <label for="klasse">Klasse:</label>
    <select id="klasse" name="klasse">
      <option value="10a">10a</option>
      <option value="10b">10b</option>
      <option value="10c">10c</option>
    </select>
    <br>
    <label for="hinweise">Allergien oder Hinweise:</label>
    <br>
    <textarea id="hinweise" name="hinweise" rows="4"></textarea>
    <br>
    <button type="submit">Anmelden</button>
  </form>
</body>
</html>`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
</head>
<body>
  <h1>Anmeldung Klassenfahrt</h1>
  <form>
    <label for='name'>Name:</label>
    <input id='name' required name='name'>
    <label for='mail'>E-Mail:</label>
    <input type='email' id='mail' required>
    <p>Zimmer:</p>
    <label><input type='radio' name='zimmer' value='2'> 2er</label>
    <label><input type='radio' name='zimmer' value='4'> 4er</label>
    <label><input type='radio' name='zimmer' value='6'> 6er</label>
    <label for='klasse'>Klasse:</label>
    <select id='klasse'><option>10a</option><option>10b</option><option>10c</option><option>10d</option></select>
    <label for='info'>Hinweise:</label>
    <textarea id='info'></textarea>
    <button>Anmelden</button>
  </form>
</body>
</html>`,
      `<!DOCTYPE html>
<HTML>
<HEAD>
  <TITLE>Klassenfahrt</TITLE>
</HEAD>
<BODY>
  <H1>Anmeldung Klassenfahrt</H1>
  <FORM>
    <LABEL FOR="name">Name:</LABEL>
    <INPUT TYPE="TEXT" ID="name" NAME="name" REQUIRED>
    <LABEL FOR="email">E-Mail:</LABEL>
    <INPUT TYPE="EMAIL" ID="email" NAME="email">
    <INPUT TYPE="RADIO" ID="z2" NAME="zimmer" VALUE="2er">
    <LABEL FOR="z2">2er-Zimmer</LABEL>
    <INPUT TYPE="RADIO" ID="z4" NAME="zimmer" VALUE="4er">
    <LABEL FOR="z4">4er-Zimmer</LABEL>
    <LABEL FOR="klasse">Klasse:</LABEL>
    <SELECT ID="klasse" NAME="klasse">
      <OPTION>10a</OPTION>
      <OPTION>10b</OPTION>
      <OPTION>10c</OPTION>
    </SELECT>
    <LABEL FOR="hinweise">Hinweise:</LABEL>
    <TEXTAREA ID="hinweise" NAME="hinweise"></TEXTAREA>
    <BUTTON TYPE="SUBMIT">Anmelden</BUTTON>
  </FORM>
</BODY>
</HTML>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
</head>
<body>
  <h1>Anmeldung Klassenfahrt</h1>
  <form>
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    <label for="email">E-Mail:</label>
    <input type="email" id="email" name="email">
    <input type="radio" id="zimmer2" name="zimmer" value="2er">
    <label for="zimmer2">2er-Zimmer</label>
    <input type="radio" id="zimmer4" name="zimmer" value="4er">
    <label for="zimmer4">4er-Zimmer</label>
    <label for="klasse">Klasse:</label>
    <select id="klasse" name="klasse">
      <option>10a</option>
      <option>10b</option>
      <option>10c</option>
    </select>
    <label for="hinweis">Allergien oder Hinweise:</label>
    <textarea id="hinweise" name="hinweise"></textarea>
    <button type="submit">Anmelden</button>
  </form>
</body>
</html>`
    ],
    hints: [
      'Arbeite die Liste von oben nach unten ab und schau nach jedem Feld auf die Checkliste. Jedes Feld braucht eine eigene <code>id</code>, auf die ein Label mit <code>for</code> zeigt.',
      'Die Radiobuttons: <code>&lt;input type="radio" id="zimmer2" name="zimmer" value="2er"&gt;</code> plus <code>&lt;label for="zimmer2"&gt;2er-Zimmer&lt;/label&gt;</code> – beim zweiten nur id, value, for und Text ändern.'
    ],
    checks: [
      { label: 'Überschrift &lt;h1&gt; „Anmeldung Klassenfahrt“', test: h => h.text('h1').toLowerCase().includes('klassenfahrt') },
      { label: 'Im &lt;form&gt; gibt es ein Pflicht-Textfeld mit <code>id="name"</code>', test: h => { const i = h.$('form #name'); return !!i && i.tagName === 'INPUT' && i.type === 'text' && i.required; } },
      { label: 'Es gibt ein E-Mail-Feld', test: h => h.$$('input').some(i => i.type === 'email') },
      { label: 'Mindestens 2 Radiobuttons mit <code>name="zimmer"</code>', test: h => h.$$('input').filter(i => i.type === 'radio' && i.name.trim().toLowerCase() === 'zimmer').length >= 2 },
      { label: 'Dropdown &lt;select&gt; mit <code>id="klasse"</code> und mindestens 3 Optionen', test: h => !!h.$('select#klasse') && h.$$('select#klasse option').length >= 3 },
      { label: 'Es gibt eine &lt;textarea&gt; mit End-Tag', test: h => !!h.$('textarea') && h.balanced('textarea') },
      { label: 'Jedes Feld hat ein verbundenes &lt;label&gt;', test: h => { const f = h.$$('input, select, textarea').filter(e => e.type !== 'hidden' && e.type !== 'submit'); return f.length >= 5 && f.every(e => e.labels && e.labels.length > 0); } },
      { label: 'Ein &lt;button&gt; mit dem Text „Anmelden“', test: h => !!h.$('button') && h.text('button').toLowerCase().includes('anmelden') }
    ],
    funFact: 'Formulare im Netz bestehen aus genau denselben Bausteinen wie deins – dahinter nimmt dann ein Server die Daten entgegen.'
  },

  // ───────────── Welt 7: Struktur & Semantik ─────────────
  {
    id: 61,
    world: 7,
    type: 'lernen',
    xp: 10,
    title: 'Der unsichtbare Karton: div',
    intro: `Willkommen in <b>Welt 7: Struktur</b>! Jetzt bringst du Ordnung in deine Seite. Das einfachste Werkzeug ist <code>&lt;div&gt;</code> (von „division“, Abschnitt). Stell dir einen <b>Karton</b> vor: Man sieht ihn nicht, aber er hält zusammen, was zusammengehört. Ein div beginnt immer in einer neuen Zeile.`,
    example: `<div>
  <h2>Pizza</h2>
  <p>Am liebsten mit extra Käse.</p>
</div>`,
    task: `Packe jedes Tier in einen eigenen Karton: Die Überschrift <b>Katze</b> und ihr Absatz kommen in ein <code>&lt;div&gt;</code>, die Überschrift <b>Hund</b> und ihr Absatz in ein zweites <code>&lt;div&gt;</code>.`,
    starter: `<h1>Meine Lieblingstiere</h1>
<!-- Packe jedes Tier (h2 + p) in ein eigenes div -->
<h2>Katze</h2>
<p>Schläft 16 Stunden am Tag.</p>
<h2>Hund</h2>
<p>Freut sich jedes Mal, wenn du nach Hause kommst.</p>
`,
    solution: `<h1>Meine Lieblingstiere</h1>
<div>
  <h2>Katze</h2>
  <p>Schläft 16 Stunden am Tag.</p>
</div>
<div>
  <h2>Hund</h2>
  <p>Freut sich jedes Mal, wenn du nach Hause kommst.</p>
</div>`,
    alternatives: [
      `<h1>Meine Lieblingstiere</h1>
<DIV><H2>Katze</H2><P>Schläft 16 Stunden am Tag.</P></DIV>
<DIV><H2>Hund</H2><P>Freut sich jedes Mal, wenn du nach Hause kommst.</P></DIV>`,
      `<h1>Meine Lieblingstiere</h1>
<div class="tier">
  <h2>Katze</h2>
  <p>Schläft 16 Stunden am Tag.</p>
</div>
<div class="tier">
  <h2>Hund</h2>
  <p>Freut sich jedes Mal, wenn du nach Hause kommst.</p>
</div>`
    ],
    wrong: [
      `<h1>Meine Lieblingstiere</h1>
<div>
  <h2>Katze</h2>
  <p>Schläft 16 Stunden am Tag.</p>
  <h2>Hund</h2>
  <p>Freut sich jedes Mal, wenn du nach Hause kommst.</p>
</div>`
    ],
    hints: [
      'Schreib <code>&lt;div&gt;</code> vor die Überschrift „Katze“ und <code>&lt;/div&gt;</code> hinter ihren Absatz. Dasselbe dann für den Hund.',
      'Am Ende hast du zweimal den Aufbau <code>&lt;div&gt;&lt;h2&gt;…&lt;/h2&gt;&lt;p&gt;…&lt;/p&gt;&lt;/div&gt;</code>.'
    ],
    checks: [
      { label: 'Es gibt mindestens 2 &lt;div&gt;, alle sauber geschlossen', test: h => h.opens('div') >= 2 && h.balanced('div') },
      { label: 'Ein div enthält „Katze“ (h2) und einen Absatz – ohne den Hund', test: h => h.$$('div').some(d => { const t = d.querySelectorAll('h2'); return t.length === 1 && t[0].textContent.toLowerCase().includes('katze') && !!d.querySelector('p'); }) },
      { label: 'Ein div enthält „Hund“ (h2) und einen Absatz – ohne die Katze', test: h => h.$$('div').some(d => { const t = d.querySelectorAll('h2'); return t.length === 1 && t[0].textContent.toLowerCase().includes('hund') && !!d.querySelector('p'); }) }
    ],
    funFact: 'Früher bestanden viele Webseiten fast nur aus divs. Entwickler nannten das „div-Suppe“.'
  },
  {
    id: 62,
    world: 7,
    type: 'lernen',
    xp: 10,
    title: 'Mini-Markierung: span',
    intro: `<code>&lt;span&gt;</code> ist der kleine Bruder von div. Ein div ist ein ganzer Block (neue Zeile). Ein span markiert nur ein <b>Stück Text mitten im Satz</b> – ohne neue Zeile. Allein sieht man davon nichts. Später, mit CSS, kannst du damit einzelne Wörter einfärben.`,
    example: `<p>Mein Lieblingsessen ist <span>Pizza</span>.</p>`,
    task: `Setze im Absatz die Wörter <b>Fußball</b> und <b>Döner</b> jeweils in ein eigenes <code>&lt;span&gt;</code>. In der Vorschau siehst du keinen Unterschied – das ist richtig so.`,
    starter: `<h1>Mein Freitag</h1>
<p>Am Freitag spielen wir Fußball und danach gibt es Döner.</p>
`,
    solution: `<h1>Mein Freitag</h1>
<p>Am Freitag spielen wir <span>Fußball</span> und danach gibt es <span>Döner</span>.</p>`,
    alternatives: [
      `<h1>Mein Freitag</h1>
<p>Am Freitag spielen wir <SPAN>Fußball</SPAN> und danach gibt es <SPAN>Döner</SPAN>.</p>`,
      `<h1>Mein Freitag</h1>
<p>Am Freitag spielen wir <span class="sport"> Fußball </span> und danach gibt es <span class="essen">Döner</span>.</p>`
    ],
    wrong: [
      `<h1>Mein Freitag</h1>
<p>Am Freitag spielen wir <span>Fußball und danach gibt es Döner</span>.</p>`
    ],
    hints: [
      'Das span kommt direkt um das Wort herum: <code>&lt;span&gt;Fußball&lt;/span&gt;</code>.',
      'Der fertige Satz: <code>…spielen wir &lt;span&gt;Fußball&lt;/span&gt; und danach gibt es &lt;span&gt;Döner&lt;/span&gt;.</code>'
    ],
    checks: [
      { label: 'Es gibt mindestens 2 &lt;span&gt;, alle geschlossen', test: h => h.opens('span') >= 2 && h.balanced('span') },
      { label: 'Ein span enthält nur „Fußball“', test: h => h.$$('p span').some(s => ['fußball', 'fussball'].includes(s.textContent.trim().toLowerCase())) },
      { label: 'Ein span enthält nur „Döner“', test: h => h.$$('p span').some(s => ['döner', 'doener'].includes(s.textContent.trim().toLowerCase())) },
      { label: 'Der Satz ist immer noch ein einziger Absatz', test: h => h.$$('p').length === 1 && h.text('p').toLowerCase().includes('freitag') }
    ]
  },
  {
    id: 63,
    world: 7,
    type: 'lernen',
    xp: 15,
    title: 'Namensschilder: id und class',
    intro: `Mit zwei Attributen gibst du Elementen Namen:<ul><li><code>id</code> ist <b>einmalig</b> wie eine Ausweisnummer – jede id gibt es nur <b>einmal</b> auf der Seite.</li><li><code>class</code> ist wie ein <b>Trikot</b>: Viele Elemente können dieselbe Klasse haben.</li></ul>Ein Element darf beides haben. Mit CSS (Welt 8) kannst du sie dann gezielt gestalten.`,
    example: `<div class="karte" id="favorit">Pizza</div>
<div class="karte">Pasta</div>`,
    task: `Gib <b>allen drei</b> divs die Klasse <code>class="spieler"</code>. Aylin ist Kapitänin: Ihr div bekommt zusätzlich <code>id="kapitaenin"</code>.`,
    starter: `<h1>Unser Team</h1>
<div>Lena – Torwart</div>
<div>Tim – Abwehr</div>
<div>Aylin – Sturm</div>
`,
    solution: `<h1>Unser Team</h1>
<div class="spieler">Lena – Torwart</div>
<div class="spieler">Tim – Abwehr</div>
<div class="spieler" id="kapitaenin">Aylin – Sturm</div>`,
    alternatives: [
      `<h1>Unser Team</h1>
<div class='spieler'>Lena – Torwart</div>
<div class='spieler'>Tim – Abwehr</div>
<div id='kapitaenin' class='spieler'>Aylin – Sturm</div>`,
      `<h1>Unser Team</h1>
<DIV CLASS="spieler">Lena – Torwart</DIV>
<DIV CLASS="spieler">Tim – Abwehr</DIV>
<DIV ID="kapitaenin" CLASS="spieler">Aylin – Sturm</DIV>`
    ],
    wrong: [
      `<h1>Unser Team</h1>
<div class="spieler" id="kapitaenin">Lena – Torwart</div>
<div class="spieler">Tim – Abwehr</div>
<div class="spieler">Aylin – Sturm</div>`
    ],
    hints: [
      'Das Attribut kommt in den Start-Tag: <code>&lt;div class="spieler"&gt;</code>.',
      'Für Aylin: <code>&lt;div class="spieler" id="kapitaenin"&gt;Aylin – Sturm&lt;/div&gt;</code>'
    ],
    checks: [
      { label: 'Alle 3 divs haben <code>class="spieler"</code>', test: h => h.$$('div').length >= 3 && h.$$('div.spieler').length >= 3 },
      { label: 'Es gibt genau ein Element mit <code>id="kapitaenin"</code>', test: h => h.$$('[id="kapitaenin"]').length === 1 },
      { label: 'Die id gehört zu Aylin', test: h => h.text('#kapitaenin').toLowerCase().includes('aylin') },
      { label: 'Aylin hat auch die Klasse „spieler“', test: h => !!h.$('#kapitaenin.spieler') }
    ]
  },
  {
    id: 64,
    world: 7,
    type: 'lernen',
    xp: 10,
    title: 'Kopf und Fuß: header und footer',
    intro: `Ein div sagt nichts darüber, <i>was</i> drin ist. Deshalb gibt es Tags mit Bedeutung (Fachwort: <b>semantische Tags</b>):<ul><li><code>&lt;header&gt;</code> – der Kopfbereich oben (Titel, Logo)</li><li><code>&lt;footer&gt;</code> – der Fußbereich unten (Kontakt, ©-Hinweis)</li></ul>Sie sehen aus wie ein div, aber Browser, Suchmaschinen und Vorlese-Programme verstehen deine Seite damit besser.`,
    example: `<header>
  <h1>Meine Seite</h1>
</header>
<footer>
  <p>© 2026 Ich</p>
</footer>`,
    task: `Pack die Überschrift <code>&lt;h1&gt;</code> in einen <code>&lt;header&gt;</code> und den ©-Absatz ganz unten in einen <code>&lt;footer&gt;</code>. Der Absatz in der Mitte bleibt draußen.`,
    starter: `<h1>Die Pausenhof-News</h1>

<p>Neuigkeiten: Die Mensa bekommt endlich einen Pizza-Tag!</p>

<p>© 2026 Schülerzeitung der 10b</p>
`,
    solution: `<header>
  <h1>Die Pausenhof-News</h1>
</header>

<p>Neuigkeiten: Die Mensa bekommt endlich einen Pizza-Tag!</p>

<footer>
  <p>© 2026 Schülerzeitung der 10b</p>
</footer>`,
    alternatives: [
      `<HEADER><H1>Die Pausenhof-News</H1></HEADER>
<P>Neuigkeiten: Die Mensa bekommt endlich einen Pizza-Tag!</P>
<FOOTER><P>&copy; 2026 Schülerzeitung der 10b</P></FOOTER>`,
      `<header>
  <h1>Die Pausenhof-News</h1>
</header>
<main>
  <p>Neuigkeiten: Die Mensa bekommt endlich einen Pizza-Tag!</p>
</main>
<footer>© 2026 Schülerzeitung der 10b</footer>`
    ],
    wrong: [
      `<header>
  <h1>Die Pausenhof-News</h1>
  <p>Neuigkeiten: Die Mensa bekommt endlich einen Pizza-Tag!</p>
</header>

<footer>
  <p>© 2026 Schülerzeitung der 10b</p>
</footer>`
    ],
    hints: [
      '<code>&lt;header&gt;</code> kommt vor die h1, <code>&lt;/header&gt;</code> direkt dahinter.',
      'Unten genauso: <code>&lt;footer&gt;&lt;p&gt;© 2026 …&lt;/p&gt;&lt;/footer&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt einen &lt;header&gt; mit der h1 „Die Pausenhof-News“', test: h => h.balanced('header') && h.text('header h1').toLowerCase().includes('pausenhof') },
      { label: 'Es gibt einen &lt;footer&gt; mit dem ©-Hinweis', test: h => h.balanced('footer') && h.text('footer').includes('2026') },
      { label: 'Der Mensa-Absatz steht weder im header noch im footer', test: h => h.$$('p').some(p => p.textContent.toLowerCase().includes('mensa') && !p.closest('header') && !p.closest('footer')) }
    ],
    funFact: 'Header und Footer sind wie bei einem Brief: oben der Briefkopf, unten Gruß und Adresse.'
  },
  {
    id: 65,
    world: 7,
    type: 'lernen',
    xp: 15,
    title: 'Wegweiser: nav',
    intro: `Das Menü einer Webseite – die wichtigsten Links – gehört in <code>&lt;nav&gt;</code> (von „Navigation“). Meistens steht die nav oben im <code>&lt;header&gt;</code>. Oft packt man die Links noch in eine Liste <code>&lt;ul&gt;</code>, das ist aber kein Muss.`,
    example: `<nav>
  <a href="#start">Start</a>
  <a href="#tipps">Tipps</a>
</nav>`,
    task: `Bau im <code>&lt;header&gt;</code> unter die h1 eine <code>&lt;nav&gt;</code> mit drei Links: <b>Start</b> (<code>#start</code>), <b>Rezepte</b> (<code>#rezepte</code>) und <b>Kontakt</b> (<code>#kontakt</code>).`,
    starter: `<header>
  <h1>Pizza-Paradies</h1>
  <!-- Deine nav hier -->
</header>
<p>Der Blog für alle, die Käse lieben.</p>
`,
    solution: `<header>
  <h1>Pizza-Paradies</h1>
  <nav>
    <a href="#start">Start</a>
    <a href="#rezepte">Rezepte</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</header>
<p>Der Blog für alle, die Käse lieben.</p>`,
    alternatives: [
      `<header>
  <h1>Pizza-Paradies</h1>
  <nav>
    <ul>
      <li><a href='#start'>Start</a></li>
      <li><a href='#rezepte'>Rezepte</a></li>
      <li><a href='#kontakt'>Kontakt</a></li>
    </ul>
  </nav>
</header>
<p>Der Blog für alle, die Käse lieben.</p>`,
      `<HEADER>
  <H1>Pizza-Paradies</H1>
  <NAV><A HREF="#start">Start</A> | <A HREF="#rezepte">Rezepte</A> | <A HREF="#kontakt">Kontakt</A></NAV>
</HEADER>
<p>Der Blog für alle, die Käse lieben.</p>`
    ],
    wrong: [
      `<header>
  <h1>Pizza-Paradies</h1>
  <nav>
    <a href="start">Start</a>
    <a href="rezepte">Rezepte</a>
    <a href="kontakt">Kontakt</a>
  </nav>
</header>
<p>Der Blog für alle, die Käse lieben.</p>`
    ],
    hints: [
      'Gerüst: <code>&lt;nav&gt;</code> … <code>&lt;/nav&gt;</code>, dazwischen die drei Links.',
      'Ein Link: <code>&lt;a href="#rezepte"&gt;Rezepte&lt;/a&gt;</code> – die Raute <code>#</code> nicht vergessen.'
    ],
    checks: [
      { label: 'Es gibt eine &lt;nav&gt; im &lt;header&gt;', test: h => !!h.$('header nav') && h.balanced('nav') },
      { label: 'Die nav hat mindestens 3 Links', test: h => h.$$('nav a').length >= 3 },
      { label: 'Die Links zeigen auf #start, #rezepte und #kontakt', test: h => { const hr = h.$$('nav a').map(a => (a.getAttribute('href') || '').trim().toLowerCase()); return ['#start', '#rezepte', '#kontakt'].every(x => hr.includes(x)); } }
    ]
  },
  {
    id: 66,
    world: 7,
    type: 'lernen',
    xp: 15,
    title: 'Hauptsache: main und section',
    intro: `<code>&lt;main&gt;</code> umschließt den <b>Hauptinhalt</b> der Seite. Es gibt nur <b>ein</b> main pro Seite; header und footer stehen außerhalb. Im main teilst du den Inhalt mit <code>&lt;section&gt;</code> in Abschnitte – wie Kapitel in einem Buch. Jede section hat meist eine eigene Überschrift.`,
    example: `<main>
  <section>
    <h2>Kapitel 1</h2>
    <p>Es war einmal …</p>
  </section>
</main>`,
    task: `Pack den Inhalt zwischen header und footer in ein <code>&lt;main&gt;</code>. Darin kommt <b>Programm</b> (h2 + Absatz) in eine <code>&lt;section&gt;</code> und <b>Packliste</b> (h2 + Liste) in eine zweite <code>&lt;section&gt;</code>.`,
    starter: `<header>
  <h1>Klassenfahrt an die Ostsee</h1>
</header>

<!-- Ab hier: main mit zwei sections -->
<h2>Programm</h2>
<p>Strand, Wattwanderung und abends Lagerfeuer.</p>

<h2>Packliste</h2>
<ul>
  <li>Badesachen</li>
  <li>Sonnencreme</li>
  <li>Taschenlampe</li>
</ul>

<footer>
  <p>Fragen? Frag Frau Schulz.</p>
</footer>
`,
    solution: `<header>
  <h1>Klassenfahrt an die Ostsee</h1>
</header>

<main>
  <section>
    <h2>Programm</h2>
    <p>Strand, Wattwanderung und abends Lagerfeuer.</p>
  </section>

  <section>
    <h2>Packliste</h2>
    <ul>
      <li>Badesachen</li>
      <li>Sonnencreme</li>
      <li>Taschenlampe</li>
    </ul>
  </section>
</main>

<footer>
  <p>Fragen? Frag Frau Schulz.</p>
</footer>`,
    alternatives: [
      `<header>
  <h1>Klassenfahrt an die Ostsee</h1>
</header>
<MAIN>
<SECTION id="programm"><h2>Programm</h2><p>Strand, Wattwanderung und abends Lagerfeuer.</p></SECTION>
<SECTION id="packliste"><h2>Packliste</h2><ul><li>Badesachen</li><li>Sonnencreme</li><li>Taschenlampe</li></ul></SECTION>
</MAIN>
<footer>
  <p>Fragen? Frag Frau Schulz.</p>
</footer>`
    ],
    wrong: [
      `<header>
  <h1>Klassenfahrt an die Ostsee</h1>
</header>

<main>
  <section>
    <h2>Programm</h2>
    <p>Strand, Wattwanderung und abends Lagerfeuer.</p>
  </section>

  <section>
    <h2>Packliste</h2>
    <ul>
      <li>Badesachen</li>
      <li>Sonnencreme</li>
      <li>Taschenlampe</li>
    </ul>
  </section>

  <footer>
    <p>Fragen? Frag Frau Schulz.</p>
  </footer>
</main>`
    ],
    hints: [
      'Von außen nach innen: <code>&lt;main&gt;</code> um alles zwischen header und footer, dann je eine <code>&lt;section&gt;</code> um „Programm“ und um „Packliste“.',
      'Aufbau: <code>&lt;main&gt; &lt;section&gt;h2 + p&lt;/section&gt; &lt;section&gt;h2 + ul&lt;/section&gt; &lt;/main&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt genau ein &lt;main&gt;, sauber geschlossen', test: h => h.opens('main') === 1 && h.balanced('main') },
      { label: 'Im main stecken mindestens 2 &lt;section&gt;', test: h => h.$$('main section').length >= 2 && h.balanced('section') },
      { label: 'Eine section enthält die Überschrift „Programm“', test: h => h.$$('main section').some(s => s.querySelector('h2') && s.querySelector('h2').textContent.toLowerCase().includes('programm')) },
      { label: 'Eine section enthält „Packliste“ und die Liste', test: h => h.$$('main section').some(s => s.querySelector('h2') && s.querySelector('h2').textContent.toLowerCase().includes('packliste') && !!s.querySelector('ul')) },
      { label: 'header und footer stehen außerhalb von main', test: h => !!h.$('header') && !!h.$('footer') && !h.$('main header') && !h.$('main footer') }
    ]
  },
  {
    id: 67,
    world: 7,
    type: 'lernen',
    xp: 15,
    title: 'Artikel und Randnotiz',
    intro: `Noch zwei Tags mit Bedeutung:<ul><li><code>&lt;article&gt;</code> – ein Beitrag, der auch <b>allein Sinn ergibt</b>: ein Blogpost, eine News, ein Spielbericht.</li><li><code>&lt;aside&gt;</code> – eine <b>Randnotiz</b>, z. B. ein Infokasten „Wusstest du?“.</li></ul>`,
    example: `<article>
  <h2>Spielbericht</h2>
  <p>Die 10b gewinnt 3:1!</p>
</article>
<aside>
  <p>Nächstes Spiel: Freitag</p>
</aside>`,
    task: `Pack den Test (Überschrift <b>Test: Minecraft</b> und die zwei Absätze) in ein <code>&lt;article&gt;</code>. Den Kasten <b>Wusstest du?</b> (h3 + Absatz) packst du in ein <code>&lt;aside&gt;</code>.`,
    starter: `<main>
  <!-- Der Test kommt in ein article -->
  <h2>Test: Minecraft</h2>
  <p>Klötze abbauen, Häuser bauen, vor Creepern fliehen – macht immer noch Spaß.</p>
  <p>Unser Fazit: 9 von 10 Diamanten.</p>

  <!-- Der Kasten kommt in ein aside -->
  <h3>Wusstest du?</h3>
  <p>Minecraft ist eines der meistverkauften Videospiele aller Zeiten.</p>
</main>
`,
    solution: `<main>
  <article>
    <h2>Test: Minecraft</h2>
    <p>Klötze abbauen, Häuser bauen, vor Creepern fliehen – macht immer noch Spaß.</p>
    <p>Unser Fazit: 9 von 10 Diamanten.</p>
  </article>

  <aside>
    <h3>Wusstest du?</h3>
    <p>Minecraft ist eines der meistverkauften Videospiele aller Zeiten.</p>
  </aside>
</main>`,
    alternatives: [
      `<main>
  <ARTICLE>
    <h2>Test: Minecraft</h2>
    <p>Klötze abbauen, Häuser bauen, vor Creepern fliehen – macht immer noch Spaß.</p>
    <p>Unser Fazit: 9 von 10 Diamanten.</p>
  </ARTICLE>
  <ASIDE>
    <h3>Wusstest du?</h3>
    <p>Minecraft ist eines der meistverkauften Videospiele aller Zeiten.</p>
  </ASIDE>
</main>`
    ],
    wrong: [
      `<main>
  <article>
    <h2>Test: Minecraft</h2>
    <p>Klötze abbauen, Häuser bauen, vor Creepern fliehen – macht immer noch Spaß.</p>
    <p>Unser Fazit: 9 von 10 Diamanten.</p>
  </article>

  <aside>
    <h3>Wusstest du?</h3>
    <p>Minecraft ist eines der meistverkauften Videospiele aller Zeiten.</p>
</main>`
    ],
    hints: [
      '<code>&lt;article&gt;</code> kommt vor die h2, <code>&lt;/article&gt;</code> hinter den Fazit-Absatz.',
      'Der Kasten: <code>&lt;aside&gt;&lt;h3&gt;Wusstest du?&lt;/h3&gt;&lt;p&gt;…&lt;/p&gt;&lt;/aside&gt;</code>'
    ],
    checks: [
      { label: 'Es gibt ein &lt;article&gt; mit der Überschrift „Test: Minecraft“', test: h => h.balanced('article') && h.text('article h2').toLowerCase().includes('minecraft') },
      { label: 'Beide Test-Absätze stehen im article', test: h => h.$$('article p').filter(p => !p.closest('aside')).length >= 2 },
      { label: 'Es gibt ein &lt;aside&gt; mit „Wusstest du?“, sauber geschlossen', test: h => h.balanced('aside') && h.text('aside').toLowerCase().includes('wusstest') }
    ],
    funFact: 'Suchmaschinen nutzen den article-Tag, um zu erkennen, wo auf einer Seite der eigentliche Text steht.'
  },
  {
    id: 68,
    world: 7,
    type: 'fehler',
    xp: 15,
    title: 'Fehlerjagd: Skate-Club',
    intro: `Der Skate-Club hat seine Seite mit header, main, section und footer gebaut – aber beim Tippen ist etwas schiefgegangen. Bei Struktur-Tags passiert das schnell: ein Buchstabe fehlt, ein End-Tag wird vergessen.`,
    example: '',
    task: `Im Code stecken <b>3 Fehler</b>: zwei Tippfehler in Tag-Namen und ein fehlendes End-Tag. Finde und behebe sie.`,
    starter: `<header>
  <h1>Skate-Club Nordstadt</h1>
  <nav>
    <a href="#termine">Termine</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</heder>

<main>
  <section id="termine">
    <h2>Termine</h2>
    <p>Jeden Mittwoch ab 16 Uhr im Skatepark.</p>
  </section>
  <secton id="kontakt">
    <h2>Kontakt</h2>
    <p>Schreib uns einfach eine Mail!</p>
  </section>
</main>

<footer>
  <p>© 2026 Skate-Club Nordstadt</p>
`,
    solution: `<header>
  <h1>Skate-Club Nordstadt</h1>
  <nav>
    <a href="#termine">Termine</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</header>

<main>
  <section id="termine">
    <h2>Termine</h2>
    <p>Jeden Mittwoch ab 16 Uhr im Skatepark.</p>
  </section>
  <section id="kontakt">
    <h2>Kontakt</h2>
    <p>Schreib uns einfach eine Mail!</p>
  </section>
</main>

<footer>
  <p>© 2026 Skate-Club Nordstadt</p>
</footer>`,
    alternatives: [
      `<HEADER>
  <h1>Skate-Club Nordstadt</h1>
  <nav>
    <a href="#termine">Termine</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</HEADER>
<main>
  <section id='termine'>
    <h2>Termine</h2>
    <p>Jeden Mittwoch ab 16 Uhr im Skatepark.</p>
  </section>
  <SECTION id='kontakt'>
    <h2>Kontakt</h2>
    <p>Schreib uns einfach eine Mail!</p>
  </SECTION>
</main>
<footer><p>© 2026 Skate-Club Nordstadt</p></footer>`
    ],
    wrong: [
      `<header>
  <h1>Skate-Club Nordstadt</h1>
  <nav>
    <a href="#termine">Termine</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</header>

<main>
  <section id="termine">
    <h2>Termine</h2>
    <p>Jeden Mittwoch ab 16 Uhr im Skatepark.</p>
  </section>
  <section id="kontakt">
    <h2>Kontakt</h2>
    <p>Schreib uns einfach eine Mail!</p>
  </section>
</main>

<footer>
  <p>© 2026 Skate-Club Nordstadt</p>`
    ],
    hints: [
      'Vergleiche jedes Start-Tag mit seinem End-Tag: Stimmt die Schreibweise? Hat wirklich jedes Tag ein Ende?',
      'Gesucht: <code>&lt;/heder&gt;</code> → <code>&lt;/header&gt;</code>, <code>&lt;secton&gt;</code> → <code>&lt;section&gt;</code> und ganz unten fehlt <code>&lt;/footer&gt;</code>.'
    ],
    checks: [
      { label: 'Der &lt;header&gt; wird richtig mit &lt;/header&gt; geschlossen', test: h => h.balanced('header') && !h.raw(/<\/?heder[\s>]/i) },
      { label: 'Beide &lt;section&gt;-Tags sind richtig geschrieben und geschlossen', test: h => h.opens('section') === 2 && h.balanced('section') && !h.raw(/<\/?secton[\s>]/i) },
      { label: 'Der &lt;footer&gt; wird geschlossen', test: h => h.balanced('footer') },
      { label: 'Die Abschnitte #termine und #kontakt sind sections', test: h => !!h.$('section#termine') && !!h.$('section#kontakt') }
    ]
  },
  {
    id: 69,
    world: 7,
    type: 'verbessern',
    xp: 20,
    title: 'Raus aus der div-Suppe',
    intro: `Diese Pizzeria-Seite besteht nur aus divs – das nennt man <b>div-Suppe</b>. Sie sieht okay aus, aber man erkennt nicht, welcher Teil was ist. Zum Glück verrät die <code>class</code> jedes divs schon, welcher Tag eigentlich dahin gehört.`,
    example: `<!-- vorher -->
<div class="footer">...</div>
<!-- nachher -->
<footer>...</footer>`,
    task: `Ersetze <b>jedes</b> div durch den Tag, der in seiner <code>class</code> steht: <code>header</code>, <code>nav</code>, <code>main</code> oder <code>footer</code>. Ändere dabei immer <b>Start-Tag und End-Tag</b>. Die <code>class</code>-Attribute darfst du löschen, die <code>id</code>s bleiben.`,
    starter: `<div class="header">
  <h1>Pizzeria Mamma Mia</h1>
</div>

<div class="nav">
  <a href="#karte">Speisekarte</a>
  <a href="#kontakt">Kontakt</a>
</div>

<div class="main">
  <h2 id="karte">Speisekarte</h2>
  <p>Margherita, Salami, Funghi – alles frisch aus dem Steinofen.</p>
  <h2 id="kontakt">Kontakt</h2>
  <p>Ruf an: 0123 456789</p>
</div>

<div class="footer">
  <p>© 2026 Pizzeria Mamma Mia</p>
</div>
`,
    solution: `<header>
  <h1>Pizzeria Mamma Mia</h1>
</header>

<nav>
  <a href="#karte">Speisekarte</a>
  <a href="#kontakt">Kontakt</a>
</nav>

<main>
  <h2 id="karte">Speisekarte</h2>
  <p>Margherita, Salami, Funghi – alles frisch aus dem Steinofen.</p>
  <h2 id="kontakt">Kontakt</h2>
  <p>Ruf an: 0123 456789</p>
</main>

<footer>
  <p>© 2026 Pizzeria Mamma Mia</p>
</footer>`,
    alternatives: [
      `<header class="header">
  <h1>Pizzeria Mamma Mia</h1>
</header>
<nav class="nav">
  <a href="#karte">Speisekarte</a>
  <a href="#kontakt">Kontakt</a>
</nav>
<main class="main">
  <h2 id="karte">Speisekarte</h2>
  <p>Margherita, Salami, Funghi – alles frisch aus dem Steinofen.</p>
  <h2 id="kontakt">Kontakt</h2>
  <p>Ruf an: 0123 456789</p>
</main>
<footer class="footer">
  <p>© 2026 Pizzeria Mamma Mia</p>
</footer>`,
      `<HEADER><h1>Pizzeria Mamma Mia</h1></HEADER>
<NAV><a href='#karte'>Speisekarte</a> <a href='#kontakt'>Kontakt</a></NAV>
<MAIN>
  <section id='karte'><h2>Speisekarte</h2><p>Margherita, Salami, Funghi – alles frisch aus dem Steinofen.</p></section>
  <section id='kontakt'><h2>Kontakt</h2><p>Ruf an: 0123 456789</p></section>
</MAIN>
<FOOTER><p>© 2026 Pizzeria Mamma Mia</p></FOOTER>`
    ],
    wrong: [
      `<header>
  <h1>Pizzeria Mamma Mia</h1>
</div>

<nav>
  <a href="#karte">Speisekarte</a>
  <a href="#kontakt">Kontakt</a>
</nav>

<main>
  <h2 id="karte">Speisekarte</h2>
  <p>Margherita, Salami, Funghi – alles frisch aus dem Steinofen.</p>
  <h2 id="kontakt">Kontakt</h2>
  <p>Ruf an: 0123 456789</p>
</main>

<footer>
  <p>© 2026 Pizzeria Mamma Mia</p>
</footer>`
    ],
    hints: [
      'Aus <code>&lt;div class="header"&gt;</code> wird <code>&lt;header&gt;</code> – und das <code>&lt;/div&gt;</code> darunter wird zu <code>&lt;/header&gt;</code>.',
      'Mach das für alle vier Kartons. Am Ende darf kein einziges <code>div</code> mehr im Code stehen.'
    ],
    checks: [
      { label: 'Es gibt einen &lt;header&gt; mit der h1', test: h => !!h.$('header h1') },
      { label: 'Es gibt eine &lt;nav&gt; mit den Links', test: h => h.$$('nav a').length >= 2 },
      { label: 'Es gibt ein &lt;main&gt; mit Speisekarte und Kontakt', test: h => !!h.$('main #karte') && !!h.$('main #kontakt') },
      { label: 'Es gibt einen &lt;footer&gt; mit dem ©-Hinweis', test: h => h.text('footer').includes('2026') },
      { label: 'Kein div mehr übrig – und alle neuen Tags sind sauber geschlossen', test: h => h.opens('div') === 0 && h.closes('div') === 0 && ['header', 'nav', 'main', 'footer'].every(t => h.balanced(t)) }
    ]
  },
  {
    id: 70,
    world: 7,
    type: 'projekt',
    xp: 50,
    title: 'BOSS: Die Band-Website',
    intro: `Boss-Level! Eure Schulband „Die Pausenklingeln“ braucht eine Website, und du baust den Aufbau: oben ein header mit Menü, in der Mitte der Hauptinhalt in Abschnitten, unten ein footer. Die Texte darfst du dir selbst ausdenken.`,
    example: '',
    task: `Bau im <code>&lt;body&gt;</code>:<ul><li>einen <code>&lt;header&gt;</code> mit einer <code>&lt;h1&gt;</code> (Bandname)</li><li>eine <code>&lt;nav&gt;</code> mit mindestens 2 Sprungmarken-Links (<code>href="#…"</code>)</li><li><b>ein</b> <code>&lt;main&gt;</code> mit mindestens 2 <code>&lt;section&gt;</code>s – jede mit eigener <code>id</code> und einer <code>&lt;h2&gt;</code></li><li>Jeder Link in der nav zeigt auf eine dieser ids.</li><li>einen <code>&lt;footer&gt;</code> mit ©-Hinweis, außerhalb von main</li></ul>Bonus (wird nicht geprüft): ein <code>&lt;article&gt;</code> oder <code>&lt;aside&gt;</code>.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Die Pausenklingeln</title>
</head>
<body>
  <!-- header mit h1 und nav -->

  <!-- main mit sections -->

  <!-- footer -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Die Pausenklingeln</title>
</head>
<body>
  <header>
    <h1>Die Pausenklingeln</h1>
    <nav>
      <a href="#band">Die Band</a>
      <a href="#termine">Termine</a>
    </nav>
  </header>

  <main>
    <section id="band">
      <h2>Die Band</h2>
      <p>Vier Leute, ein Proberaum im Keller der Schule und sehr viel Lautstärke.</p>
    </section>

    <section id="termine">
      <h2>Termine</h2>
      <ul>
        <li>12. Mai – Schulfest</li>
        <li>3. Juli – Abschlussparty</li>
      </ul>
    </section>
  </main>

  <footer>
    <p>© 2026 Die Pausenklingeln</p>
  </footer>
</body>
</html>`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Die Pausenklingeln</title>
</head>
<body>
  <header>
    <h1>Die Pausenklingeln</h1>
    <nav>
      <ul>
        <li><a href='#band'>Die Band</a></li>
        <li><a href='#termine'>Termine</a></li>
        <li><a href='#bericht'>Konzertbericht</a></li>
      </ul>
    </nav>
  </header>
  <main>
    <section id='band'>
      <h2>Die Band</h2>
      <p>Vier Leute und ein Proberaum.</p>
    </section>
    <section id='termine'>
      <h2>Termine</h2>
      <p>12. Mai – Schulfest</p>
    </section>
    <article id='bericht'>
      <h2>Konzertbericht</h2>
      <p>Die Aula war voll.</p>
    </article>
    <aside>
      <p>Unser Drummer übt auf Kochtöpfen.</p>
    </aside>
  </main>
  <footer>&copy; 2026 Die Pausenklingeln</footer>
</body>
</html>`,
      `<!DOCTYPE html>
<HTML>
<BODY>
  <HEADER><H1>Die Pausenklingeln</H1></HEADER>
  <NAV><A HREF="#band">Band</A> <A HREF="#songs">Songs</A></NAV>
  <MAIN>
    <SECTION ID="band"><H2>Band</H2><P>Wir sind vier.</P></SECTION>
    <SECTION ID="songs"><H2>Songs</H2><P>Pausenklingel-Blues</P></SECTION>
  </MAIN>
  <FOOTER><P>(c) 2026 Pausenklingeln</P></FOOTER>
</BODY>
</HTML>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Die Pausenklingeln</title>
</head>
<body>
  <header>
    <h1>Die Pausenklingeln</h1>
    <nav>
      <a href="#band">Die Band</a>
      <a href="#termin">Termine</a>
    </nav>
  </header>
  <main>
    <section id="band">
      <h2>Die Band</h2>
      <p>Vier Leute und ein Proberaum.</p>
    </section>
    <section id="termine">
      <h2>Termine</h2>
      <p>12. Mai – Schulfest</p>
    </section>
  </main>
  <footer>
    <p>© 2026 Die Pausenklingeln</p>
  </footer>
</body>
</html>`
    ],
    hints: [
      'Bau zuerst das Grobgerüst: <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code> – alle direkt im body. Dann füllst du jeden Bereich.',
      'Links und ids müssen zusammenpassen: <code>&lt;a href="#termine"&gt;</code> braucht <code>&lt;section id="termine"&gt;</code>.'
    ],
    checks: [
      { label: '&lt;header&gt; mit einer &lt;h1&gt;', test: h => h.balanced('header') && h.text('header h1').length > 0 },
      { label: 'Eine &lt;nav&gt; mit mindestens 2 Links auf <code>#…</code>', test: h => { const a = h.$$('nav a'); return h.balanced('nav') && a.length >= 2 && a.every(x => (x.getAttribute('href') || '').trim().startsWith('#')); } },
      { label: 'Genau ein &lt;main&gt;, sauber geschlossen', test: h => h.opens('main') === 1 && h.balanced('main') },
      { label: 'Mindestens 2 &lt;section&gt;s im main, jede mit id und &lt;h2&gt;', test: h => { const s = h.$$('main section'); return h.balanced('section') && s.length >= 2 && s.every(x => x.id && x.querySelector('h2')); } },
      { label: 'Jeder nav-Link zeigt auf eine id, die es gibt', test: h => { const a = h.$$('nav a'); return a.length >= 2 && a.every(x => { const v = (x.getAttribute('href') || '').trim(); return v.length > 1 && v[0] === '#' && !!h.doc.getElementById(v.slice(1)); }); } },
      { label: '&lt;footer&gt; mit ©-Hinweis, außerhalb von main', test: h => h.balanced('footer') && !h.$('main footer') && /©|\(c\)|copyright|20\d\d/i.test(h.text('footer')) }
    ],
    funFact: 'Fast jede große Website – von Nachrichtenseiten bis zu Online-Shops – nutzt genau diesen Aufbau aus header, nav, main und footer.'
  },

  // ───────────── Welt 8: CSS – Farbe ins Spiel ─────────────
  {
    id: 71,
    world: 8,
    type: 'lernen',
    xp: 10,
    title: 'Hallo CSS',
    intro: `Willkommen in <b>Welt 8</b> – jetzt kommt Farbe ins Spiel. HTML ist das <b>Gerüst</b> deiner Seite, <b>CSS</b> ist die <b>Gestaltung</b>: Farben, Schriftgrößen, Ausrichtung. Merksatz: <b>HTML sagt, was etwas ist – CSS sagt, wie es aussieht.</b> Am einfachsten geht es mit dem Attribut <code>style</code>. Darin steht: <b>Eigenschaft</b>, Doppelpunkt, <b>Wert</b>, Semikolon. Zum Beispiel <code>color: red;</code> für rote Schrift. Die Farbnamen sind englisch.`,
    example: `<h1 style="color: red;">Ich bin rot!</h1>`,
    task: `Färbe mit dem <code>style</code>-Attribut die Überschrift <code>&lt;h1&gt;</code> <b>blau</b> (<code>blue</code>) und den Absatz <b>grün</b> (<code>green</code>).`,
    starter: `<h1>Mein Lieblingsspiel</h1>
<p>Mario Kart – weil man da auch gegen die Lehrer gewinnen kann.</p>
`,
    solution: `<h1 style="color: blue;">Mein Lieblingsspiel</h1>
<p style="color: green;">Mario Kart – weil man da auch gegen die Lehrer gewinnen kann.</p>`,
    alternatives: [
      `<h1 style='color:blue'>Mein Lieblingsspiel</h1>
<p style='color:green'>Mario Kart – weil man da auch gegen die Lehrer gewinnen kann.</p>`,
      `<H1 STYLE="color: #0000ff;">Mein Lieblingsspiel</H1>
<P STYLE="COLOR: GREEN;">Mario Kart – weil man da auch gegen die Lehrer gewinnen kann.</P>`
    ],
    wrong: [
      `<h1 style="color: blau;">Mein Lieblingsspiel</h1>
<p style="color: grün;">Mario Kart – weil man da auch gegen die Lehrer gewinnen kann.</p>`
    ],
    hints: [
      'Das Attribut kommt in den Start-Tag, wie bei <code>href</code> oder <code>src</code>: <code>&lt;h1 style="…"&gt;</code>.',
      'Fast die Lösung: <code>&lt;h1 style="color: blue;"&gt;</code> und <code>&lt;p style="color: green;"&gt;</code>. Die Farben auf Englisch schreiben.'
    ],
    checks: [
      { label: 'Die &lt;h1&gt; hat ein <code>style</code>-Attribut', test: h => h.attr('h1', 'style') !== null },
      { label: 'Die Überschrift ist blau', test: h => h.cssIs('h1', 'color', 'blue') },
      { label: 'Der Absatz ist grün', test: h => h.cssIs('p', 'color', 'green') },
      { label: 'Die Texte sind noch da', test: h => h.text('h1').toLowerCase().includes('lieblingsspiel') && h.text('p').length > 0 }
    ],
    funFact: 'CSS wurde 1994 von Håkon Wium Lie vorgeschlagen – vorher konnte man Webseiten kaum gestalten.'
  },
  {
    id: 72,
    world: 8,
    type: 'lernen',
    xp: 15,
    title: 'Alles auf einmal: der style-Tag',
    intro: `Jedem Tag einzeln ein style-Attribut geben ist mühsam. Besser: Du schreibst dein CSS in einen <code>&lt;style&gt;</code>-Tag im <code>&lt;head&gt;</code>. Dort stehen <b>Regeln</b>: Zuerst der <b>Selektor</b> (welche Elemente gemeint sind), dann in geschweiften Klammern <code>{ }</code> die Eigenschaften. <code>p { color: green; }</code> färbt <b>alle</b> Absätze grün.`,
    example: `<style>
  p {
    color: green;
  }
</style>`,
    task: `Schreib im <code>&lt;head&gt;</code> ein <code>&lt;style&gt;</code> mit zwei Regeln: Alle Absätze <code>p</code> werden <b>lila</b> (<code>purple</code>), die Überschrift <code>h1</code> wird <b>orange</b> (<code>orange</code>). Benutze diesmal <b>keine</b> style-Attribute.`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
  <!-- Dein <style> hier hin -->
</head>
<body>
  <h1>Tagebuch der Klassenfahrt</h1>
  <p>Montag: Anreise, Zimmer bezogen, Pizza gegessen.</p>
  <p>Dienstag: Wanderung im Regen. Alle nass.</p>
  <p>Mittwoch: Freizeitpark mit Achterbahn.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
  <style>
    p {
      color: purple;
    }
    h1 {
      color: orange;
    }
  </style>
</head>
<body>
  <h1>Tagebuch der Klassenfahrt</h1>
  <p>Montag: Anreise, Zimmer bezogen, Pizza gegessen.</p>
  <p>Dienstag: Wanderung im Regen. Alle nass.</p>
  <p>Mittwoch: Freizeitpark mit Achterbahn.</p>
</body>
</html>`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
  <style>p{color:purple}h1{color:orange}</style>
</head>
<body>
  <h1>Tagebuch der Klassenfahrt</h1>
  <p>Montag: Anreise, Zimmer bezogen, Pizza gegessen.</p>
  <p>Dienstag: Wanderung im Regen. Alle nass.</p>
  <p>Mittwoch: Freizeitpark mit Achterbahn.</p>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
  <STYLE>
    H1 { color: #ffa500; }
    P { color: #800080; }
  </STYLE>
</head>
<body>
  <h1>Tagebuch der Klassenfahrt</h1>
  <p>Montag: Anreise, Zimmer bezogen, Pizza gegessen.</p>
  <p>Dienstag: Wanderung im Regen. Alle nass.</p>
  <p>Mittwoch: Freizeitpark mit Achterbahn.</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Klassenfahrt</title>
  <style>
    p {
      color: purple;

    h1 {
      color: orange;
    }
  </style>
</head>
<body>
  <h1>Tagebuch der Klassenfahrt</h1>
  <p>Montag: Anreise, Zimmer bezogen, Pizza gegessen.</p>
  <p>Dienstag: Wanderung im Regen. Alle nass.</p>
  <p>Mittwoch: Freizeitpark mit Achterbahn.</p>
</body>
</html>`
    ],
    hints: [
      'Ins head kommt: <code>&lt;style&gt;</code> … <code>&lt;/style&gt;</code>. Dazwischen stehen deine Regeln.',
      'Die Regeln: <code>p { color: purple; }</code> und <code>h1 { color: orange; }</code> – jede geschweifte Klammer muss wieder zugehen.'
    ],
    checks: [
      { label: 'Es gibt ein &lt;style&gt; im &lt;head&gt;', test: h => !!h.$('head style') && h.balanced('style') },
      { label: 'Alle drei Absätze sind lila', test: h => { const p = h.$$('p'); const c = h.css('p', 'color'); return p.length >= 3 && h.cssIs('p', 'color', 'purple') && p.every(e => h.doc.defaultView.getComputedStyle(e).color === c); } },
      { label: 'Die Überschrift ist orange', test: h => h.cssIs('h1', 'color', 'orange') },
      { label: 'Keine style-Attribute benutzt', test: h => !h.$('body [style]') }
    ],
    funFact: 'Der Name „Cascading“ (wie ein Wasserfall) kommt daher, dass mehrere Regeln übereinander fließen können – und eine gewinnt.'
  },
  {
    id: 73,
    world: 8,
    type: 'lernen',
    xp: 15,
    title: 'Farben: Namen und Hex-Codes',
    intro: `Farben kannst du auf zwei Arten angeben:<ul><li>mit einem <b>Farbnamen</b> auf Englisch, z. B. <code>tomato</code>, <code>gold</code> oder <code>hotpink</code></li><li>mit einem <b>Hex-Code</b>: eine Raute <code>#</code> und 6 Zeichen. Je zwei Zeichen stehen für Rot, Grün und Blau. <code>#ff0000</code> ist rot, <code>#000000</code> schwarz, <code>#ffffff</code> weiß.</li></ul>Hex-Codes findest du mit jedem Farbwähler, z. B. wenn du im Internet nach „color picker“ suchst.`,
    example: `h1 { color: tomato; }
h2 { color: #ff8800; }`,
    task: `Gib den Überschriften Farben:<ul><li><code>h1</code> bekommt den Farbnamen <code>tomato</code></li><li><code>h2</code> bekommt den Hex-Code <code>#1e90ff</code> (ein kräftiges Blau)</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Playlist</title>
  <style>
    /* Deine CSS-Regeln hier */
  </style>
</head>
<body>
  <h1>Meine Playlist</h1>
  <h2>Song der Woche</h2>
  <p>Läuft bei mir gerade in Dauerschleife.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Playlist</title>
  <style>
    h1 {
      color: tomato;
    }
    h2 {
      color: #1e90ff;
    }
  </style>
</head>
<body>
  <h1>Meine Playlist</h1>
  <h2>Song der Woche</h2>
  <p>Läuft bei mir gerade in Dauerschleife.</p>
</body>
</html>`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Playlist</title>
  <style>
    h1{color:Tomato}
    h2{color:#1E90FF}
  </style>
</head>
<body>
  <h1>Meine Playlist</h1>
  <h2>Song der Woche</h2>
  <p>Läuft bei mir gerade in Dauerschleife.</p>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Playlist</title>
  <style>
    h2 { color: #1e90ff; }
  </style>
</head>
<body>
  <h1 style="color: tomato;">Meine Playlist</h1>
  <h2>Song der Woche</h2>
  <p>Läuft bei mir gerade in Dauerschleife.</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Playlist</title>
  <style>
    h1 {
      color: tomato;
    }
    h2 {
      color: 1e90ff;
    }
  </style>
</head>
<body>
  <h1>Meine Playlist</h1>
  <h2>Song der Woche</h2>
  <p>Läuft bei mir gerade in Dauerschleife.</p>
</body>
</html>`
    ],
    hints: [
      'Zwei Regeln, jede nach dem Muster <code>selektor { color: wert; }</code>.',
      'Die Werte: <code>tomato</code> und <code>#1e90ff</code> – die Raute <code>#</code> gehört zum Hex-Code dazu.'
    ],
    checks: [
      { label: 'Die &lt;h1&gt; ist tomatenrot (<code>tomato</code>)', test: h => h.cssIs('h1', 'color', 'tomato') },
      { label: 'Die &lt;h2&gt; ist blau (<code>#1e90ff</code>)', test: h => h.cssIs('h2', 'color', '#1e90ff') },
      { label: 'Du hast einen Hex-Code mit # benutzt', test: h => h.raw(/#[0-9a-f]{6}\b/i) || h.raw(/#[0-9a-f]{3}\b/i) }
    ],
    funFact: 'Mit Hex-Codes kannst du über 16 Millionen Farben mischen – so viele kann dein Auge gar nicht alle unterscheiden.'
  },
  {
    id: 74,
    world: 8,
    type: 'lernen',
    xp: 15,
    title: 'Hintergrundfarbe: background-color',
    intro: `Mit <code>background-color</code> färbst du den <b>Hintergrund</b> – für die ganze Seite (<code>body</code>) oder für ein einzelnes Element. Zusammen mit <code>color</code> kannst du so einen „Dark Mode“ bauen. Achte auf <b>Kontrast</b>: Hell auf dunkel oder dunkel auf hell ist gut lesbar, gelb auf weiß nicht.`,
    example: `body {
  background-color: lightyellow;
}`,
    task: `Bau einen Dark Mode:<ul><li><code>body</code> bekommt <code>background-color: #222222;</code> und weiße Schrift (<code>color: white;</code>)</li><li><code>h1</code> bekommt den Hintergrund <code>purple</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Gaming-Corner</title>
  <style>
    /* Deine CSS-Regeln hier */
  </style>
</head>
<body>
  <h1>Gaming-Corner</h1>
  <p>Hier gibt es Tipps, Tricks und Bestenlisten.</p>
  <p>Heute: So schaffst du den Endgegner.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Gaming-Corner</title>
  <style>
    body {
      background-color: #222222;
      color: white;
    }
    h1 {
      background-color: purple;
    }
  </style>
</head>
<body>
  <h1>Gaming-Corner</h1>
  <p>Hier gibt es Tipps, Tricks und Bestenlisten.</p>
  <p>Heute: So schaffst du den Endgegner.</p>
</body>
</html>`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Gaming-Corner</title>
  <style>
    body{background-color:#222;color:#fff}
    h1{background-color:#800080}
  </style>
</head>
<body>
  <h1>Gaming-Corner</h1>
  <p>Hier gibt es Tipps, Tricks und Bestenlisten.</p>
  <p>Heute: So schaffst du den Endgegner.</p>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Gaming-Corner</title>
  <style>
    BODY {
      color: White;
      background-color: #222222;
    }
    H1 { background-color: Purple; }
  </style>
</head>
<body>
  <h1>Gaming-Corner</h1>
  <p>Hier gibt es Tipps, Tricks und Bestenlisten.</p>
  <p>Heute: So schaffst du den Endgegner.</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Gaming-Corner</title>
  <style>
    body {
      background-color: #222222
      color: white;
    }
    h1 {
      background-color: purple;
    }
  </style>
</head>
<body>
  <h1>Gaming-Corner</h1>
  <p>Hier gibt es Tipps, Tricks und Bestenlisten.</p>
  <p>Heute: So schaffst du den Endgegner.</p>
</body>
</html>`
    ],
    hints: [
      'In eine Regel passen mehrere Eigenschaften – jede in eine eigene Zeile, jede mit Semikolon am Ende.',
      'So geht es: <code>body { background-color: #222222; color: white; }</code> und <code>h1 { background-color: purple; }</code>'
    ],
    checks: [
      { label: 'Die Seite hat einen dunklen Hintergrund (<code>#222222</code>)', test: h => h.cssIs('body', 'background-color', '#222222') },
      { label: 'Die Schrift ist weiß', test: h => h.cssIs('p', 'color', 'white') },
      { label: 'Die &lt;h1&gt; hat einen lila Hintergrund', test: h => h.cssIs('h1', 'background-color', 'purple') }
    ],
    funFact: 'Viele finden Dark Mode abends angenehmer für die Augen – und bei manchen Handy-Bildschirmen spart er sogar Akku.'
  },
  {
    id: 75,
    world: 8,
    type: 'lernen',
    xp: 15,
    title: 'Schriftgröße: font-size',
    intro: `Mit <code>font-size</code> stellst du die <b>Schriftgröße</b> ein. Die einfachste Einheit ist <code>px</code> (Pixel, also Bildschirmpunkte). Normaler Text ist meist <code>16px</code> groß. Wichtig: Zahl und Einheit gehören <b>ohne Leerzeichen</b> zusammen – <code>20px</code> funktioniert, <code>20 px</code> nicht.`,
    example: `p {
  font-size: 18px;
}`,
    task: `Mach aus der Seite ein Plakat:<ul><li><code>h1</code> bekommt <code>font-size: 48px;</code></li><li><code>h2</code> bekommt <code>font-size: 30px;</code></li><li><code>p</code> bekommt <code>font-size: 20px;</code></li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Schulfest</title>
  <style>
    /* Deine CSS-Regeln hier */
  </style>
</head>
<body>
  <h1>Großes Schulfest!</h1>
  <h2>Freitag, 15 Uhr, auf dem Schulhof</h2>
  <p>Mit Live-Musik, Waffelstand und Lehrer-Fußballspiel.</p>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Schulfest</title>
  <style>
    h1 {
      font-size: 48px;
    }
    h2 {
      font-size: 30px;
    }
    p {
      font-size: 20px;
    }
  </style>
</head>
<body>
  <h1>Großes Schulfest!</h1>
  <h2>Freitag, 15 Uhr, auf dem Schulhof</h2>
  <p>Mit Live-Musik, Waffelstand und Lehrer-Fußballspiel.</p>
</body>
</html>`,
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Schulfest</title>
  <style>
    h1{font-size:48px}
    h2{font-size:30px}
    p{font-size:20px}
  </style>
</head>
<body>
  <h1>Großes Schulfest!</h1>
  <h2>Freitag, 15 Uhr, auf dem Schulhof</h2>
  <p>Mit Live-Musik, Waffelstand und Lehrer-Fußballspiel.</p>
</body>
</html>`,
      `<!DOCTYPE html>
<html>
<head>
  <title>Schulfest</title>
  <style>
    P { font-size: 20PX; }
    H2 { font-size: 30px; }
  </style>
</head>
<body>
  <h1 style="font-size: 48px;">Großes Schulfest!</h1>
  <h2>Freitag, 15 Uhr, auf dem Schulhof</h2>
  <p>Mit Live-Musik, Waffelstand und Lehrer-Fußballspiel.</p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Schulfest</title>
  <style>
    h1 {
      font-size: 48 px;
    }
    h2 {
      font-size: 30 px;
    }
    p {
      font-size: 20 px;
    }
  </style>
</head>
<body>
  <h1>Großes Schulfest!</h1>
  <h2>Freitag, 15 Uhr, auf dem Schulhof</h2>
  <p>Mit Live-Musik, Waffelstand und Lehrer-Fußballspiel.</p>
</body>
</html>`
    ],
    hints: [
      'Drei Regeln nach dem Muster <code>h1 { font-size: 48px; }</code>.',
      'Achte auf <code>px</code> direkt hinter der Zahl, ohne Leerzeichen: <code>30px</code> und <code>20px</code>.'
    ],
    checks: [
      { label: 'Die &lt;h1&gt; ist 48px groß', test: h => h.cssIs('h1', 'font-size', '48px') },
      { label: 'Die &lt;h2&gt; ist 30px groß', test: h => h.cssIs('h2', 'font-size', '30px') },
      { label: 'Der Absatz ist 20px groß', test: h => h.cssIs('p', 'font-size', '20px') }
    ],
    funFact: 'Wenn du Strg und + drückst, zoomt der Browser – und alle Schriftgrößen wachsen mit.'
  }
]);
