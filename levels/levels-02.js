window.LEVELS = (window.LEVELS || []).concat([
  /* ===================== Welt 3 „Listen“ (Fortsetzung) ===================== */
  {
    id: 26,
    world: 3,
    type: 'fehler',
    xp: 15,
    title: 'Listen-Chaos beheben',
    intro: `Listen sehen harmlos aus, aber hier schleichen sich gern Fehler ein. Die drei Klassiker: <ul><li>ein <code>&lt;li&gt;</code> steht ganz allein, ohne <code>&lt;ul&gt;</code> oder <code>&lt;ol&gt;</code> drumherum,</li><li>ein <code>&lt;li&gt;</code> wird nicht geschlossen,</li><li>die Liste wird mit dem falschen End-Tag geschlossen (z. B. <code>&lt;ol&gt;</code> … <code>&lt;/ul&gt;</code>).</li></ul>Ein <code>&lt;li&gt;</code> ist wie ein Schüler ohne Klasse – es braucht immer eine Liste als Zuhause.`,
    example: `<ul>
  <li>Punkt 1</li>
  <li>Punkt 2</li>
</ul>`,
    task: `Im Code stecken <b>3 Fehler</b>. Finde und behebe sie:<ul><li>Die Hobbys sollen eine <b>ungeordnete Liste</b> sein.</li><li>Jeder Listenpunkt braucht sein End-Tag <code>&lt;/li&gt;</code>.</li><li>Jede Liste muss mit dem passenden End-Tag geschlossen werden.</li></ul>`,
    starter: `<h2>Meine Hobbys</h2>
  <li>Zocken</li>
  <li>Basketball
  <li>Gitarre</li>

<h2>Meine Morgenroutine</h2>
<ol>
  <li>Aufstehen</li>
  <li>Frühstücken</li>
  <li>Zur Schule fahren</li>
</ul>
`,
    solution: `<h2>Meine Hobbys</h2>
<ul>
  <li>Zocken</li>
  <li>Basketball</li>
  <li>Gitarre</li>
</ul>

<h2>Meine Morgenroutine</h2>
<ol>
  <li>Aufstehen</li>
  <li>Frühstücken</li>
  <li>Zur Schule fahren</li>
</ol>
`,
    hints: [
      'Schau dir an, was um die Hobbys herum fehlt – und wie die zweite Liste anfängt und aufhört.',
      'Pack die Hobbys in <code>&lt;ul&gt;</code> … <code>&lt;/ul&gt;</code>, schließ „Basketball“ mit <code>&lt;/li&gt;</code> und ersetze das letzte <code>&lt;/ul&gt;</code> durch <code>&lt;/ol&gt;</code>.'
    ],
    alternatives: [
      `<h2>Meine Hobbys</h2>
<UL>
  <LI>Zocken</LI>
  <LI>Basketball</LI>
  <LI>Gitarre</LI>
</UL>

<h2>Meine Morgenroutine</h2>
<OL>
  <LI>Aufstehen</LI>
  <LI>Frühstücken</LI>
  <LI>Zur Schule fahren</LI>
</OL>`
    ],
    wrong: [
      `<h2>Meine Hobbys</h2>
<ul>
  <li>Zocken</li>
  <li>Basketball</li>
  <li>Gitarre</li>
</ul>

<h2>Meine Morgenroutine</h2>
<ol>
  <li>Aufstehen</li>
  <li>Frühstücken</li>
  <li>Zur Schule fahren</li>
</ul>`
    ],
    checks: [
      { label: 'Die Hobbys (Zocken, Basketball, Gitarre) stehen in einer &lt;ul&gt;', test: h => { const t = h.$$('ul li').map(li => li.textContent.toLowerCase()); return ['zocken', 'basketball', 'gitarre'].every(w => t.some(x => x.includes(w))); } },
      { label: 'Jedes &lt;li&gt; steht in einer Liste (&lt;ul&gt; oder &lt;ol&gt;)', test: h => h.$$('li').length > 0 && h.$$('li').every(li => li.parentElement && /^(UL|OL)$/.test(li.parentElement.tagName)) },
      { label: 'Jedes &lt;li&gt; wird mit &lt;/li&gt; geschlossen', test: h => h.opens('li') >= 6 && h.balanced('li') },
      { label: '&lt;ol&gt; wird mit &lt;/ol&gt; geschlossen', test: h => h.balanced('ol') },
      { label: '&lt;ul&gt; wird mit &lt;/ul&gt; geschlossen', test: h => h.balanced('ul') }
    ],
    funFact: 'Browser sind extrem nachsichtig und zeigen oft trotzdem etwas an. Aber Screenreader und Suchmaschinen verlassen sich auf sauberen Code!'
  },
  {
    id: 27,
    world: 3,
    type: 'verbessern',
    xp: 20,
    title: 'Fake-Liste reparieren',
    intro: `Manche bauen Listen mit Bindestrichen und <code>&lt;br&gt;</code>. Sieht im Browser fast okay aus – ist aber keine echte Liste! Der Browser (und ein Screenreader) weiß nicht, dass das zusammengehört. Mit <code>&lt;ul&gt;</code> und <code>&lt;li&gt;</code> gibt es die Aufzählungspunkte automatisch – und du sparst dir das Bindestrich-Getippe.`,
    example: `<!-- schlecht -->
<p>- Eins<br>- Zwei</p>

<!-- gut -->
<ul>
  <li>Eins</li>
  <li>Zwei</li>
</ul>`,
    task: `Mach aus der Packliste eine <b>echte ungeordnete Liste</b> mit <code>&lt;ul&gt;</code> und vier <code>&lt;li&gt;</code>. Die Bindestriche und alle <code>&lt;br&gt;</code> sollen verschwinden. Die Überschrift bleibt.`,
    starter: `<h2>Packliste Klassenfahrt</h2>
<p>
  - Schlafsack<br>
  - Zahnbürste<br>
  - Taschenlampe<br>
  - Snacks
</p>
`,
    solution: `<h2>Packliste Klassenfahrt</h2>
<ul>
  <li>Schlafsack</li>
  <li>Zahnbürste</li>
  <li>Taschenlampe</li>
  <li>Snacks</li>
</ul>
`,
    hints: [
      'Ersetze das <code>&lt;p&gt;</code> durch <code>&lt;ul&gt;</code> und jede Zeile durch ein <code>&lt;li&gt;</code>.',
      'So fängt es an: <code>&lt;ul&gt;&lt;li&gt;Schlafsack&lt;/li&gt;&lt;li&gt;Zahnbürste&lt;/li&gt;</code> … und am Ende <code>&lt;/ul&gt;</code>.'
    ],
    alternatives: [
      `<h2>Packliste Klassenfahrt</h2>
<UL>
  <LI>Schlafsack</LI>
  <LI>Zahnbürste</LI>
  <LI>Taschenlampe</LI>
  <LI>Snacks</LI>
</UL>`
    ],
    wrong: [
      `<h2>Packliste Klassenfahrt</h2>
<ul>
  <li>- Schlafsack</li>
  <li>- Zahnbürste</li>
  <li>- Taschenlampe</li>
  <li>- Snacks</li>
</ul>`
    ],
    checks: [
      { label: 'Es gibt eine &lt;ul&gt;', test: h => !!h.$('ul') },
      { label: 'Die Liste hat 4 Punkte', test: h => h.$$('ul li').length === 4 },
      { label: 'Alle vier Sachen sind dabei (Schlafsack, Zahnbürste, Taschenlampe, Snacks)', test: h => { const t = h.$$('li').map(li => li.textContent.toLowerCase()); return ['schlafsack', 'zahnbürste', 'taschenlampe', 'snacks'].every(w => t.some(x => x.includes(w))); } },
      { label: 'Keine &lt;br&gt; mehr im Code', test: h => h.opens('br') === 0 },
      { label: 'Keine Bindestriche mehr vor den Punkten', test: h => h.$$('li').length > 0 && h.$$('li').every(li => !/^\s*[-–]/.test(li.textContent)) }
    ],
    funFact: 'Screenreader sagen bei einer echten Liste an: „Liste mit 4 Einträgen“. Bei der Fake-Liste hören Blinde nur einen langen Satz mit vielen „Strich“.'
  },
  {
    id: 28,
    world: 3,
    type: 'lernen',
    xp: 15,
    title: 'Rezept: ul trifft ol',
    intro: `Wann nimmst du welche Liste? Faustregel: <ul><li><b>Reihenfolge egal</b> → <code>&lt;ul&gt;</code> (z. B. Zutaten – ob du erst Mehl oder erst Milch kaufst, ist egal).</li><li><b>Reihenfolge wichtig</b> → <code>&lt;ol&gt;</code> (z. B. Kochschritte – erst backen, dann essen).</li></ul>Auf einer Seite dürfen natürlich beide Listen vorkommen.`,
    example: `<h2>Zutaten</h2>
<ul>
  <li>Toast</li>
  <li>Käse</li>
</ul>
<h2>Zubereitung</h2>
<ol>
  <li>Käse auf Toast legen</li>
  <li>Ab in den Toaster</li>
</ol>`,
    task: `Vervollständige das Pancake-Rezept:<ul><li>Unter „Zutaten“ eine <code>&lt;ul&gt;</code> mit <b>Mehl</b>, <b>Milch</b> und <b>Eier</b>.</li><li>Unter „Zubereitung“ eine <code>&lt;ol&gt;</code> mit mindestens <b>3 Schritten</b> (eigene Texte).</li></ul>`,
    starter: `<h1>Pancakes</h1>

<h2>Zutaten</h2>
<!-- ungeordnete Liste hier -->

<h2>Zubereitung</h2>
<!-- nummerierte Liste hier -->
`,
    solution: `<h1>Pancakes</h1>

<h2>Zutaten</h2>
<ul>
  <li>Mehl</li>
  <li>Milch</li>
  <li>Eier</li>
</ul>

<h2>Zubereitung</h2>
<ol>
  <li>Alles in einer Schüssel verrühren</li>
  <li>Teig in die heiße Pfanne geben</li>
  <li>Einmal wenden und genießen</li>
</ol>
`,
    hints: [
      'Zutaten = Reihenfolge egal = <code>&lt;ul&gt;</code>. Schritte = Reihenfolge wichtig = <code>&lt;ol&gt;</code>.',
      'Zutaten: <code>&lt;ul&gt;&lt;li&gt;Mehl&lt;/li&gt;&lt;li&gt;Milch&lt;/li&gt;&lt;li&gt;Eier&lt;/li&gt;&lt;/ul&gt;</code> – die Schritte genauso, nur mit <code>&lt;ol&gt;</code>.'
    ],
    alternatives: [
      `<h1>Pancakes</h1>

<h2>Zutaten</h2>
<UL>
  <LI>200 g Mehl</LI>
  <LI>300 ml Milch</LI>
  <LI>2 Eier</LI>
</UL>

<h2>Zubereitung</h2>
<OL>
  <LI>Verrühren</LI>
  <LI>Braten</LI>
  <LI>Essen</LI>
</OL>`
    ],
    wrong: [
      `<h1>Pancakes</h1>

<h2>Zutaten</h2>
<ol>
  <li>Mehl</li>
  <li>Milch</li>
  <li>Eier</li>
</ol>

<h2>Zubereitung</h2>
<ol>
  <li>Verrühren</li>
  <li>Braten</li>
  <li>Essen</li>
</ol>`
    ],
    checks: [
      { label: 'Es gibt eine &lt;ul&gt; mit mindestens 3 Punkten', test: h => h.$$('ul').some(u => u.querySelectorAll('li').length >= 3) },
      { label: 'Mehl, Milch und Eier stehen in der &lt;ul&gt;', test: h => { const t = h.$$('ul li').map(li => li.textContent.toLowerCase()); return ['mehl', 'milch', 'eier'].every(w => t.some(x => x.includes(w))); } },
      { label: 'Es gibt eine &lt;ol&gt; mit mindestens 3 Schritten', test: h => h.$$('ol').some(o => o.querySelectorAll('li').length >= 3) },
      { label: 'Alle Listenpunkte haben Text', test: h => h.$$('li').length > 0 && h.$$('li').every(li => li.textContent.trim().length > 0) }
    ],
    funFact: 'Eine ol darf auch innerhalb einer ul stecken und umgekehrt – du kannst die beiden Listenarten beliebig mischen.'
  },
  {
    id: 29,
    world: 3,
    type: 'fehler',
    xp: 20,
    title: 'Fehlerjagd: Verschachtelt & definiert',
    intro: `Zwei fiese Fehler, die auch Profis passieren: <ul><li>Eine <b>Unterliste</b> gehört immer <b>in</b> ein <code>&lt;li&gt;</code> – nicht einfach daneben in die äußere Liste.</li><li>In einer Definitionsliste <code>&lt;dl&gt;</code> ist <code>&lt;dt&gt;</code> der <b>Begriff</b> und <code>&lt;dd&gt;</code> die <b>Erklärung</b>. Die beiden darf man nicht verwechseln.</li></ul>`,
    example: `<ul>
  <li>Obst
    <ul>
      <li>Apfel</li>
    </ul>
  </li>
</ul>`,
    task: `Im Code sind <b>2 Fehler</b>:<ul><li>Die Unterliste mit Mario Kart und Zelda steht nicht im <code>&lt;li&gt;</code> von „Nintendo“.</li><li>In der Gamer-Wörterliste ist eine Erklärung falsch ausgezeichnet.</li></ul>Behebe beide!`,
    starter: `<h2>Meine Games</h2>
<ul>
  <li>Nintendo</li>
  <ul>
    <li>Mario Kart</li>
    <li>Zelda</li>
  </ul>
  <li>PC</li>
</ul>

<h2>Gamer-Wörterbuch</h2>
<dl>
  <dt>NPC</dt>
  <dt>Eine Figur, die vom Computer gesteuert wird.</dt>
  <dt>Respawn</dt>
  <dd>Nach dem Ausscheiden wieder ins Spiel kommen.</dd>
</dl>
`,
    solution: `<h2>Meine Games</h2>
<ul>
  <li>Nintendo
    <ul>
      <li>Mario Kart</li>
      <li>Zelda</li>
    </ul>
  </li>
  <li>PC</li>
</ul>

<h2>Gamer-Wörterbuch</h2>
<dl>
  <dt>NPC</dt>
  <dd>Eine Figur, die vom Computer gesteuert wird.</dd>
  <dt>Respawn</dt>
  <dd>Nach dem Ausscheiden wieder ins Spiel kommen.</dd>
</dl>
`,
    hints: [
      'Das <code>&lt;/li&gt;</code> hinter „Nintendo“ ist zu früh dran. Und: Ist „Eine Figur, die …“ ein Begriff oder eine Erklärung?',
      'Schreib <code>&lt;li&gt;Nintendo</code>, dann die Unterliste, dann erst <code>&lt;/li&gt;</code>. Die Erklärung zu NPC gehört in <code>&lt;dd&gt;</code> … <code>&lt;/dd&gt;</code>.'
    ],
    alternatives: [
      `<h2>Meine Games</h2>
<ul>
  <li>Nintendo <ul><li>Mario Kart</li><li>Zelda</li></ul></li>
  <li>PC</li>
</ul>

<h2>Gamer-Wörterbuch</h2>
<DL>
  <DT>NPC</DT>
  <DD>Eine Figur, die vom Computer gesteuert wird.</DD>
  <DT>Respawn</DT>
  <DD>Nach dem Ausscheiden wieder ins Spiel kommen.</DD>
</DL>`
    ],
    wrong: [
      `<h2>Meine Games</h2>
<ul>
  <li>Nintendo</li>
  <ul>
    <li>Mario Kart</li>
    <li>Zelda</li>
  </ul>
  <li>PC</li>
</ul>

<h2>Gamer-Wörterbuch</h2>
<dl>
  <dt>NPC</dt>
  <dd>Eine Figur, die vom Computer gesteuert wird.</dd>
  <dt>Respawn</dt>
  <dd>Nach dem Ausscheiden wieder ins Spiel kommen.</dd>
</dl>`
    ],
    checks: [
      { label: 'Die Unterliste steht in einem &lt;li&gt;', test: h => { const inner = h.$$('ul ul, ol ul, ul ol, ol ol'); return inner.length > 0 && inner.every(l => l.parentElement.tagName === 'LI'); } },
      { label: 'Mario Kart und Zelda hängen unter „Nintendo“', test: h => h.$$('li > ul, li > ol').some(u => /nintendo/i.test(u.parentElement.textContent) && /mario kart/i.test(u.textContent) && /zelda/i.test(u.textContent)) },
      { label: 'Die Erklärung zu NPC steht in einem &lt;dd&gt;', test: h => h.$$('dl dd').some(d => /computer/i.test(d.textContent)) },
      { label: 'Kein &lt;dt&gt; enthält mehr eine Erklärung', test: h => h.$$('dt').length > 0 && h.$$('dt').every(d => !/computer/i.test(d.textContent)) }
    ],
    funFact: 'NPC steht für „Non-Player Character“ – inzwischen sagt man das auch über Leute, die immer nur dasselbe sagen.'
  },
  {
    id: 30,
    world: 3,
    type: 'projekt',
    xp: 50,
    title: 'BOSS: Top 5 & Einkaufszettel',
    intro: `Boss-Level! Jetzt zeigst du alles, was du über Listen weißt. Du baust eine Seite mit deinem persönlichen <b>Top-5-Countdown</b> (von Platz 5 runter auf Platz 1 – wie bei einer Chart-Show) und einem <b>Einkaufszettel</b> für die Klassenparty, bei dem ein Punkt eine Unterliste hat.`,
    example: `<ol reversed>
  <li>Platz 5</li>
  <li>...</li>
</ol>`,
    task: `Baue im Grundgerüst:<ul><li>eine <code>&lt;h1&gt;</code> mit eigenem Titel,</li><li>zwei <code>&lt;h2&gt;</code>: eine für die Top 5, eine für den Einkaufszettel,</li><li>eine <code>&lt;ol&gt;</code> mit <b>genau 5</b> Punkten, die <b>rückwärts</b> zählt (5 → 1),</li><li>eine <code>&lt;ul&gt;</code> mit <b>mindestens 4</b> Punkten,</li><li>in einem Punkt der <code>&lt;ul&gt;</code> eine <b>Unterliste</b> mit mindestens 2 Punkten (z. B. Getränke → Cola, Wasser),</li><li>alle <code>&lt;li&gt;</code> sauber geschlossen.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Meine Listen</title>
</head>
<body>
  <!-- Dein Code hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Meine Listen</title>
</head>
<body>
  <h1>Meine Listen-Seite</h1>

  <h2>Meine Top 5 Songs</h2>
  <ol reversed>
    <li>Song E</li>
    <li>Song D</li>
    <li>Song C</li>
    <li>Song B</li>
    <li>Song A</li>
  </ol>

  <h2>Einkaufszettel Klassenparty</h2>
  <ul>
    <li>Chips</li>
    <li>Getränke
      <ul>
        <li>Cola</li>
        <li>Wasser</li>
      </ul>
    </li>
    <li>Pizza</li>
    <li>Pappteller</li>
  </ul>
</body>
</html>
`,
    hints: [
      'Rückwärts zählen geht mit dem Attribut <code>reversed</code>: <code>&lt;ol reversed&gt;</code>. Die Unterliste kommt <b>in</b> ein <code>&lt;li&gt;</code>.',
      'Unterliste: <code>&lt;li&gt;Getränke &lt;ul&gt;&lt;li&gt;Cola&lt;/li&gt;&lt;li&gt;Wasser&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;</code>'
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine Listen</title>
</head>
<body>
  <H1>Listen</H1>
  <H2>Top 5 Games</H2>
  <OL REVERSED>
    <LI>Tetris</LI>
    <LI>Fortnite</LI>
    <LI>FIFA</LI>
    <LI>Zelda</LI>
    <LI>Minecraft</LI>
  </OL>
  <H2>Einkauf</H2>
  <UL>
    <LI>Chips</LI>
    <LI>Getränke
      <OL>
        <LI>Cola</LI>
        <LI>Wasser</LI>
      </OL>
    </LI>
    <LI>Pizza</LI>
    <LI>Becher</LI>
  </UL>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Meine Listen</title>
</head>
<body>
  <h1>Listen</h1>
  <h2>Top 5 Games</h2>
  <ol>
    <li>Tetris</li>
    <li>Fortnite</li>
    <li>FIFA</li>
    <li>Zelda</li>
    <li>Minecraft</li>
  </ol>
  <h2>Einkauf</h2>
  <ul>
    <li>Chips</li>
    <li>Getränke
      <ul>
        <li>Cola</li>
        <li>Wasser</li>
      </ul>
    </li>
    <li>Pizza</li>
    <li>Becher</li>
  </ul>
</body>
</html>`
    ],
    checks: [
      { label: 'Es gibt eine &lt;h1&gt; mit Text', test: h => h.text('h1').length > 0 },
      { label: 'Es gibt mindestens zwei &lt;h2&gt;', test: h => h.$$('h2').length >= 2 },
      { label: 'Eine &lt;ol&gt; hat genau 5 Punkte', test: h => h.$$('ol').some(o => o.querySelectorAll(':scope > li').length === 5) },
      { label: 'Die &lt;ol&gt; zählt rückwärts (reversed)', test: h => !!h.$('ol[reversed]') },
      { label: 'Eine &lt;ul&gt; hat mindestens 4 Punkte', test: h => h.$$('ul').some(u => u.querySelectorAll(':scope > li').length >= 4) },
      { label: 'Im Einkaufszettel gibt es eine Unterliste mit mindestens 2 Punkten', test: h => h.$$('ul > li > ul, ul > li > ol').some(u => u.querySelectorAll('li').length >= 2) },
      { label: 'Alle &lt;li&gt; werden mit &lt;/li&gt; geschlossen', test: h => h.balanced('li') }
    ],
    funFact: 'Listen sind auf Webseiten überall versteckt: Menüs, Navigationsleisten und sogar Bildergalerien sind oft in Wahrheit ul-Listen.'
  },

  /* ===================== Welt 4 „Links & Bilder“ ===================== */
  {
    id: 31,
    world: 4,
    type: 'lernen',
    xp: 10,
    title: 'Dein erster Link',
    intro: `Willkommen in Welt 4! Links sind das, was das Web zum <b>Netz</b> macht – ohne sie wäre jede Seite eine einsame Insel. Ein Link entsteht mit <code>&lt;a&gt;</code> (a wie „anchor“, Anker). Wohin er führt, steht im <b>Attribut</b> <code>href</code> – das ist eine Zusatzinfo im Start-Tag. Die Adresse in Anführungszeichen ist der <b>Wert</b> des Attributs: <code>href="https://…"</code>. Der Text zwischen Start-Tag und End-Tag ist das, was man anklicken kann.`,
    example: `<a href="https://www.google.de">Zu Google</a>`,
    task: `Erstelle einen Link mit dem Text <b>Wikipedia</b>, der zu <code>https://de.wikipedia.org</code> führt.`,
    starter: `<h2>Meine Lieblingsseiten</h2>
<!-- Dein Link hier -->
`,
    solution: `<h2>Meine Lieblingsseiten</h2>
<a href="https://de.wikipedia.org">Wikipedia</a>
`,
    hints: [
      'Du brauchst <code>&lt;a href="…"&gt;</code>, dann den Text, dann <code>&lt;/a&gt;</code>.',
      'Fast die Lösung: <code>&lt;a href="https://de.wikipedia.org"&gt;Wikipedia&lt;/a&gt;</code>'
    ],
    alternatives: [
      `<h2>Meine Lieblingsseiten</h2>
<a href='https://de.wikipedia.org/'>Wikipedia</a>`,
      `<h2>Meine Lieblingsseiten</h2>
<p><A HREF="https://de.wikipedia.org">Wikipedia</A></p>`
    ],
    wrong: [
      `<h2>Meine Lieblingsseiten</h2>
<a href="de.wikipedia.org">Wikipedia</a>`
    ],
    checks: [
      { label: 'Es gibt einen Link &lt;a&gt;', test: h => !!h.$('a') },
      { label: 'Der Link hat ein href-Attribut mit https://', test: h => /^https:\/\//i.test((h.attr('a', 'href') || '').trim()) },
      { label: 'Der Link führt zu de.wikipedia.org', test: h => /de\.wikipedia\.org/i.test(h.attr('a', 'href') || '') },
      { label: 'Der Linktext lautet „Wikipedia“', test: h => h.text('a').toLowerCase() === 'wikipedia' },
      { label: 'Der Link wird mit &lt;/a&gt; geschlossen', test: h => h.balanced('a') }
    ],
    funFact: 'Der allererste Link der Welt wurde 1991 von Tim Berners-Lee gesetzt – die erste Webseite ist heute noch online!'
  },
  {
    id: 32,
    world: 4,
    type: 'lernen',
    xp: 10,
    title: 'Ab in einen neuen Tab',
    intro: `Normalerweise öffnet sich ein Link im selben Tab – deine Seite ist dann weg. Mit dem Attribut <code>target="_blank"</code> öffnet sich der Link in einem <b>neuen Tab</b>. Praktisch für Links zu fremden Seiten. Ein Start-Tag darf mehrere Attribute haben, getrennt durch Leerzeichen. Die Reihenfolge ist egal.`,
    example: `<a href="https://www.twitch.tv" target="_blank">Twitch</a>`,
    task: `Sorg dafür, dass sich der YouTube-Link in einem neuen Tab öffnet. Füge außerdem einen zweiten Link mit dem Text <b>Spotify</b> zu <code>https://open.spotify.com</code> hinzu, der sich <b>auch</b> in einem neuen Tab öffnet.`,
    starter: `<p>Videos: <a href="https://www.youtube.com">YouTube</a></p>
<p>Musik: <!-- Spotify-Link hier --></p>
`,
    solution: `<p>Videos: <a href="https://www.youtube.com" target="_blank">YouTube</a></p>
<p>Musik: <a href="https://open.spotify.com" target="_blank">Spotify</a></p>
`,
    hints: [
      'Das Attribut kommt ins Start-Tag, z. B. direkt hinter das <code>href="…"</code>.',
      '<code>&lt;a href="https://open.spotify.com" target="_blank"&gt;Spotify&lt;/a&gt;</code>'
    ],
    alternatives: [
      `<p>Videos: <a target="_blank" href="https://www.youtube.com">YouTube</a></p>
<p>Musik: <a target='_blank' href='https://open.spotify.com/'>Spotify</a></p>`
    ],
    wrong: [
      `<p>Videos: <a href="https://www.youtube.com" target="blank">YouTube</a></p>
<p>Musik: <a href="https://open.spotify.com" target="blank">Spotify</a></p>`
    ],
    checks: [
      { label: 'Der YouTube-Link ist noch da', test: h => h.$$('a').some(a => /youtube\.com/i.test(a.getAttribute('href') || '')) },
      { label: 'Es gibt einen Link „Spotify“ zu open.spotify.com', test: h => h.$$('a').some(a => /open\.spotify\.com/i.test(a.getAttribute('href') || '') && /spotify/i.test(a.textContent)) },
      { label: 'Der YouTube-Link öffnet sich in einem neuen Tab', test: h => h.$$('a').some(a => /youtube\.com/i.test(a.getAttribute('href') || '') && (a.getAttribute('target') || '').trim() === '_blank') },
      { label: 'Der Spotify-Link öffnet sich in einem neuen Tab', test: h => h.$$('a').some(a => /spotify\.com/i.test(a.getAttribute('href') || '') && (a.getAttribute('target') || '').trim() === '_blank') }
    ],
    funFact: 'Der Unterstrich in „_blank“ ist wichtig! Ohne ihn öffnet der Browser einen Tab namens „blank“ – und jeder weitere Klick landet im selben Tab.'
  },
  {
    id: 33,
    world: 4,
    type: 'lernen',
    xp: 15,
    title: 'Sprungmarken',
    intro: `Links können auch <b>innerhalb einer Seite</b> springen – super bei langen Seiten. Das geht in zwei Schritten: <ul><li>Gib dem Ziel eine <code>id</code>, also einen eindeutigen Namen: <code>&lt;h2 id="pizza"&gt;</code></li><li>Verlinke darauf mit einer Raute: <code>&lt;a href="#pizza"&gt;</code></li></ul>Wie ein Inhaltsverzeichnis, bei dem man nicht blättern muss.`,
    example: `<a href="#ende">Zum Ende</a>
...
<h2 id="ende">Ende</h2>`,
    task: `Gib der Überschrift „Pizza“ die id <code>pizza</code> und der Überschrift „Sushi“ die id <code>sushi</code>. Erstelle oben zwei Links: <b>Zur Pizza</b> (springt zu <code>#pizza</code>) und <b>Zum Sushi</b> (springt zu <code>#sushi</code>).`,
    starter: `<h1>Mein Lieblingsessen</h1>
<!-- Deine zwei Sprung-Links hier -->

<h2>Pizza</h2>
<p>Salami, Käse, Tomatensoße – mehr braucht es nicht.</p>
<p>Am besten frisch aus dem Steinofen.</p>

<h2>Döner</h2>
<p>Mit allem und scharf, bitte!</p>

<h2>Sushi</h2>
<p>Lachs-Maki sind mein Favorit.</p>
`,
    solution: `<h1>Mein Lieblingsessen</h1>
<a href="#pizza">Zur Pizza</a>
<a href="#sushi">Zum Sushi</a>

<h2 id="pizza">Pizza</h2>
<p>Salami, Käse, Tomatensoße – mehr braucht es nicht.</p>
<p>Am besten frisch aus dem Steinofen.</p>

<h2>Döner</h2>
<p>Mit allem und scharf, bitte!</p>

<h2 id="sushi">Sushi</h2>
<p>Lachs-Maki sind mein Favorit.</p>
`,
    hints: [
      'Die id kommt ins Start-Tag der Überschrift: <code>&lt;h2 id="pizza"&gt;</code>. Im Link steht dieselbe id mit <code>#</code> davor.',
      '<code>&lt;a href="#pizza"&gt;Zur Pizza&lt;/a&gt;</code> und <code>&lt;a href="#sushi"&gt;Zum Sushi&lt;/a&gt;</code>'
    ],
    alternatives: [
      `<h1>Mein Lieblingsessen</h1>
<ul>
  <li><a href='#pizza'>Zur Pizza</a></li>
  <li><a href='#sushi'>Zum Sushi</a></li>
</ul>

<h2 id='pizza'>Pizza</h2>
<p>Salami, Käse, Tomatensoße – mehr braucht es nicht.</p>
<p>Am besten frisch aus dem Steinofen.</p>

<h2>Döner</h2>
<p>Mit allem und scharf, bitte!</p>

<H2 ID="sushi">Sushi</H2>
<p>Lachs-Maki sind mein Favorit.</p>`
    ],
    wrong: [
      `<h1>Mein Lieblingsessen</h1>
<a href="pizza">Zur Pizza</a>
<a href="sushi">Zum Sushi</a>

<h2 id="pizza">Pizza</h2>
<p>Salami, Käse, Tomatensoße – mehr braucht es nicht.</p>

<h2>Döner</h2>
<p>Mit allem und scharf, bitte!</p>

<h2 id="sushi">Sushi</h2>
<p>Lachs-Maki sind mein Favorit.</p>`
    ],
    checks: [
      { label: 'Die Überschrift „Pizza“ hat id="pizza"', test: h => !!h.$('h2#pizza') && /pizza/i.test(h.text('h2#pizza')) },
      { label: 'Die Überschrift „Sushi“ hat id="sushi"', test: h => !!h.$('h2#sushi') && /sushi/i.test(h.text('h2#sushi')) },
      { label: 'Es gibt einen Link mit href="#pizza"', test: h => !!h.$('a[href="#pizza"]') },
      { label: 'Es gibt einen Link mit href="#sushi"', test: h => !!h.$('a[href="#sushi"]') }
    ],
    funFact: 'Eine id darf auf einer Seite nur ein einziges Mal vorkommen – wie deine Ausweisnummer.'
  },
  {
    id: 34,
    world: 4,
    type: 'lernen',
    xp: 10,
    title: 'Mail-Links mit mailto:',
    intro: `Ein Link kann auch das <b>E-Mail-Programm</b> öffnen. Dafür schreibst du ins <code>href</code> statt einer Webadresse <code>mailto:</code> und direkt dahinter (ohne Leerzeichen) die E-Mail-Adresse. Klickt jemand drauf, öffnet sich eine neue Mail an diese Adresse. (Die Adresse in dieser Aufgabe ist ausgedacht.)`,
    example: `<a href="mailto:info@example.com">Mail an uns</a>`,
    task: `Erstelle einen Link mit dem Text <b>Schreib uns!</b>, der eine Mail an <code>schuelerzeitung@example.com</code> öffnet.`,
    starter: `<h2>Kontakt</h2>
<p>Fragen oder Ideen für die Schülerzeitung? <!-- Mail-Link hier --></p>
`,
    solution: `<h2>Kontakt</h2>
<p>Fragen oder Ideen für die Schülerzeitung? <a href="mailto:schuelerzeitung@example.com">Schreib uns!</a></p>
`,
    hints: [
      'Das <code>href</code> beginnt mit <code>mailto:</code> – danach direkt die Adresse.',
      '<code>&lt;a href="mailto:schuelerzeitung@example.com"&gt;Schreib uns!&lt;/a&gt;</code>'
    ],
    alternatives: [
      `<h2>Kontakt</h2>
<p>Fragen oder Ideen für die Schülerzeitung?</p>
<p><a href='mailto:schuelerzeitung@example.com'>Schreib uns</a></p>`
    ],
    wrong: [
      `<h2>Kontakt</h2>
<p>Fragen oder Ideen für die Schülerzeitung? <a href="schuelerzeitung@example.com">Schreib uns!</a></p>`
    ],
    checks: [
      { label: 'Es gibt einen Link &lt;a&gt;', test: h => !!h.$('a') },
      { label: 'Das href beginnt mit mailto:', test: h => /^mailto:/i.test((h.attr('a', 'href') || '').trim()) },
      { label: 'Die Adresse ist schuelerzeitung@example.com', test: h => /^mailto:schuelerzeitung@example\.com/i.test((h.attr('a', 'href') || '').trim()) },
      { label: 'Der Linktext lautet „Schreib uns!“', test: h => /schreib uns/i.test(h.text('a')) }
    ],
    funFact: 'Mit mailto:adresse?subject=Hallo kannst du sogar schon einen Betreff vorgeben.'
  },
  {
    id: 35,
    world: 4,
    type: 'lernen',
    xp: 10,
    title: 'Bilder einbauen',
    intro: `Bilder kommen mit <code>&lt;img&gt;</code> auf die Seite. Das Besondere: <code>&lt;img&gt;</code> hat <b>kein End-Tag</b>! Alles steht in Attributen: <ul><li><code>src</code> – wo das Bild liegt (source = Quelle),</li><li><code>alt</code> – ein Text, der das Bild beschreibt. Screenreader (Vorleseprogramme für blinde Menschen) lesen ihn vor, und er erscheint, wenn das Bild nicht lädt.</li></ul><b>Tipp:</b> Unten links gibt es den Knopf <b>„Bilder“</b>. Dort findest du alle mitgelieferten Bilder. Mit „Einfügen“ kommt der fertige <code>&lt;img&gt;</code>-Code in den Editor – du kannst ihn dann noch anpassen.`,
    example: `<img src="bilder/hund.svg" alt="Ein fröhlicher Hund">`,
    task: `Füge das Bild <code>bilder/katze.svg</code> ein. Gib ihm einen alt-Text, der das Wort <b>Katze</b> enthält.`,
    starter: `<h2>Mein Haustier</h2>
<!-- Dein Bild hier -->
`,
    solution: `<h2>Mein Haustier</h2>
<img src="bilder/katze.svg" alt="Eine süße Katze">
`,
    hints: [
      'Du brauchst die Attribute <code>src</code> und <code>alt</code> im <code>&lt;img&gt;</code>-Tag.',
      '<code>&lt;img src="bilder/katze.svg" alt="Eine süße Katze"&gt;</code>'
    ],
    alternatives: [
      `<h2>Mein Haustier</h2>
<img src="bilder/katze.svg" alt="Eine orange Katze">`,
      `<h2>Mein Haustier</h2>
<IMG alt='Katze auf dem Sofa' src='bilder/katze.svg' />`
    ],
    wrong: [
      `<h2>Mein Haustier</h2>
<img src="bilder/katze.svg">`
    ],
    checks: [
      { label: 'Es gibt ein Bild &lt;img&gt;', test: h => !!h.$('img') },
      { label: 'Das Bild ist bilder/katze.svg', test: h => /^(\.\/)?bilder\/katze\.svg$/i.test((h.attr('img', 'src') || '').trim()) },
      { label: 'Das Bild hat einen alt-Text', test: h => (h.attr('img', 'alt') || '').trim().length > 0 },
      { label: 'Der alt-Text enthält „Katze“', test: h => /katze/i.test(h.attr('img', 'alt') || '') }
    ],
    funFact: 'Ein guter alt-Text beschreibt, was man sieht – nicht „Bild“ oder „katze.svg“, sondern z. B. „Graue Katze schläft auf dem Sofa“.'
  },
  {
    id: 36,
    world: 4,
    type: 'lernen',
    xp: 10,
    title: 'Bildgröße festlegen',
    intro: `Mit den Attributen <code>width</code> (Breite) und <code>height</code> (Höhe) bestimmst du, wie groß ein Bild angezeigt wird. Die Zahl ist in Pixeln (Bildpunkten) – du schreibst aber <b>nur die Zahl</b>, ohne „px“. Gibst du nur <code>width</code> an, passt sich die Höhe automatisch an, damit nichts verzerrt wird.`,
    example: `<img src="bilder/hund.svg" alt="Hund" width="300">`,
    task: `Gib der Rakete eine Breite von <b>200</b>. Das Logo soll <b>80</b> breit und <b>80</b> hoch sein.`,
    starter: `<h2>Weltraum-AG</h2>
<img src="bilder/rakete.svg" alt="Eine startende Rakete">
<img src="bilder/logo.svg" alt="Logo der Weltraum-AG">
`,
    solution: `<h2>Weltraum-AG</h2>
<img src="bilder/rakete.svg" alt="Eine startende Rakete" width="200">
<img src="bilder/logo.svg" alt="Logo der Weltraum-AG" width="80" height="80">
`,
    hints: [
      'Die Attribute kommen ins <code>&lt;img&gt;</code>-Tag, z. B. <code>width="200"</code>. Achtung: <code>width="200px"</code> ist falsch – nur die Zahl!',
      'Logo: <code>&lt;img src="bilder/logo.svg" alt="Logo der Weltraum-AG" width="80" height="80"&gt;</code>'
    ],
    alternatives: [
      `<h2>Weltraum-AG</h2>
<img width='200' src='bilder/rakete.svg' alt='Eine startende Rakete'>
<img height="80" width="80" src="bilder/logo.svg" alt="Logo der Weltraum-AG">`
    ],
    wrong: [
      `<h2>Weltraum-AG</h2>
<img src="bilder/rakete.svg" alt="Eine startende Rakete" width="200px">
<img src="bilder/logo.svg" alt="Logo der Weltraum-AG" width="80px" height="80px">`
    ],
    checks: [
      { label: 'Die Rakete hat width="200"', test: h => (h.attr('img[src*="rakete"]', 'width') || '').trim() === '200' },
      { label: 'Das Logo hat width="80"', test: h => (h.attr('img[src*="logo"]', 'width') || '').trim() === '80' },
      { label: 'Das Logo hat height="80"', test: h => (h.attr('img[src*="logo"]', 'height') || '').trim() === '80' },
      { label: 'Beide Bilder haben noch ihren alt-Text', test: h => h.$$('img').length >= 2 && h.$$('img').every(i => (i.getAttribute('alt') || '').trim().length > 0) }
    ],
    funFact: 'SVG-Bilder bestehen aus Formen statt Pixeln. Deshalb bleiben sie bei jeder Größe gestochen scharf.'
  },
  {
    id: 37,
    world: 4,
    type: 'lernen',
    xp: 15,
    title: 'Bild als Link',
    intro: `Zwischen <code>&lt;a&gt;</code> und <code>&lt;/a&gt;</code> muss nicht nur Text stehen – du kannst auch ein <b>Bild</b> reinpacken. Dann wird das ganze Bild anklickbar. So funktionieren zum Beispiel die Logos oben links auf fast jeder Webseite, die dich zur Startseite bringen.`,
    example: `<a href="https://www.example.com">
  <img src="bilder/logo.svg" alt="Zur Startseite">
</a>`,
    task: `Mach die Pizza anklickbar: Pack das Bild in einen Link zu <code>https://de.wikipedia.org/wiki/Pizza</code>.`,
    starter: `<p>Klick auf die Pizza, um mehr zu erfahren!</p>
<img src="bilder/pizza.svg" alt="Pizza mit Salami" width="200">
`,
    solution: `<p>Klick auf die Pizza, um mehr zu erfahren!</p>
<a href="https://de.wikipedia.org/wiki/Pizza">
  <img src="bilder/pizza.svg" alt="Pizza mit Salami" width="200">
</a>
`,
    hints: [
      'Schreib <code>&lt;a href="…"&gt;</code> vor das Bild und <code>&lt;/a&gt;</code> dahinter.',
      '<code>&lt;a href="https://de.wikipedia.org/wiki/Pizza"&gt;&lt;img …&gt;&lt;/a&gt;</code>'
    ],
    alternatives: [
      `<p>Klick auf die Pizza, um mehr zu erfahren!</p>
<a href='https://de.wikipedia.org/wiki/Pizza' target='_blank'><img src="bilder/pizza.svg" alt="Pizza mit Salami" width="200"></a>`
    ],
    wrong: [
      `<p>Klick auf die Pizza, um mehr zu erfahren!</p>
<img src="bilder/pizza.svg" alt="Pizza mit Salami" width="200">
<a href="https://de.wikipedia.org/wiki/Pizza">Pizza</a>`
    ],
    checks: [
      { label: 'Das Bild steht in einem Link &lt;a&gt;', test: h => !!h.$('a img') },
      { label: 'Der Link führt zu de.wikipedia.org/wiki/Pizza', test: h => h.$$('a').some(a => /de\.wikipedia\.org\/wiki\/pizza/i.test(a.getAttribute('href') || '') && a.querySelector('img')) },
      { label: 'Im Link steckt das Pizza-Bild', test: h => !!h.$('a img[src*="pizza"]') },
      { label: 'Das Bild hat weiterhin einen alt-Text', test: h => (h.attr('img', 'alt') || '').trim().length > 0 }
    ],
    funFact: 'Bei einem Bild-Link ist der alt-Text doppelt wichtig: Er ist für Screenreader der einzige „Linktext“.'
  },
  {
    id: 38,
    world: 4,
    type: 'lernen',
    xp: 15,
    title: 'Bild mit Bildunterschrift',
    intro: `In Zeitungen steht unter Fotos oft eine kleine Bildunterschrift. In HTML geht das mit <code>&lt;figure&gt;</code> (der Rahmen um alles) und <code>&lt;figcaption&gt;</code> (die Unterschrift). So weiß der Browser: Bild und Text gehören zusammen.`,
    example: `<figure>
  <img src="bilder/hund.svg" alt="Hund im Park">
  <figcaption>Bello beim Gassigehen</figcaption>
</figure>`,
    task: `Pack das Bergbild in ein <code>&lt;figure&gt;</code> und füge eine <code>&lt;figcaption&gt;</code> mit dem Text <b>Ausblick auf der Klassenfahrt</b> hinzu.`,
    starter: `<h2>Fotos der Klassenfahrt</h2>
<img src="bilder/berg.svg" alt="Berggipfel mit Schnee" width="300">
`,
    solution: `<h2>Fotos der Klassenfahrt</h2>
<figure>
  <img src="bilder/berg.svg" alt="Berggipfel mit Schnee" width="300">
  <figcaption>Ausblick auf der Klassenfahrt</figcaption>
</figure>
`,
    hints: [
      '<code>&lt;figure&gt;</code> kommt vor das Bild, die <code>&lt;figcaption&gt;</code> direkt dahinter, dann <code>&lt;/figure&gt;</code>.',
      '<code>&lt;figure&gt;&lt;img …&gt;&lt;figcaption&gt;Ausblick auf der Klassenfahrt&lt;/figcaption&gt;&lt;/figure&gt;</code>'
    ],
    alternatives: [
      `<h2>Fotos der Klassenfahrt</h2>
<FIGURE>
  <FIGCAPTION>Ausblick auf der Klassenfahrt!</FIGCAPTION>
  <img src="bilder/berg.svg" alt="Berggipfel mit Schnee" width="300">
</FIGURE>`
    ],
    wrong: [
      `<h2>Fotos der Klassenfahrt</h2>
<figure>
  <img src="bilder/berg.svg" alt="Berggipfel mit Schnee" width="300">
</figure>
<figcaption>Ausblick auf der Klassenfahrt</figcaption>`
    ],
    checks: [
      { label: 'Es gibt ein &lt;figure&gt; mit &lt;/figure&gt;', test: h => h.balanced('figure') },
      { label: 'Das Bergbild steht im &lt;figure&gt;', test: h => !!h.$('figure img[src*="berg"]') },
      { label: 'Im &lt;figure&gt; gibt es eine &lt;figcaption&gt;', test: h => !!h.$('figure figcaption') },
      { label: 'Die Bildunterschrift lautet „Ausblick auf der Klassenfahrt“', test: h => /ausblick auf der klassenfahrt/i.test(h.text('figcaption')) }
    ],
    funFact: 'Ein figure-Element kann nicht nur Bilder enthalten, sondern auch Diagramme, Code-Beispiele oder Gedichte.'
  },
  {
    id: 39,
    world: 4,
    type: 'fehler',
    xp: 20,
    title: 'Kaputte Links & Bilder',
    intro: `Bei Links und Bildern reicht ein kleines Zeichen, um alles zu zerschießen. Typische Fehler: <ul><li>ein <b>vergessenes Anführungszeichen</b> – dann denkt der Browser, das Attribut geht immer weiter,</li><li><code>href=</code> vergessen – dann weiß der Link nicht, wohin,</li><li>ein Bild ohne <code>alt</code>-Text.</li></ul>`,
    example: '',
    task: `Hier sind <b>3 Fehler</b> versteckt. Behebe sie:<ul><li>Das Hundebild braucht einen alt-Text.</li><li>Der YouTube-Link soll zu <code>https://www.youtube.com</code> führen.</li><li>Der Wikipedia-Link soll zu <code>https://de.wikipedia.org</code> führen.</li></ul>Tipp: Sieht die Vorschau komisch aus? Dann such nach einem fehlenden <code>"</code>!`,
    starter: `<h2>Meine Lieblingsseiten</h2>
<img src="bilder/hund.svg" width="150">
<p>Videos: <a "https://www.youtube.com">YouTube</a></p>
<p>Lexikon: <a href="https://de.wikipedia.org>Wikipedia</a></p>
`,
    solution: `<h2>Meine Lieblingsseiten</h2>
<img src="bilder/hund.svg" width="150" alt="Ein fröhlicher Hund">
<p>Videos: <a href="https://www.youtube.com">YouTube</a></p>
<p>Lexikon: <a href="https://de.wikipedia.org">Wikipedia</a></p>
`,
    hints: [
      'Beim YouTube-Link fehlt ein Wort vor dem Anführungszeichen, beim Wikipedia-Link fehlt am Ende der Adresse ein Zeichen.',
      'Richtig: <code>&lt;a href="https://www.youtube.com"&gt;</code>, <code>&lt;a href="https://de.wikipedia.org"&gt;</code> und beim Bild z. B. <code>alt="Ein fröhlicher Hund"</code>.'
    ],
    alternatives: [
      `<h2>Meine Lieblingsseiten</h2>
<img alt='Hund' src="bilder/hund.svg" width="150">
<p>Videos: <a href="https://www.youtube.com/">YouTube</a></p>
<p>Lexikon: <a href="https://de.wikipedia.org/">Wikipedia</a></p>`
    ],
    wrong: [
      `<h2>Meine Lieblingsseiten</h2>
<img src="bilder/hund.svg" width="150" alt="Ein Hund">
<p>Videos: <a href="https://www.youtube.com">YouTube</a></p>
<p>Lexikon: <a href="https://de.wikipedia.org>Wikipedia</a></p>`
    ],
    checks: [
      { label: 'Das Hundebild hat einen alt-Text', test: h => !!h.$('img[src*="hund"]') && (h.attr('img[src*="hund"]', 'alt') || '').trim().length > 0 },
      { label: 'Der YouTube-Link hat ein href zu https://www.youtube.com', test: h => h.$$('a').some(a => /^https:\/\/www\.youtube\.com\/?$/i.test((a.getAttribute('href') || '').trim()) && /youtube/i.test(a.textContent)) },
      { label: 'Der Wikipedia-Link führt zu https://de.wikipedia.org', test: h => h.$$('a').some(a => /^https:\/\/de\.wikipedia\.org\/?$/i.test((a.getAttribute('href') || '').trim()) && /wikipedia/i.test(a.textContent)) },
      { label: 'Alle Anführungszeichen sind paarweise da', test: h => ((h.clean.match(/"/g) || []).length % 2) === 0 }
    ],
    funFact: 'Viele Code-Editoren färben alles hinter einem vergessenen Anführungszeichen in derselben Farbe – ein super Hinweis auf den Fehler.'
  },
  {
    id: 40,
    world: 4,
    type: 'projekt',
    xp: 50,
    title: 'BOSS: Haustier-Fanseite',
    intro: `Boss-Level! Baue eine Fanseite für ein Haustier – deins oder ein Traum-Haustier. Zeig alles, was du in dieser Welt gelernt hast: Bilder mit alt-Text und Größe, Bildunterschrift, Links in neuen Tabs, Sprungmarken und einen Mail-Link. Nimm <code>bilder/katze.svg</code> oder <code>bilder/hund.svg</code>. Tipp: Über den Knopf <b>„Bilder“</b> unten links fügst du den fertigen Bild-Code mit einem Klick ein.`,
    example: '',
    task: `Baue im Grundgerüst:<ul><li>eine <code>&lt;h1&gt;</code> mit dem Namen des Tiers,</li><li>ein <code>&lt;figure&gt;</code> mit Katzen- oder Hundebild (mit <code>alt</code> und <code>width</code>) und einer <code>&lt;figcaption&gt;</code>,</li><li>einen Link zu einer Webseite (https://…), der sich in einem <b>neuen Tab</b> öffnet,</li><li>eine <b>Sprungmarke</b>: ein Element mit <code>id</code> und einen Link mit <code>href="#…"</code> dorthin,</li><li>einen <code>mailto:</code>-Link für Fanpost.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Fanseite</title>
</head>
<body>
  <!-- Dein Code hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Fanseite</title>
</head>
<body>
  <h1>Minka, die coolste Katze der Welt</h1>
  <a href="#fakten">Zu den Fakten</a>

  <figure>
    <img src="bilder/katze.svg" alt="Minka liegt gemütlich herum" width="250">
    <figcaption>Minka bei ihrem Lieblingshobby: Chillen</figcaption>
  </figure>

  <h2 id="fakten">Fakten über Minka</h2>
  <p>Minka ist 3 Jahre alt und liebt Thunfisch.</p>
  <p>Mehr über Katzen: <a href="https://de.wikipedia.org/wiki/Hauskatze" target="_blank">Wikipedia</a></p>

  <p>Fanpost? <a href="mailto:minka@example.com">Schreib Minka!</a></p>
</body>
</html>
`,
    hints: [
      'Geh die Liste Punkt für Punkt durch. Für die Sprungmarke: <code>&lt;h2 id="fakten"&gt;</code> und <code>&lt;a href="#fakten"&gt;</code>.',
      'Bild: <code>&lt;figure&gt;&lt;img src="bilder/katze.svg" alt="…" width="250"&gt;&lt;figcaption&gt;…&lt;/figcaption&gt;&lt;/figure&gt;</code> – Link: <code>&lt;a href="https://…" target="_blank"&gt;</code>'
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Fanseite</title>
</head>
<body>
  <h1>Bello</h1>
  <p><a href='#kontakt'>Zum Kontakt</a></p>
  <figure>
    <img width='200' alt='Bello wedelt' src='bilder/hund.svg'>
    <figcaption>Bello im Garten</figcaption>
  </figure>
  <p><a target='_blank' href='https://de.wikipedia.org/wiki/Haushund'>Mehr über Hunde</a></p>
  <p id='kontakt'>Fanpost: <a href='mailto:bello@example.com'>Mail an Bello</a></p>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Haustier-Fanseite</title>
</head>
<body>
  <h1>Bello</h1>
  <a href="#kontakt">Zum Kontakt</a>
  <figure>
    <img src="bilder/hund.svg" alt="Bello wedelt" width="200">
    <figcaption>Bello im Garten</figcaption>
  </figure>
  <a href="https://de.wikipedia.org/wiki/Haushund" target="blank">Mehr über Hunde</a>
  <p id="kontakt">Fanpost: <a href="mailto:bello@example.com">Mail an Bello</a></p>
</body>
</html>`
    ],
    checks: [
      { label: 'Es gibt eine &lt;h1&gt; mit Text', test: h => h.text('h1').length > 0 },
      { label: 'Ein Katzen- oder Hundebild mit alt-Text ist eingebaut', test: h => h.$$('img').some(i => /bilder\/(katze|hund)\.svg/i.test(i.getAttribute('src') || '') && (i.getAttribute('alt') || '').trim().length > 0) },
      { label: 'Das Bild hat eine Breite (width)', test: h => h.$$('img').some(i => /^\d+$/.test((i.getAttribute('width') || '').trim())) },
      { label: 'Das Bild steht in einem &lt;figure&gt; mit &lt;figcaption&gt;', test: h => !!h.$('figure img') && h.text('figure figcaption').length > 0 },
      { label: 'Ein https-Link öffnet sich in einem neuen Tab', test: h => h.$$('a').some(a => /^https:\/\//i.test(a.getAttribute('href') || '') && (a.getAttribute('target') || '').trim() === '_blank') },
      { label: 'Eine Sprungmarke funktioniert (href="#…" mit passender id)', test: h => h.$$('a[href^="#"]').some(a => { const id = (a.getAttribute('href') || '').slice(1); return id.length > 0 && !!h.doc.getElementById(id); }) },
      { label: 'Es gibt einen mailto:-Link', test: h => h.$$('a').some(a => /^mailto:\S+@\S+/i.test((a.getAttribute('href') || '').trim())) }
    ],
    funFact: 'Katzenbilder gehören zu den beliebtesten Inhalten im Internet überhaupt – schon in den 90ern gab es die ersten Katzen-Webcams.'
  },

  /* ===================== Welt 5 „Tabellen“ ===================== */
  {
    id: 41,
    world: 5,
    type: 'lernen',
    xp: 10,
    title: 'Deine erste Tabelle',
    intro: `Willkommen in Welt 5! Tabellen sind perfekt für Daten in Zeilen und Spalten – Speisepläne, Bundesliga-Tabellen, Stundenpläne. Eine Tabelle besteht aus drei Elementen: <ul><li><code>&lt;table&gt;</code> – die ganze Tabelle,</li><li><code>&lt;tr&gt;</code> – eine Zeile (table row),</li><li><code>&lt;td&gt;</code> – eine Zelle in der Zeile (table data).</li></ul>Man baut also Zeile für Zeile, und in jeder Zeile Zelle für Zelle.`,
    example: `<table>
  <tr>
    <td>Cola</td>
    <td>2 €</td>
  </tr>
</table>`,
    task: `Baue in die Tabelle <b>2 Zeilen</b> mit je <b>2 Zellen</b>: in die erste Zeile <b>Pizza</b> und <b>8 €</b>, in die zweite <b>Döner</b> und <b>6 €</b>.`,
    starter: `<h2>Snack-Preise</h2>
<table border="1">
  <!-- Deine Zeilen hier -->
</table>
`,
    solution: `<h2>Snack-Preise</h2>
<table border="1">
  <tr>
    <td>Pizza</td>
    <td>8 €</td>
  </tr>
  <tr>
    <td>Döner</td>
    <td>6 €</td>
  </tr>
</table>
`,
    hints: [
      'Jede Zeile ist ein <code>&lt;tr&gt;</code>, darin stehen zwei <code>&lt;td&gt;</code>.',
      '<code>&lt;tr&gt;&lt;td&gt;Pizza&lt;/td&gt;&lt;td&gt;8 €&lt;/td&gt;&lt;/tr&gt;</code> – und genauso für Döner.'
    ],
    alternatives: [
      `<h2>Snack-Preise</h2>
<TABLE border="1">
  <TR><TD>Pizza</TD><TD>8 €</TD></TR>

  <TR><TD>Döner</TD><TD>6 Euro</TD></TR>
</TABLE>`
    ],
    wrong: [
      `<h2>Snack-Preise</h2>
<table border="1">
  <td>Pizza</td>
  <td>8 €</td>
  <td>Döner</td>
  <td>6 €</td>
</table>`
    ],
    checks: [
      { label: 'Es gibt eine Tabelle &lt;table&gt;', test: h => !!h.$('table') },
      { label: 'Die Tabelle hat mindestens 2 Zeilen &lt;tr&gt;', test: h => h.$$('table tr').length >= 2 },
      { label: 'Jede Zeile hat 2 Zellen &lt;td&gt;', test: h => h.$$('table tr').length >= 2 && h.$$('table tr').every(tr => tr.querySelectorAll('td').length === 2) },
      { label: 'Pizza steht in der Tabelle', test: h => h.$$('td').some(td => /pizza/i.test(td.textContent)) },
      { label: 'Döner steht in der Tabelle', test: h => h.$$('td').some(td => /döner/i.test(td.textContent)) }
    ],
    funFact: 'Das Attribut border="1" ist ein Überbleibsel aus alten Zeiten. Heute macht man Rahmen mit CSS – kommt in Welt 8 und 9!'
  },
  {
    id: 42,
    world: 5,
    type: 'lernen',
    xp: 10,
    title: 'Kopfzellen mit th',
    intro: `Die oberste Zeile einer Tabelle erklärt meistens, was in den Spalten steht. Für solche <b>Kopfzellen</b> gibt es <code>&lt;th&gt;</code> (table header) statt <code>&lt;td&gt;</code>. Der Browser zeigt sie automatisch fett und zentriert. Vorleseprogramme wissen dann, welche Überschrift zu welcher Zelle gehört.`,
    example: `<tr>
  <th>Name</th>
  <th>Alter</th>
</tr>`,
    task: `Füge <b>ganz oben</b> in der Tabelle eine neue Zeile mit zwei Kopfzellen ein: <b>Essen</b> und <b>Preis</b>.`,
    starter: `<table border="1">
  <!-- Neue Kopfzeile hier -->
  <tr>
    <td>Pizza</td>
    <td>8 €</td>
  </tr>
  <tr>
    <td>Döner</td>
    <td>6 €</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <tr>
    <th>Essen</th>
    <th>Preis</th>
  </tr>
  <tr>
    <td>Pizza</td>
    <td>8 €</td>
  </tr>
  <tr>
    <td>Döner</td>
    <td>6 €</td>
  </tr>
</table>
`,
    hints: [
      'Eine neue Zeile <code>&lt;tr&gt;</code> mit zwei <code>&lt;th&gt;</code> statt <code>&lt;td&gt;</code>.',
      '<code>&lt;tr&gt;&lt;th&gt;Essen&lt;/th&gt;&lt;th&gt;Preis&lt;/th&gt;&lt;/tr&gt;</code> direkt nach <code>&lt;table&gt;</code>.'
    ],
    alternatives: [
      `<table border="1">
  <thead>
    <tr><TH>Essen</TH><TH>Preis</TH></tr>
  </thead>
  <tr>
    <td>Pizza</td>
    <td>8 €</td>
  </tr>
  <tr>
    <td>Döner</td>
    <td>6 €</td>
  </tr>
</table>`
    ],
    wrong: [
      `<table border="1">
  <tr>
    <td>Pizza</td>
    <td>8 €</td>
  </tr>
  <tr>
    <td>Döner</td>
    <td>6 €</td>
  </tr>
  <tr>
    <th>Essen</th>
    <th>Preis</th>
  </tr>
</table>`
    ],
    checks: [
      { label: 'Es gibt mindestens 2 Kopfzellen &lt;th&gt;', test: h => h.$$('th').length >= 2 },
      { label: 'Eine Kopfzelle heißt „Essen“', test: h => h.$$('th').some(th => /essen/i.test(th.textContent)) },
      { label: 'Eine Kopfzelle heißt „Preis“', test: h => h.$$('th').some(th => /preis/i.test(th.textContent)) },
      { label: 'Die Kopfzellen stehen in der ersten Zeile', test: h => { const tr = h.$('tr'); return !!tr && tr.querySelectorAll('th').length >= 2; } }
    ],
    funFact: 'th-Zellen können auch links am Zeilenanfang stehen – z. B. bei einem Stundenplan für die Uhrzeiten.'
  },
  {
    id: 43,
    world: 5,
    type: 'lernen',
    xp: 10,
    title: 'Tabellen-Titel mit caption',
    intro: `Worum geht es in der Tabelle? Das verrät <code>&lt;caption&gt;</code> – der Titel der Tabelle. Wichtig: <code>&lt;caption&gt;</code> muss <b>direkt nach</b> <code>&lt;table&gt;</code> kommen, also noch vor der ersten Zeile.`,
    example: `<table>
  <caption>Meine Noten</caption>
  <tr>...</tr>
</table>`,
    task: `Gib der Tabelle den Titel <b>Mensa-Speiseplan</b> mit <code>&lt;caption&gt;</code>.`,
    starter: `<table border="1">
  <tr>
    <th>Tag</th>
    <th>Essen</th>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Spaghetti</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Gemüsecurry</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <caption>Mensa-Speiseplan</caption>
  <tr>
    <th>Tag</th>
    <th>Essen</th>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Spaghetti</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Gemüsecurry</td>
  </tr>
</table>
`,
    hints: [
      'Die <code>&lt;caption&gt;</code> kommt in die Zeile direkt unter <code>&lt;table border="1"&gt;</code>.',
      '<code>&lt;caption&gt;Mensa-Speiseplan&lt;/caption&gt;</code>'
    ],
    alternatives: [
      `<table border="1">
  <CAPTION>Mensa Speiseplan</CAPTION>

  <tr>
    <th>Tag</th>
    <th>Essen</th>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Spaghetti</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Gemüsecurry</td>
  </tr>
</table>`
    ],
    wrong: [
      `<caption>Mensa-Speiseplan</caption>
<table border="1">
  <tr>
    <th>Tag</th>
    <th>Essen</th>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Spaghetti</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Gemüsecurry</td>
  </tr>
</table>`
    ],
    checks: [
      { label: 'Es gibt eine &lt;caption&gt;', test: h => !!h.$('table caption') },
      { label: 'Der Titel lautet „Mensa-Speiseplan“', test: h => /mensa.?speiseplan/i.test(h.text('caption')) },
      { label: 'Die &lt;caption&gt; steht direkt nach &lt;table&gt;', test: h => { const t = h.$('table'); return !!t && !!t.firstElementChild && t.firstElementChild.tagName === 'CAPTION'; } }
    ],
    funFact: 'Eine Tabelle darf höchstens eine einzige caption haben.'
  },
  {
    id: 44,
    world: 5,
    type: 'lernen',
    xp: 15,
    title: 'Kopf, Körper, Fuß',
    intro: `Größere Tabellen kann man in drei Bereiche aufteilen – wie ein Mensch: <ul><li><code>&lt;thead&gt;</code> – der Kopf mit den Überschriften,</li><li><code>&lt;tbody&gt;</code> – der Körper mit den eigentlichen Daten,</li><li><code>&lt;tfoot&gt;</code> – der Fuß, z. B. für eine Summe.</li></ul>Jeder Bereich enthält ganz normale <code>&lt;tr&gt;</code>-Zeilen.`,
    example: `<table>
  <thead>
    <tr><th>Name</th></tr>
  </thead>
  <tbody>
    <tr><td>Lea</td></tr>
  </tbody>
  <tfoot>
    <tr><td>1 Person</td></tr>
  </tfoot>
</table>`,
    task: `Teile die Spendenlauf-Tabelle auf: Die Kopfzeile kommt in <code>&lt;thead&gt;</code>, die Zeilen von Ali und Sophie in <code>&lt;tbody&gt;</code> und die Zeile „Gesamt“ in <code>&lt;tfoot&gt;</code>.`,
    starter: `<table border="1">
  <caption>Spendenlauf 10b</caption>
  <tr>
    <th>Name</th>
    <th>Runden</th>
  </tr>
  <tr>
    <td>Ali</td>
    <td>12</td>
  </tr>
  <tr>
    <td>Sophie</td>
    <td>15</td>
  </tr>
  <tr>
    <td>Gesamt</td>
    <td>27</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <caption>Spendenlauf 10b</caption>
  <thead>
    <tr>
      <th>Name</th>
      <th>Runden</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Ali</td>
      <td>12</td>
    </tr>
    <tr>
      <td>Sophie</td>
      <td>15</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Gesamt</td>
      <td>27</td>
    </tr>
  </tfoot>
</table>
`,
    hints: [
      'Setze <code>&lt;thead&gt;</code> … <code>&lt;/thead&gt;</code> um die erste Zeile, <code>&lt;tbody&gt;</code> um die zwei Namen-Zeilen und <code>&lt;tfoot&gt;</code> um die Gesamt-Zeile.',
      'Reihenfolge: <code>&lt;caption&gt;</code>, dann <code>&lt;thead&gt;</code>, dann <code>&lt;tbody&gt;</code>, dann <code>&lt;tfoot&gt;</code> – jeweils mit End-Tag.'
    ],
    alternatives: [
      `<table border="1">
  <caption>Spendenlauf 10b</caption>
  <THEAD>
    <tr><th>Name</th><th>Runden</th></tr>
  </THEAD>

  <TBODY>
    <tr><td>Ali</td><td>12</td></tr>
    <tr><td>Sophie</td><td>15</td></tr>
  </TBODY>

  <TFOOT>
    <tr><td>Gesamt</td><td>27</td></tr>
  </TFOOT>
</table>`
    ],
    wrong: [
      `<table border="1">
  <caption>Spendenlauf 10b</caption>
  <thead>
    <tr><th>Name</th><th>Runden</th></tr>
  </thead>
  <tbody>
    <tr><td>Ali</td><td>12</td></tr>
    <tr><td>Sophie</td><td>15</td></tr>
    <tr><td>Gesamt</td><td>27</td></tr>
  </tbody>
</table>`
    ],
    checks: [
      { label: 'Die Kopfzeile steht in &lt;thead&gt;', test: h => h.$$('thead th').length >= 2 },
      { label: 'Es gibt ein &lt;tbody&gt; mit End-Tag im Code', test: h => h.balanced('tbody') },
      { label: 'Ali und Sophie stehen im &lt;tbody&gt;', test: h => /ali/i.test(h.text('tbody')) && /sophie/i.test(h.text('tbody')) },
      { label: 'Die Zeile „Gesamt“ steht in &lt;tfoot&gt;', test: h => /gesamt/i.test(h.text('tfoot')) },
      { label: '„Gesamt“ steht nicht mehr im &lt;tbody&gt;', test: h => !!h.$('tbody') && !/gesamt/i.test(h.text('tbody')) }
    ],
    funFact: 'Wenn du kein tbody schreibst, fügt der Browser heimlich selbst eins ein. Schau mal in die Entwicklertools (F12)!'
  },
  {
    id: 45,
    world: 5,
    type: 'lernen',
    xp: 15,
    title: 'Zellen verbinden: colspan',
    intro: `Manchmal soll eine Zelle über <b>mehrere Spalten</b> gehen – zum Beispiel eine Überschrift über die ganze Tabelle. Dafür gibt es das Attribut <code>colspan</code> (column span = Spalten überspannen). <code>colspan="3"</code> heißt: Diese Zelle ist so breit wie 3 normale Zellen. In dieser Zeile brauchst du dann entsprechend weniger Zellen.`,
    example: `<tr>
  <th colspan="2">Team Blau</th>
</tr>
<tr>
  <td>Tim</td>
  <td>Ayşe</td>
</tr>`,
    task: `Die Überschrift „Fußball-Turnier“ soll über <b>alle 3 Spalten</b> gehen. Gib ihr das passende <code>colspan</code>.`,
    starter: `<table border="1">
  <tr>
    <th>Fußball-Turnier</th>
  </tr>
  <tr>
    <th>Team</th>
    <th>Spiele</th>
    <th>Punkte</th>
  </tr>
  <tr>
    <td>10a</td>
    <td>3</td>
    <td>7</td>
  </tr>
  <tr>
    <td>10b</td>
    <td>3</td>
    <td>9</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <tr>
    <th colspan="3">Fußball-Turnier</th>
  </tr>
  <tr>
    <th>Team</th>
    <th>Spiele</th>
    <th>Punkte</th>
  </tr>
  <tr>
    <td>10a</td>
    <td>3</td>
    <td>7</td>
  </tr>
  <tr>
    <td>10b</td>
    <td>3</td>
    <td>9</td>
  </tr>
</table>
`,
    hints: [
      'Das Attribut kommt ins Start-Tag der Überschriften-Zelle.',
      '<code>&lt;th colspan="3"&gt;Fußball-Turnier&lt;/th&gt;</code>'
    ],
    alternatives: [
      `<table border="1">
  <tr>
    <TH COLSPAN='3'>Fußball-Turnier</TH>
  </tr>
  <tr>
    <th>Team</th>
    <th>Spiele</th>
    <th>Punkte</th>
  </tr>
  <tr>
    <td>10a</td>
    <td>3</td>
    <td>7</td>
  </tr>
  <tr>
    <td>10b</td>
    <td>3</td>
    <td>9</td>
  </tr>
</table>`
    ],
    wrong: [
      `<table border="1">
  <tr>
    <th colspan="2">Fußball-Turnier</th>
  </tr>
  <tr>
    <th>Team</th>
    <th>Spiele</th>
    <th>Punkte</th>
  </tr>
  <tr>
    <td>10a</td>
    <td>3</td>
    <td>7</td>
  </tr>
  <tr>
    <td>10b</td>
    <td>3</td>
    <td>9</td>
  </tr>
</table>`
    ],
    checks: [
      { label: 'Eine Zelle hat colspan="3"', test: h => h.$$('th, td').some(c => (c.getAttribute('colspan') || '').trim() === '3') },
      { label: 'Es ist die Zelle „Fußball-Turnier“', test: h => h.$$('th, td').some(c => (c.getAttribute('colspan') || '').trim() === '3' && /turnier/i.test(c.textContent)) },
      { label: 'Die Tabelle hat noch alle Daten (10a und 10b)', test: h => /10a/.test(h.text('table')) && /10b/.test(h.text('table')) }
    ],
    funFact: 'Zähl nach: In jeder Zeile müssen die Zellen zusammen (inklusive colspan) gleich viele Spalten ergeben – sonst steht die Tabelle schief.'
  },
  {
    id: 46,
    world: 5,
    type: 'lernen',
    xp: 15,
    title: 'Zellen verbinden: rowspan',
    intro: `Das Gegenstück zu <code>colspan</code> ist <code>rowspan</code>: Eine Zelle geht über <b>mehrere Zeilen</b> nach unten. <code>rowspan="2"</code> heißt: Die Zelle reicht 2 Zeilen hoch. Wichtig: In der Zeile darunter lässt du diese Zelle dann <b>weg</b> – sonst ist sie doppelt da und die Tabelle verrutscht.`,
    example: `<tr>
  <td rowspan="2">Samstag</td>
  <td>Training</td>
</tr>
<tr>
  <td>Spiel</td>
</tr>`,
    task: `„Montag“ steht zweimal in der Tabelle. Gib der ersten Montag-Zelle <code>rowspan="2"</code> und lösche die zweite Montag-Zelle.`,
    starter: `<table border="1">
  <caption>Programm Klassenfahrt</caption>
  <tr>
    <th>Tag</th>
    <th>Programm</th>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Anreise</td>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Stadtrallye</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Wanderung</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <caption>Programm Klassenfahrt</caption>
  <tr>
    <th>Tag</th>
    <th>Programm</th>
  </tr>
  <tr>
    <td rowspan="2">Montag</td>
    <td>Anreise</td>
  </tr>
  <tr>
    <td>Stadtrallye</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Wanderung</td>
  </tr>
</table>
`,
    hints: [
      'Erste Montag-Zelle: <code>&lt;td rowspan="2"&gt;Montag&lt;/td&gt;</code>.',
      'In der Stadtrallye-Zeile bleibt nur noch <code>&lt;td&gt;Stadtrallye&lt;/td&gt;</code> übrig.'
    ],
    alternatives: [
      `<table border="1">
  <caption>Programm Klassenfahrt</caption>
  <tr>
    <th>Tag</th>
    <th>Programm</th>
  </tr>
  <tr>
    <td ROWSPAN='2'>Montag</td>
    <td>Anreise</td>
  </tr>

  <tr>
    <td>Stadtrallye</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Wanderung</td>
  </tr>
</table>`
    ],
    wrong: [
      `<table border="1">
  <caption>Programm Klassenfahrt</caption>
  <tr>
    <th>Tag</th>
    <th>Programm</th>
  </tr>
  <tr>
    <td rowspan="2">Montag</td>
    <td>Anreise</td>
  </tr>
  <tr>
    <td>Montag</td>
    <td>Stadtrallye</td>
  </tr>
  <tr>
    <td>Dienstag</td>
    <td>Wanderung</td>
  </tr>
</table>`
    ],
    checks: [
      { label: 'Die Zelle „Montag“ hat rowspan="2"', test: h => h.$$('td, th').some(c => /montag/i.test(c.textContent) && (c.getAttribute('rowspan') || '').trim() === '2') },
      { label: '„Montag“ steht nur noch einmal in der Tabelle', test: h => h.$$('td, th').filter(c => /montag/i.test(c.textContent)).length === 1 },
      { label: 'Die Zeile mit der Stadtrallye hat nur noch 1 Zelle', test: h => { const tr = h.$$('tr').find(r => /stadtrallye/i.test(r.textContent)); return !!tr && tr.children.length === 1; } }
    ],
    funFact: 'colspan und rowspan kann man auch kombinieren – eine Zelle kann also gleichzeitig breiter und höher sein.'
  },
  {
    id: 47,
    world: 5,
    type: 'fehler',
    xp: 15,
    title: 'Tabellen-Tohuwabohu',
    intro: `Bei Tabellen gibt es viele Tags – und damit viele Chancen für Tippfehler. Der Browser versucht, kaputte Tabellen zu reparieren. Oft verrutschen dabei aber Zellen oder es entstehen leere Kästchen.`,
    example: '',
    task: `In dieser Tabelle stecken <b>3 Fehler</b>: ein Tippfehler in einem Tag, ein fehlendes <code>&lt;/tr&gt;</code> und ein End-Tag ohne Schrägstrich. Finde und behebe sie! Am Ende soll jede Zeile genau 2 Zellen haben.`,
    starter: `<table border="1">
  <tr>
    <th>Name</th>
    <th>Lieblingsfach</th>
  </tr>
  <tr>
    <td>Lena</td>
    <tb>Mathe</tb>
  </tr>
  <tr>
    <td>Jonas</td>
    <td>Sport<td>

</table>
`,
    solution: `<table border="1">
  <tr>
    <th>Name</th>
    <th>Lieblingsfach</th>
  </tr>
  <tr>
    <td>Lena</td>
    <td>Mathe</td>
  </tr>
  <tr>
    <td>Jonas</td>
    <td>Sport</td>
  </tr>
</table>
`,
    hints: [
      'Schau dir die Mathe-Zeile genau an – heißt das Tag wirklich so? Und wie endet die Jonas-Zeile?',
      'Aus <code>&lt;tb&gt;</code> wird <code>&lt;td&gt;</code>, hinter „Sport“ gehört <code>&lt;/td&gt;</code> und danach <code>&lt;/tr&gt;</code>.'
    ],
    alternatives: [
      `<table border="1">
  <tr>
    <th>Name</th>
    <th>Lieblingsfach</th>
  </tr>
  <tr>
    <TD>Lena</TD>
    <TD>Mathe</TD>
  </tr>
  <tr>
    <td>Jonas</td>
    <td>Sport</td>
  </TR>

</table>`
    ],
    wrong: [
      `<table border="1">
  <tr>
    <th>Name</th>
    <th>Lieblingsfach</th>
  </tr>
  <tr>
    <td>Lena</td>
    <td>Mathe</td>
  </tr>
  <tr>
    <td>Jonas</td>
    <td>Sport<td>

</table>`
    ],
    checks: [
      { label: 'Kein falsches &lt;tb&gt;-Tag mehr', test: h => h.opens('tb') === 0 && h.closes('tb') === 0 },
      { label: 'Mathe steht in einer &lt;td&gt;', test: h => h.$$('td').some(td => /mathe/i.test(td.textContent)) },
      { label: 'Alle &lt;td&gt; werden mit &lt;/td&gt; geschlossen', test: h => h.balanced('td') },
      { label: 'Alle 3 Zeilen werden mit &lt;/tr&gt; geschlossen', test: h => h.opens('tr') === 3 && h.balanced('tr') },
      { label: 'Jede Zeile hat genau 2 Zellen', test: h => h.$$('tr').length === 3 && h.$$('tr').every(tr => tr.children.length === 2) }
    ],
    funFact: 'Bevor es CSS gab, haben Webdesigner ganze Webseiten-Layouts mit unsichtbaren Tabellen gebaut. Heute ist das ein absolutes No-Go.'
  },
  {
    id: 48,
    world: 5,
    type: 'verbessern',
    xp: 20,
    title: 'Echte Kopfzeile statt Fettschrift',
    intro: `Diese Tabelle sieht okay aus: Die Kopfzeile ist fett. Aber sie wurde mit <code>&lt;td&gt;</code> und <code>&lt;b&gt;</code> (fett) gebaut! Für den Browser ist das nur fetter Text, keine Spaltenüberschrift. Richtig ist <code>&lt;th&gt;</code> – das ist automatisch fett <b>und</b> hat eine Bedeutung. Außerdem fehlt ein Titel.`,
    example: `<!-- schlecht -->
<td><b>Name</b></td>

<!-- gut -->
<th>Name</th>`,
    task: `Verbessere die Tabelle:<ul><li>Die erste Zeile soll aus <code>&lt;th&gt;</code>-Zellen bestehen (ohne <code>&lt;b&gt;</code>).</li><li>Füge eine <code>&lt;caption&gt;</code> mit dem Text <b>Meine Highscores</b> hinzu.</li></ul>`,
    starter: `<table border="1">
  <tr>
    <td><b>Game</b></td>
    <td><b>Highscore</b></td>
    <td><b>Datum</b></td>
  </tr>
  <tr>
    <td>Tetris</td>
    <td>48200</td>
    <td>12.03.</td>
  </tr>
  <tr>
    <td>Snake</td>
    <td>312</td>
    <td>02.05.</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <caption>Meine Highscores</caption>
  <tr>
    <th>Game</th>
    <th>Highscore</th>
    <th>Datum</th>
  </tr>
  <tr>
    <td>Tetris</td>
    <td>48200</td>
    <td>12.03.</td>
  </tr>
  <tr>
    <td>Snake</td>
    <td>312</td>
    <td>02.05.</td>
  </tr>
</table>
`,
    hints: [
      'Ersetze in der ersten Zeile <code>&lt;td&gt;&lt;b&gt;Game&lt;/b&gt;&lt;/td&gt;</code> durch <code>&lt;th&gt;Game&lt;/th&gt;</code> – genauso bei den anderen zwei.',
      'Die <code>&lt;caption&gt;Meine Highscores&lt;/caption&gt;</code> kommt direkt nach <code>&lt;table border="1"&gt;</code>.'
    ],
    alternatives: [
      `<table border="1">
  <caption>Meine Highscores</caption>
  <thead>
    <tr><TH>Game</TH><TH>Highscore</TH><TH>Datum</TH></tr>
  </thead>
  <tbody>
    <tr><td>Tetris</td><td>48200</td><td>12.03.</td></tr>
    <tr><td>Snake</td><td>312</td><td>02.05.</td></tr>
  </tbody>
</table>`
    ],
    wrong: [
      `<table border="1">
  <caption>Meine Highscores</caption>
  <tr>
    <th><b>Game</b></th>
    <th><b>Highscore</b></th>
    <th><b>Datum</b></th>
  </tr>
  <tr>
    <td>Tetris</td>
    <td>48200</td>
    <td>12.03.</td>
  </tr>
  <tr>
    <td>Snake</td>
    <td>312</td>
    <td>02.05.</td>
  </tr>
</table>`
    ],
    checks: [
      { label: 'Die erste Zeile hat 3 &lt;th&gt; und keine &lt;td&gt;', test: h => { const tr = h.$('tr'); return !!tr && tr.querySelectorAll('th').length === 3 && tr.querySelectorAll('td').length === 0; } },
      { label: 'Kein &lt;b&gt; mehr im Code', test: h => h.opens('b') === 0 },
      { label: 'Die Daten stehen weiterhin in &lt;td&gt;', test: h => h.$$('td').length >= 6 },
      { label: 'Es gibt eine &lt;caption&gt; „Meine Highscores“', test: h => /meine highscores/i.test(h.text('caption')) }
    ],
    funFact: 'Screenreader lesen bei th-Tabellen zu jeder Zelle die passende Überschrift vor, z. B. „Highscore: 48200“.'
  },
  {
    id: 49,
    world: 5,
    type: 'fehler',
    xp: 20,
    title: 'Verrutschte Zellen',
    intro: `Mit <code>colspan</code> und <code>rowspan</code> kann man schöne Tabellen bauen. Aber eine falsche Zahl oder ein Tippfehler im Attribut-Namen, und die Zellen rutschen durcheinander. Tipp: Zähle die Spalten der Tabelle nach!`,
    example: '',
    task: `Diese Tabelle hat <b>3 Fehler</b>:<ul><li>Die Überschrift „Ergebnisse von Mia“ geht nicht über alle Spalten.</li><li>„Laufen“ soll über 2 Zeilen gehen, aber das Attribut ist falsch geschrieben.</li><li>Eine Kopfzelle wird mit dem falschen End-Tag geschlossen.</li></ul>`,
    starter: `<table border="1">
  <caption>Bundesjugendspiele 10b</caption>
  <tr>
    <th colspan="2">Ergebnisse von Mia</th>
  </tr>
  <tr>
    <th>Disziplin</th>
    <th>Strecke</th>
    <th>Punkte</td>
  </tr>
  <tr>
    <td rowsapn="2">Laufen</td>
    <td>50 m</td>
    <td>320</td>
  </tr>
  <tr>
    <td>800 m</td>
    <td>410</td>
  </tr>
  <tr>
    <td>Weitsprung</td>
    <td>-</td>
    <td>380</td>
  </tr>
</table>
`,
    solution: `<table border="1">
  <caption>Bundesjugendspiele 10b</caption>
  <tr>
    <th colspan="3">Ergebnisse von Mia</th>
  </tr>
  <tr>
    <th>Disziplin</th>
    <th>Strecke</th>
    <th>Punkte</th>
  </tr>
  <tr>
    <td rowspan="2">Laufen</td>
    <td>50 m</td>
    <td>320</td>
  </tr>
  <tr>
    <td>800 m</td>
    <td>410</td>
  </tr>
  <tr>
    <td>Weitsprung</td>
    <td>-</td>
    <td>380</td>
  </tr>
</table>
`,
    hints: [
      'Die Tabelle hat 3 Spalten. Lies das Attribut bei „Laufen“ Buchstabe für Buchstabe. Und schau, wie die Zelle „Punkte“ endet.',
      '<code>colspan="3"</code>, <code>rowspan="2"</code> und <code>&lt;th&gt;Punkte&lt;/th&gt;</code>.'
    ],
    alternatives: [
      `<table border="1">
  <caption>Bundesjugendspiele 10b</caption>
  <tr>
    <th colspan='3'>Ergebnisse von Mia</th>
  </tr>
  <tr>
    <th>Disziplin</th>
    <th>Strecke</th>
    <TH>Punkte</TH>
  </tr>
  <tr>
    <td ROWSPAN="2">Laufen</td>
    <td>50 m</td>
    <td>320</td>
  </tr>
  <tr>
    <td>800 m</td>
    <td>410</td>
  </tr>
  <tr>
    <td>Weitsprung</td>
    <td>-</td>
    <td>380</td>
  </tr>
</table>`
    ],
    wrong: [
      `<table border="1">
  <caption>Bundesjugendspiele 10b</caption>
  <tr>
    <th colspan="2">Ergebnisse von Mia</th>
  </tr>
  <tr>
    <th>Disziplin</th>
    <th>Strecke</th>
    <th>Punkte</th>
  </tr>
  <tr>
    <td rowspan="2">Laufen</td>
    <td>50 m</td>
    <td>320</td>
  </tr>
  <tr>
    <td>800 m</td>
    <td>410</td>
  </tr>
  <tr>
    <td>Weitsprung</td>
    <td>-</td>
    <td>380</td>
  </tr>
</table>`
    ],
    checks: [
      { label: '„Ergebnisse von Mia“ geht über 3 Spalten', test: h => h.$$('th, td').some(c => /ergebnisse/i.test(c.textContent) && (c.getAttribute('colspan') || '').trim() === '3') },
      { label: '„Laufen“ hat rowspan="2"', test: h => h.$$('td, th').some(c => /laufen/i.test(c.textContent) && (c.getAttribute('rowspan') || '').trim() === '2') },
      { label: 'Kein Tippfehler „rowsapn“ mehr', test: h => !h.raw(/rowsapn/i) },
      { label: 'Jedes &lt;th&gt; wird mit &lt;/th&gt; geschlossen', test: h => h.balanced('th') }
    ],
    funFact: 'Profis zeichnen komplizierte Tabellen erst auf Karopapier, bevor sie colspan und rowspan setzen.'
  },
  {
    id: 50,
    world: 5,
    type: 'projekt',
    xp: 50,
    title: 'BOSS: Dein Stundenplan',
    intro: `Boss-Level! Bau deinen eigenen Stundenplan als richtige HTML-Tabelle. Alles aus dieser Welt kommt zum Einsatz: Kopfzellen, Titel, Kopf und Körper der Tabelle – und natürlich verbundene Zellen für die Pause und eine Doppelstunde.`,
    example: `<tr>
  <td colspan="6">Große Pause</td>
</tr>`,
    task: `Baue im Grundgerüst:<ul><li>eine <code>&lt;h1&gt;</code> mit eigenem Titel,</li><li>eine Tabelle mit <code>&lt;caption&gt;</code>,</li><li>ein <code>&lt;thead&gt;</code> mit mindestens 6 <code>&lt;th&gt;</code>: z. B. „Stunde“ und die Tage <b>Montag bis Freitag</b>,</li><li>ein <code>&lt;tbody&gt;</code> mit mindestens 4 Zeilen,</li><li>eine Pausen-Zeile mit <code>colspan</code>,</li><li>eine Doppelstunde mit <code>rowspan</code>.</li></ul>`,
    starter: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Stundenplan</title>
</head>
<body>
  <!-- Dein Code hier -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html>
<head>
  <title>Mein Stundenplan</title>
</head>
<body>
  <h1>Stundenplan der 10b</h1>
  <table border="1">
    <caption>Stundenplan 1. Halbjahr</caption>
    <thead>
      <tr>
        <th>Stunde</th>
        <th>Montag</th>
        <th>Dienstag</th>
        <th>Mittwoch</th>
        <th>Donnerstag</th>
        <th>Freitag</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>1</th>
        <td rowspan="2">Mathe</td>
        <td>Deutsch</td>
        <td>Englisch</td>
        <td>Bio</td>
        <td>Sport</td>
      </tr>
      <tr>
        <th>2</th>
        <td>Deutsch</td>
        <td>Englisch</td>
        <td>Bio</td>
        <td>Sport</td>
      </tr>
      <tr>
        <td colspan="6">Große Pause</td>
      </tr>
      <tr>
        <th>3</th>
        <td>Informatik</td>
        <td>Geschichte</td>
        <td>Mathe</td>
        <td>Chemie</td>
        <td>Kunst</td>
      </tr>
    </tbody>
  </table>
</body>
</html>
`,
    hints: [
      'Bau zuerst das Gerüst: <code>&lt;table&gt;</code>, <code>&lt;caption&gt;</code>, <code>&lt;thead&gt;</code> mit der Tage-Zeile, dann <code>&lt;tbody&gt;</code>. Pause: eine Zelle mit <code>colspan="6"</code>.',
      'Doppelstunde: <code>&lt;td rowspan="2"&gt;Mathe&lt;/td&gt;</code> – und in der nächsten Zeile für diesen Tag keine Zelle schreiben.'
    ],
    alternatives: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Stundenplan</title>
</head>
<body>
  <h1>Mein Plan</h1>
  <table border='1'>
    <caption>10c</caption>
    <THEAD>
      <tr><th>Std.</th><th>Mo</th><th>Di</th><th>Mi</th><th>Do</th><th>Fr</th></tr>
    </THEAD>
    <TBODY>
      <tr><td>1</td><td>Deutsch</td><td>Mathe</td><td>Kunst</td><td>Sport</td><td rowspan='2'>Bio</td></tr>
      <tr><td>2</td><td>Deutsch</td><td>Mathe</td><td>Kunst</td><td>Sport</td></tr>
      <tr><td colspan='6'>Pause</td></tr>
      <tr><td>3</td><td>Englisch</td><td>Physik</td><td>Musik</td><td>Ethik</td><td>Informatik</td></tr>
    </TBODY>
  </table>
</body>
</html>`
    ],
    wrong: [
      `<!DOCTYPE html>
<html>
<head>
  <title>Mein Stundenplan</title>
</head>
<body>
  <h1>Mein Plan</h1>
  <table border="1">
    <caption>10c</caption>
    <thead>
      <tr><th>Stunde</th><th>Montag</th><th>Dienstag</th><th>Mittwoch</th><th>Donnerstag</th><th>Freitag</th></tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>Deutsch</td><td>Mathe</td><td>Kunst</td><td>Sport</td><td>Bio</td></tr>
      <tr><td>2</td><td>Deutsch</td><td>Mathe</td><td>Kunst</td><td>Sport</td><td>Bio</td></tr>
      <tr><td colspan="6">Pause</td></tr>
      <tr><td>3</td><td>Englisch</td><td>Physik</td><td>Musik</td><td>Ethik</td><td>Informatik</td></tr>
    </tbody>
  </table>
</body>
</html>`
    ],
    checks: [
      { label: 'Es gibt eine &lt;h1&gt; mit Text', test: h => h.text('h1').length > 0 },
      { label: 'Die Tabelle hat eine &lt;caption&gt; mit Text', test: h => h.text('table caption').length > 0 },
      { label: 'Im &lt;thead&gt; stehen mindestens 6 &lt;th&gt;', test: h => h.$$('thead th').length >= 6 },
      { label: 'Die Tage Montag bis Freitag stehen in den Kopfzellen', test: h => { const t = h.$$('thead th').map(th => th.textContent.toLowerCase().trim()); return ['mo', 'di', 'mi', 'do', 'fr'].every(d => t.some(x => x.startsWith(d))); } },
      { label: 'Ein &lt;tbody&gt; mit mindestens 4 Zeilen ist im Code', test: h => h.balanced('tbody') && h.$$('tbody tr').length >= 4 },
      { label: 'Eine Zelle nutzt colspan (z. B. die Pause)', test: h => h.$$('td, th').some(c => parseInt(c.getAttribute('colspan'), 10) > 1) },
      { label: 'Eine Zelle nutzt rowspan (z. B. eine Doppelstunde)', test: h => h.$$('td, th').some(c => parseInt(c.getAttribute('rowspan'), 10) > 1) }
    ],
    funFact: 'Viele Schul-Apps zeigen deinen Stundenplan im Hintergrund auch als Tabelle an – du hast jetzt quasi dein eigenes Schul-App-Feature gebaut.'
  }
]);
