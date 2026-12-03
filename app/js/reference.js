/* HTML-Quest – Befehls-Lexikon (Spickzettel) */
window.REFERENCE = [
  { cat: 'Grundgerüst', icon: 'cat-grundgeruest', items: [
    { name: 'Grundgerüst', tag: '<!DOCTYPE html>', desc: 'Jede HTML-Seite beginnt so. <b>head</b> = unsichtbare Infos über die Seite, <b>body</b> = alles, was man sieht.',
      code: '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Meine Seite</title>\n  </head>\n  <body>\n    <h1>Hallo!</h1>\n  </body>\n</html>' },
    { name: 'Titel der Seite', tag: '<title>', desc: 'Steht im <b>head</b>. Wird oben im Browser-Tab angezeigt – nicht auf der Seite selbst.', code: '<title>Meine coole Seite</title>' },
    { name: 'Kommentar', tag: '<!-- -->', desc: 'Notiz für dich. Der Browser zeigt sie nicht an.', code: '<!-- Das sieht nur der Programmierer -->\n<p>Das sieht jeder.</p>' },
    { name: 'Zeichensatz', tag: '<meta charset>', desc: 'Sorgt dafür, dass ä, ö, ü und Emojis richtig angezeigt werden. Gehört in den head.', code: '<meta charset="UTF-8">' },
    { name: 'Handy-Ansicht', tag: '<meta viewport>', desc: 'Damit die Seite auf dem Handy nicht winzig aussieht. Gehört in den head.', code: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' },
    { name: 'Sprache', tag: 'lang="de"', desc: 'Sagt dem Browser (und Vorleseprogrammen), in welcher Sprache die Seite ist.', code: '<html lang="de">' }
  ]},
  { cat: 'Text', icon: 'cat-text', items: [
    { name: 'Überschriften', tag: '<h1> … <h6>', desc: '<b>h1</b> ist die wichtigste (nur einmal pro Seite), <b>h6</b> die kleinste. Nicht nach Größe, sondern nach Wichtigkeit wählen!', code: '<h1>Hauptüberschrift</h1>\n<h2>Kapitel</h2>\n<h3>Unterkapitel</h3>' },
    { name: 'Absatz', tag: '<p>', desc: 'Ein Textabsatz. Der Browser macht automatisch Abstand davor und danach.', code: '<p>Das ist ein Absatz.</p>\n<p>Und das ein zweiter.</p>' },
    { name: 'Fett (wichtig)', tag: '<strong>', desc: 'Markiert besonders wichtigen Text – wird fett angezeigt.', code: '<p>Das ist <strong>sehr wichtig</strong>!</p>' },
    { name: 'Kursiv (betont)', tag: '<em>', desc: 'Betont ein Wort – wird schräg angezeigt.', code: '<p>Ich mag <em>wirklich</em> Pizza.</p>' },
    { name: 'Zeilenumbruch', tag: '<br>', desc: 'Neue Zeile im selben Absatz. Hat kein End-Tag!', code: '<p>Rosen sind rot,<br>Veilchen sind blau.</p>' },
    { name: 'Trennlinie', tag: '<hr>', desc: 'Eine waagerechte Linie zum Trennen von Abschnitten. Kein End-Tag.', code: '<p>Teil 1</p>\n<hr>\n<p>Teil 2</p>' },
    { name: 'Markieren', tag: '<mark>', desc: 'Wie ein Textmarker.', code: '<p>Morgen ist <mark>Mathe-Test</mark>!</p>' },
    { name: 'Hoch- & Tiefgestellt', tag: '<sup> <sub>', desc: '<b>sup</b> = hochgestellt (x²), <b>sub</b> = tiefgestellt (H₂O).', code: '<p>a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup></p>\n<p>H<sub>2</sub>O</p>' },
    { name: 'Zitat (Block)', tag: '<blockquote>', desc: 'Ein längeres Zitat, eingerückt.', code: '<blockquote>Phantasie ist wichtiger als Wissen.</blockquote>' },
    { name: 'Zitat (kurz)', tag: '<q>', desc: 'Kurzes Zitat im Text – setzt automatisch Anführungszeichen.', code: '<p>Er sagte: <q>Bin gleich da!</q></p>' },
    { name: 'Code', tag: '<code> <pre>', desc: '<b>code</b> zeigt Programmcode, <b>pre</b> behält Leerzeichen und Zeilenumbrüche.', code: '<pre><code>&lt;p&gt;Hallo&lt;/p&gt;</code></pre>' },
    { name: 'Sonderzeichen', tag: '&lt; &gt; &amp;', desc: 'Um < oder > als Text zu zeigen, schreibst du &amp;lt; und &amp;gt;. Leerzeichen, das nicht umbricht: &amp;nbsp;', code: '<p>3 &lt; 5 und 5 &gt; 3</p>\n<p>Tom &amp; Jerry</p>' }
  ]},
  { cat: 'Listen', icon: 'cat-listen', items: [
    { name: 'Aufzählung', tag: '<ul> <li>', desc: '<b>ul</b> = unordered list (Punkte). Jeder Eintrag ist ein <b>li</b>.', code: '<ul>\n  <li>Milch</li>\n  <li>Brot</li>\n  <li>Schokolade</li>\n</ul>' },
    { name: 'Nummerierte Liste', tag: '<ol>', desc: '<b>ol</b> = ordered list (1., 2., 3.).', code: '<ol>\n  <li>Aufstehen</li>\n  <li>Frühstücken</li>\n  <li>Schule</li>\n</ol>' },
    { name: 'Liste anpassen', tag: 'start / reversed / type', desc: 'start="5" beginnt bei 5, reversed zählt rückwärts, type="A" nutzt Buchstaben.', code: '<ol reversed>\n  <li>Platz 3</li>\n  <li>Platz 2</li>\n  <li>Platz 1</li>\n</ol>' },
    { name: 'Verschachtelte Liste', tag: '<ul> in <li>', desc: 'Eine Liste in einem Listenpunkt – die innere Liste steht IM li.', code: '<ul>\n  <li>Obst\n    <ul>\n      <li>Apfel</li>\n      <li>Banane</li>\n    </ul>\n  </li>\n  <li>Gemüse</li>\n</ul>' },
    { name: 'Begriffsliste', tag: '<dl> <dt> <dd>', desc: 'Begriff (dt) und Erklärung (dd) – wie ein Wörterbuch.', code: '<dl>\n  <dt>HTML</dt>\n  <dd>Sprache für Webseiten</dd>\n  <dt>CSS</dt>\n  <dd>Sprache fürs Aussehen</dd>\n</dl>' }
  ]},
  { cat: 'Links', icon: 'cat-links', items: [
    { name: 'Link', tag: '<a href>', desc: '<b>href</b> sagt, wohin der Link führt.', code: '<a href="https://de.wikipedia.org">Zu Wikipedia</a>' },
    { name: 'Link in neuem Tab', tag: 'target="_blank"', desc: 'Öffnet den Link in einem neuen Tab.', code: '<a href="https://de.wikipedia.org" target="_blank">Wikipedia (neuer Tab)</a>' },
    { name: 'Sprungmarke', tag: 'href="#id"', desc: 'Springt zu einem Element mit dieser id auf derselben Seite.', code: '<a href="#ende">Zum Ende</a>\n<p style="height:300px">Viel Text …</p>\n<h2 id="ende">Ende</h2>' },
    { name: 'E-Mail-Link', tag: 'mailto:', desc: 'Öffnet das E-Mail-Programm.', code: '<a href="mailto:klasse10b@schule.de">Schreib uns!</a>' }
  ]},
  { cat: 'Bilder & GIFs', icon: 'cat-bilder', items: [
    { name: 'Bild', tag: '<img>', desc: '<b>src</b> = Pfad zum Bild, <b>alt</b> = Beschreibung (für Blinde und falls das Bild fehlt). Kein End-Tag!', code: '<img src="bilder/katze.svg" alt="Eine orange Katze">' },
    { name: 'Bildgröße', tag: 'width / height', desc: 'Größe in Pixeln. Gibst du nur eins an, bleibt das Verhältnis gleich.', code: '<img src="bilder/hund.svg" alt="Hund" width="100">' },
    { name: 'Bild als Link', tag: '<a><img></a>', desc: 'Pack das Bild einfach in einen Link.', code: '<a href="https://de.wikipedia.org/wiki/Pizza">\n  <img src="bilder/pizza.svg" alt="Pizza" width="80">\n</a>' },
    { name: 'Bild mit Unterschrift', tag: '<figure>', desc: '<b>figure</b> umschließt Bild + <b>figcaption</b> (Bildunterschrift).', code: '<figure>\n  <img src="bilder/berg.svg" alt="Berge" width="200">\n  <figcaption>Klassenfahrt in die Alpen</figcaption>\n</figure>' },
    { name: 'GIF einfügen', tag: '<img src="….gif">', desc: 'Ein GIF ist ein Bild, das sich bewegt. Du fügst es genauso ein wie jedes andere Bild.', code: '<img src="bilder/katze-winkt.gif" alt="Eine winkende Katze" width="120">' },
    { name: 'Bild aus dem Internet', tag: 'src="https://…"', desc: 'Rechtsklick auf ein Bild im Browser → <b>„Bildadresse kopieren“</b> → als src einfügen. Klappt nur mit Internet. Nimm nur Bilder, die du benutzen darfst!', code: '<img src="https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg" alt="Eine Katze" width="160">' },
    { name: 'Eigenes Bild', tag: 'src="foto.jpg"', desc: 'Wie bei einer echten Website: Bild über <b>„Bilder“</b> hochladen (oder in den Editor ziehen / kopieren und <b>Strg+V</b>) und dann einfach den <b>Dateinamen</b> als src schreiben. Beim Speichern als Projekt-ZIP liegt das Bild dann direkt neben <b>index.html</b>.', code: '<img src="urlaub.jpg" alt="Mein Urlaubsfoto" width="200">' },
    { name: 'Bild in einem Ordner', tag: 'src="ordner/foto.jpg"', desc: 'Liegt das Bild in einem Unterordner, schreibst du den Ordner mit Schrägstrich davor. Im Projekt-ZIP wird der Ordner automatisch angelegt.', code: '<img src="fotos/urlaub.jpg" alt="Mein Urlaubsfoto" width="200">' },
    { name: 'Bild mit Rahmen', tag: 'style="border…"', desc: 'Rahmen und runde Ecken für ein Bild – mit dem style-Attribut.', code: '<img src="bilder/hund.svg" alt="Hund" width="120" style="border: 4px solid black; border-radius: 16px;">' },
    { name: 'Tooltip am Bild', tag: 'title="…"', desc: 'Text, der erscheint, wenn die Maus über dem Bild ist.', code: '<img src="bilder/pizza.svg" alt="Pizza" width="100" title="Lecker!">' },
    { name: 'Mitgelieferte Bilder', tag: 'bilder/…', desc: 'Bilder: katze.svg, hund.svg, pizza.svg, berg.svg, rakete.svg, logo.svg – GIFs: katze-winkt.gif, hund-wedelt.gif, rakete-fliegt.gif, ball.gif, stern.gif, herz.gif', code: '<img src="bilder/rakete-fliegt.gif" alt="Rakete" width="80">\n<img src="bilder/ball.gif" alt="Ball" width="80">' }
  ]},
  { cat: 'Tabellen', icon: 'cat-tabellen', items: [
    { name: 'Tabelle', tag: '<table> <tr> <td>', desc: '<b>tr</b> = Zeile (table row), <b>td</b> = Zelle (table data).', code: '<table border="1">\n  <tr>\n    <td>Anna</td>\n    <td>16</td>\n  </tr>\n  <tr>\n    <td>Ben</td>\n    <td>15</td>\n  </tr>\n</table>' },
    { name: 'Kopfzelle', tag: '<th>', desc: 'Überschrift einer Spalte – fett und zentriert.', code: '<table border="1">\n  <tr><th>Name</th><th>Alter</th></tr>\n  <tr><td>Anna</td><td>16</td></tr>\n</table>' },
    { name: 'Tabellentitel', tag: '<caption>', desc: 'Titel der Tabelle, direkt nach &lt;table&gt;.', code: '<table border="1">\n  <caption>Noten</caption>\n  <tr><td>Mathe</td><td>2</td></tr>\n</table>' },
    { name: 'Tabellenbereiche', tag: '<thead> <tbody> <tfoot>', desc: 'Teilt die Tabelle in Kopf, Inhalt und Fuß.', code: '<table border="1">\n  <thead><tr><th>Fach</th><th>Note</th></tr></thead>\n  <tbody><tr><td>Bio</td><td>1</td></tr></tbody>\n  <tfoot><tr><td>Schnitt</td><td>1,0</td></tr></tfoot>\n</table>' },
    { name: 'Zellen verbinden', tag: 'colspan / rowspan', desc: '<b>colspan="2"</b> = Zelle über 2 Spalten, <b>rowspan="2"</b> = über 2 Zeilen.', code: '<table border="1">\n  <tr><th colspan="2">Montag</th></tr>\n  <tr><td>Mathe</td><td>Deutsch</td></tr>\n</table>' }
  ]},
  { cat: 'Formulare', icon: 'cat-formulare', items: [
    { name: 'Formular', tag: '<form>', desc: 'Umschließt alle Eingabefelder.', code: '<form>\n  <input type="text">\n  <button>Senden</button>\n</form>' },
    { name: 'Textfeld + Beschriftung', tag: '<label> <input>', desc: '<b>for</b> beim label muss gleich der <b>id</b> des Felds sein. Dann kann man auch auf den Text klicken.', code: '<label for="name">Dein Name:</label>\n<input type="text" id="name" placeholder="z. B. Lena">' },
    { name: 'Eingabe-Typen', tag: 'type="…"', desc: 'email, password, number, date, color, range … der Browser hilft dann automatisch.', code: '<input type="email" placeholder="E-Mail"><br>\n<input type="password" placeholder="Passwort"><br>\n<input type="number" min="1" max="10"><br>\n<input type="date"><br>\n<input type="color">' },
    { name: 'Checkbox', tag: 'type="checkbox"', desc: 'Kästchen zum Anhaken – mehrere möglich.', code: '<input type="checkbox" id="pizza">\n<label for="pizza">Pizza</label>\n<input type="checkbox" id="pasta">\n<label for="pasta">Pasta</label>' },
    { name: 'Auswahlknopf', tag: 'type="radio"', desc: 'Nur EINE Auswahl möglich – alle brauchen den gleichen <b>name</b>.', code: '<input type="radio" name="klasse" id="a"> <label for="a">10a</label>\n<input type="radio" name="klasse" id="b"> <label for="b">10b</label>' },
    { name: 'Auswahlliste', tag: '<select> <option>', desc: 'Ein Dropdown-Menü.', code: '<select>\n  <option>Mathe</option>\n  <option>Deutsch</option>\n  <option>Sport</option>\n</select>' },
    { name: 'Großes Textfeld', tag: '<textarea>', desc: 'Für längere Texte. Hat ein End-Tag!', code: '<textarea rows="4" cols="30" placeholder="Deine Nachricht"></textarea>' },
    { name: 'Knopf & Pflichtfeld', tag: '<button> required', desc: '<b>required</b> = Feld muss ausgefüllt werden, sonst geht das Absenden nicht.', code: '<form>\n  <input type="text" required>\n  <button type="submit">Abschicken</button>\n</form>' }
  ]},
  { cat: 'Struktur', icon: 'cat-struktur', items: [
    { name: 'Container', tag: '<div>', desc: 'Eine unsichtbare Box, um Dinge zu gruppieren (z. B. für CSS).', code: '<div style="background:#ffe066;padding:10px">\n  <p>Ich bin in einer Box</p>\n</div>' },
    { name: 'Text-Stück', tag: '<span>', desc: 'Wie div, aber mitten im Text (bleibt in der Zeile).', code: '<p>Ich mag <span style="color:red">rot</span>.</p>' },
    { name: 'id & class', tag: 'id="" class=""', desc: '<b>id</b> = einmalig auf der Seite. <b>class</b> = dürfen viele Elemente haben.', code: '<p id="intro">Einleitung</p>\n<p class="info">Info 1</p>\n<p class="info">Info 2</p>' },
    { name: 'Kopfbereich', tag: '<header>', desc: 'Oberer Bereich: Logo, Titel, oft Menü.', code: '<header>\n  <h1>Meine Seite</h1>\n</header>' },
    { name: 'Navigation', tag: '<nav>', desc: 'Das Menü mit Links.', code: '<nav>\n  <a href="#start">Start</a> |\n  <a href="#ueber">Über mich</a>\n</nav>' },
    { name: 'Hauptinhalt', tag: '<main>', desc: 'Der wichtigste Inhalt. Nur einmal pro Seite.', code: '<main>\n  <p>Hier steht das Wichtigste.</p>\n</main>' },
    { name: 'Abschnitt', tag: '<section>', desc: 'Ein Kapitel der Seite, meist mit Überschrift.', code: '<section>\n  <h2>Hobbys</h2>\n  <p>Fußball und Gaming.</p>\n</section>' },
    { name: 'Artikel', tag: '<article>', desc: 'Ein eigenständiger Inhalt, z. B. ein Blogpost oder eine Nachricht.', code: '<article>\n  <h2>Schulfest war mega</h2>\n  <p>Am Freitag …</p>\n</article>' },
    { name: 'Seitenleiste', tag: '<aside>', desc: 'Zusatzinfos neben dem Hauptinhalt.', code: '<aside>\n  <p>Tipp: Morgen ist hitzefrei!</p>\n</aside>' },
    { name: 'Fußbereich', tag: '<footer>', desc: 'Unterer Bereich: Impressum, Kontakt, ©.', code: '<footer>\n  <p>© 2026 Klasse 10b</p>\n</footer>' }
  ]},
  { cat: 'CSS: Farbe & Schrift', icon: 'cat-css', items: [
    { name: 'style-Attribut', tag: 'style=""', desc: 'CSS direkt an einem Element. Schreibweise: <b>eigenschaft: wert;</b>', code: '<p style="color: blue; font-size: 24px;">Blau und groß</p>' },
    { name: 'style-Bereich', tag: '<style>', desc: 'CSS für die ganze Seite, steht im head. Gilt für alle passenden Elemente.', code: '<style>\n  h1 { color: purple; }\n  p { color: gray; }\n</style>\n<h1>Lila</h1>\n<p>Grau</p>' },
    { name: 'Textfarbe', tag: 'color', desc: 'Farbnamen (red), Hex (#ff0000) oder rgb(255,0,0).', code: '<p style="color: tomato">tomato</p>\n<p style="color: #22aa88">#22aa88</p>' },
    { name: 'Hintergrund', tag: 'background-color', desc: 'Hintergrundfarbe eines Elements.', code: '<p style="background-color: yellow">Gelb hinterlegt</p>' },
    { name: 'Schriftgröße', tag: 'font-size', desc: 'Größe der Schrift, z. B. 12px, 2em.', code: '<p style="font-size: 30px">Groß!</p>' },
    { name: 'Schriftart', tag: 'font-family', desc: 'Mehrere angeben – falls die erste fehlt, nimmt der Browser die nächste.', code: '<p style="font-family: Georgia, serif">Elegant</p>\n<p style="font-family: Arial, sans-serif">Modern</p>' },
    { name: 'Ausrichtung', tag: 'text-align', desc: 'left, center, right oder justify.', code: '<h2 style="text-align: center">Mittig</h2>' },
    { name: 'Fett / Kursiv per CSS', tag: 'font-weight / font-style', desc: 'Nur fürs Aussehen (ohne Bedeutung).', code: '<p style="font-weight: bold">fett</p>\n<p style="font-style: italic">kursiv</p>' },
    { name: 'Klassen-Selektor', tag: '.klasse { }', desc: 'Punkt + Klassenname: trifft alle Elemente mit dieser class.', code: '<style>\n  .wichtig { color: red; font-weight: bold; }\n</style>\n<p class="wichtig">Achtung!</p>\n<p>Normal</p>' },
    { name: 'ID-Selektor', tag: '#id { }', desc: 'Raute + id: trifft genau ein Element.', code: '<style>\n  #titel { color: teal; }\n</style>\n<h1 id="titel">Türkis</h1>' }
  ]},
  { cat: 'CSS: Abstände & Rahmen', icon: 'cat-layout', items: [
    { name: 'Innenabstand', tag: 'padding', desc: 'Abstand zwischen Inhalt und Rand – innen.', code: '<p style="background:#d0ebff; padding: 20px">Viel Platz innen</p>' },
    { name: 'Außenabstand', tag: 'margin', desc: 'Abstand zu anderen Elementen – außen. <b>margin: 0 auto</b> zentriert eine Box mit Breite.', code: '<p style="background:#ffe066; margin: 30px">Abstand außen</p>' },
    { name: 'Rahmen', tag: 'border', desc: 'Dicke, Art und Farbe: <b>border: 2px solid black</b>', code: '<p style="border: 3px dashed hotpink; padding: 10px">Gestrichelt</p>' },
    { name: 'Runde Ecken', tag: 'border-radius', desc: 'Rundet die Ecken ab. 50% macht aus einem Quadrat einen Kreis.', code: '<div style="background:#7c5cff;color:white;padding:20px;border-radius:16px">Rund!</div>' },
    { name: 'Breite', tag: 'width / max-width', desc: 'Breite einer Box. max-width = höchstens so breit.', code: '<div style="background:#b2f2bb; width: 200px">200px breit</div>' },
    { name: 'Flexbox', tag: 'display: flex', desc: 'Stellt die Kinder nebeneinander. Super für Menüs und Karten.', code: '<div style="display:flex; gap:10px">\n  <div style="background:#ffc9c9;padding:10px">1</div>\n  <div style="background:#a5d8ff;padding:10px">2</div>\n  <div style="background:#b2f2bb;padding:10px">3</div>\n</div>' },
    { name: 'Flex ausrichten', tag: 'justify-content / align-items', desc: 'justify-content: waagerecht (center, space-between …), align-items: senkrecht.', code: '<div style="display:flex; justify-content:space-between; background:#eee; padding:10px">\n  <span>Links</span><span>Mitte</span><span>Rechts</span>\n</div>' },
    { name: 'Abstand zwischen Kindern', tag: 'gap', desc: 'Abstand zwischen Flex- oder Grid-Elementen.', code: '<div style="display:flex; gap:30px">\n  <b>A</b><b>B</b><b>C</b>\n</div>' },
    { name: 'Hover-Effekt', tag: ':hover', desc: 'Stil, wenn die Maus darüber ist.', code: '<style>\n  button:hover { background: gold; }\n</style>\n<button>Fahr über mich</button>' },
    { name: 'Schatten', tag: 'box-shadow', desc: 'Schatten unter einer Box: x y Unschärfe Farbe.', code: '<div style="padding:20px; box-shadow: 0 4px 12px rgba(0,0,0,.3)">Schwebt!</div>' }
  ]},
  { cat: 'Video & Ton', icon: 'cat-medien', items: [
    { name: 'Video', tag: '<video>', desc: '<b>controls</b> zeigt Play/Pause-Knöpfe.', code: '<video src="film.mp4" controls width="300"></video>' },
    { name: 'Audio', tag: '<audio>', desc: 'Spielt Musik oder Töne ab.', code: '<audio src="song.mp3" controls></audio>' },
    { name: 'YouTube-Video', tag: '<iframe>', desc: 'Bei YouTube unter dem Video: <b>Teilen → Einbetten</b> → Code kopieren und einfügen. Braucht Internet.', code: '<iframe width="320" height="180" src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="YouTube-Video" allowfullscreen></iframe>' },
    { name: 'Eingebettete Seite', tag: '<iframe>', desc: 'Zeigt eine andere Webseite (z. B. YouTube oder eine Karte) in deiner Seite.', code: '<iframe src="https://de.wikipedia.org" width="300" height="200"></iframe>' }
  ]}
];
