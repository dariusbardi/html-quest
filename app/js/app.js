/* ================= HTML-Quest – App-Logik ================= */
(function () {
  'use strict';

  // ---------- Daten ----------
  const LEVELS = (window.LEVELS || []).filter(function (l) { return l.id >= 1 && l.id <= 100; }).sort(function (a, b) { return a.id - b.id; });
  const BY_ID = {}; LEVELS.forEach(function (l) { BY_ID[l.id] = l; });
  const TOTAL = LEVELS.length || 100;

  const WORLDS = [
    { n: 1, name: 'Erste Schritte', desc: 'Tags, Überschriften, Absätze und das Grundgerüst' },
    { n: 2, name: 'Text gestalten', desc: 'Fett, kursiv, Zitate, Umbrüche und mehr' },
    { n: 3, name: 'Listen', desc: 'Aufzählungen, Nummerierungen, Begriffslisten' },
    { n: 4, name: 'Links & Bilder', desc: 'Verlinken, Bilder einbauen, Sprungmarken' },
    { n: 5, name: 'Tabellen', desc: 'Zeilen, Spalten, Kopfzeilen und verbundene Zellen' },
    { n: 6, name: 'Formulare', desc: 'Eingabefelder, Checkboxen, Auswahllisten' },
    { n: 7, name: 'Struktur & Semantik', desc: 'header, nav, main, section, footer & Co.' },
    { n: 8, name: 'CSS – Farbe ins Spiel', desc: 'Farben, Schriften und Selektoren' },
    { n: 9, name: 'Bilder & GIFs', desc: 'Eigene Bilder, GIFs und Bilder aus dem Internet' },
    { n: 10, name: 'Deine eigene Website', desc: 'Abschlussprojekte und das große Finale' }
  ];
  // Icon aus icons.js (vom Design). Fällt still auf "nichts" zurück.
  function ic(name) {
    const svg = window.ICONS && window.ICONS[name];
    return svg ? '<span class="ic ic-' + name + '" aria-hidden="true">' + svg + '</span>' : '';
  }
  function fillIcons(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('[data-ic]'), function (el) {
      if (!el.firstElementChild) el.innerHTML = (window.ICONS && window.ICONS[el.dataset.ic]) || '';
      el.setAttribute('aria-hidden', 'true');
    });
  }
  function initials(name) {
    const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    return (parts[0][0] + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }
  function starsHtml(n) { let s = ''; for (let i = 0; i < n; i++) s += ic('star-filled'); return s; }
  const RANKS = ['Neuling', 'Tag-Tipper', 'Text-Talent', 'Listen-Legende', 'Link-Lotse', 'Tabellen-Titan',
    'Formular-Profi', 'Struktur-Meister', 'CSS-Künstler', 'Layout-Magier', 'HTML-Held'];
  const TYPE_LABEL = { lernen: 'Lernen', fehler: 'Fehler finden', verbessern: 'Verbessern', projekt: 'Boss-Projekt' };
  const AVATARS = ['#e8590c', '#1971c2', '#2f9e44', '#c2255c', '#6741d9', '#0c8599', '#f08c00', '#495057'];

  const BADGES = [
    { id: 'first', icon: 'badge-first', name: 'Erster Schritt', desc: 'Dein erstes Level geschafft', test: function (s) { return doneCount(s) >= 1; } },
    { id: 'ten', icon: 'badge-ten', name: 'Zehner-Club', desc: '10 Level geschafft', test: function (s) { return doneCount(s) >= 10; } },
    { id: 'quarter', icon: 'badge-quarter', name: 'Entdecker', desc: '25 Level geschafft', test: function (s) { return doneCount(s) >= 25; } },
    { id: 'half', icon: 'badge-half', name: 'Halbzeit', desc: '50 Level geschafft', test: function (s) { return doneCount(s) >= 50; } },
    { id: 'all', icon: 'badge-all', name: 'HTML-Held', desc: 'Alle 100 Level geschafft', test: function (s) { return doneCount(s) >= 100; } },
    { id: 'stars10', icon: 'badge-stars10', name: 'Sternensammler', desc: '10 Level mit 3 Sternen', test: function (s) { return countStars(s, 3) >= 10; } },
    { id: 'stars50', icon: 'badge-stars50', name: 'Superstar', desc: '50 Level mit 3 Sternen', test: function (s) { return countStars(s, 3) >= 50; } },
    { id: 'bugs', icon: 'badge-bugs', name: 'Bug-Jäger', desc: '5 „Fehler finden“-Level geschafft', test: function (s) { return countType(s, 'fehler') >= 5; } },
    { id: 'fixer', icon: 'badge-fixer', name: 'Code-Doktor', desc: '5 „Verbessern“-Level geschafft', test: function (s) { return countType(s, 'verbessern') >= 5; } },
    { id: 'boss', icon: 'badge-boss', name: 'Boss-Bezwinger', desc: 'Ein Boss-Level geschafft', test: function (s) { return countType(s, 'projekt') >= 1; } },
    { id: 'boss5', icon: 'badge-boss5', name: 'Drachentöter', desc: '5 Boss-Level geschafft', test: function (s) { return countType(s, 'projekt') >= 5; } },
    { id: 'css', icon: 'badge-css', name: 'Farbenfroh', desc: 'Welt 8 abgeschlossen (CSS!)', test: function (s) { return worldDone(s, 8); } },
    { id: 'play', icon: 'badge-play', name: 'Forscher', desc: 'Ein eigenes Projekt erstellt', test: function (s) { return !!s.flags.savedFile; } },
    { id: 'ref', icon: 'badge-ref', name: 'Nachschlager', desc: 'Einen Befehl aus dem Lexikon kopiert', test: function (s) { return !!s.flags.copiedRef; } },
    { id: 'img', icon: 'badge-img', name: 'Fotograf', desc: 'Ein eigenes Bild hochgeladen', test: function (s) { return !!s.flags.uploadedImage; } }
  ];

  // ---------- Speichern ----------
  const KEY = 'htmlquest.v1';
  function defaultState() {
    return { name: '', avatar: 0, done: {}, xpEarned: {}, drafts: {}, hintsUsed: {}, solutionSeen: {}, badges: [], flags: {},
      last: 1, playground: null, settings: { theme: 'light', unlockAll: false, fontSize: 14.5 } };
  }
  let S = defaultState();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const p = JSON.parse(raw); S = Object.assign(defaultState(), p); S.settings = Object.assign(defaultState().settings, p.settings || {}); S.flags = p.flags || {}; }
  } catch (e) { /* ignorieren */ }
  let saveTimer = null;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 200); }
  let fsStatus = null;   // Speicherort der Projekte (siehe Projekte)
  function saveNow() { S.savedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* voll/gesperrt */ } stateToFolder(); }
  window.addEventListener('beforeunload', function (e) {
    saveNow();
    if (typeof P !== 'undefined' && P && P.dirty) {   // letzte Änderung noch nicht im Ordner
      e.preventDefault(); e.returnValue = '';
      flushProject().then(function () { if (window.questApp) window.questApp.close(); });
    }
  });

  function doneCount(s) { return Object.keys((s || S).done).length; }
  function countStars(s, n) { return Object.values(s.done).filter(function (v) { return v >= n; }).length; }
  function countType(s, t) { return Object.keys(s.done).filter(function (id) { return BY_ID[id] && BY_ID[id].type === t; }).length; }
  function worldLevels(n) { return LEVELS.filter(function (l) { return l.world === n; }); }
  function worldDone(s, n) { const w = worldLevels(n); return w.length > 0 && w.every(function (l) { return s.done[l.id]; }); }
  function totalXp() { return Object.values(S.xpEarned).reduce(function (a, b) { return a + b; }, 0); }
  function isUnlocked(id) { return S.settings.unlockAll || id === 1 || !!S.done[id] || !!S.done[id - 1] || !BY_ID[id - 1]; }
  function nextOpenLevel() {
    for (let i = 0; i < LEVELS.length; i++) if (!S.done[LEVELS[i].id]) return LEVELS[i].id;
    return LEVELS.length ? LEVELS[LEVELS.length - 1].id : 1;
  }

  // ---------- Hilfen ----------
  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function debounce(fn, ms) { let t; return function () { const a = arguments; clearTimeout(t); t = setTimeout(function () { fn.apply(null, a); }, ms); }; }

  function highlight(code) {
    const src = String(code);
    let out = '', i = 0;
    while (i < src.length) {
      if (src.startsWith('<!--', i)) {
        const end = src.indexOf('-->', i + 4); const j = end < 0 ? src.length : end + 3;
        out += '<span class="tk-com">' + escapeHtml(src.slice(i, j)) + '</span>'; i = j; continue;
      }
      if (src[i] === '<' && /[a-zA-Z\/!]/.test(src[i + 1] || '')) {
        const end = src.indexOf('>', i); const j = end < 0 ? src.length : end + 1;
        const tag = src.slice(i, j);
        const m = tag.match(/^<(\/?)([a-zA-Z0-9!-]+)([\s\S]*?)(\/?>)?$/);
        if (m) {
          let attrs = '', afterEq = false;
          (m[3] || '').replace(/(\s+)|("[^"]*"?|'[^']*'?)|(=)|([^\s="']+)/g, function (all, ws, str, eq, word) {
            if (ws) attrs += ws;
            else if (eq) { attrs += '<span class="tk-br">=</span>'; afterEq = true; return all; }
            else if (str) attrs += '<span class="tk-str">' + escapeHtml(str) + '</span>';
            else if (word) attrs += afterEq ? '<span class="tk-str">' + escapeHtml(word) + '</span>' : '<span class="tk-attr">' + escapeHtml(word) + '</span>';
            if (!ws) afterEq = false;
            return all;
          });
          out += '<span class="tk-br">&lt;' + m[1] + '</span><span class="tk-tag">' + escapeHtml(m[2]) + '</span>' + attrs + '<span class="tk-br">' + escapeHtml(m[4] || '') + '</span>';
        } else out += escapeHtml(tag);
        i = j; continue;
      }
      // Text bis zum nächsten "<"
      let j = src.indexOf('<', i + 1); if (j < 0) j = src.length;
      out += escapeHtml(src.slice(i, j)); i = j;
    }
    return out;
  }

  function toast(msg, kind, ms) {
    const el = document.createElement('div');
    el.className = 'toast' + (kind ? ' ' + kind : '');
    el.textContent = msg;
    $('#toasts').appendChild(el);
    const t = ms || 2400;
    setTimeout(function () { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; }, t);
    setTimeout(function () { el.remove(); }, t + 400);
  }

  function copyText(text) {
    const done = function () { toast('Kopiert!', 'ok'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { /* */ } ta.remove();
  }

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type: type || 'text/html;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  // ---------- Desktop-Fenster ----------
  const desk = window.questApp;
  if (desk) {
    document.documentElement.classList.add('desktop');
    if (desk.platform === 'darwin') document.documentElement.classList.add('mac');
    if (desk.nativeFrame) document.documentElement.classList.add('maximized'); // Windows 11 rundet selbst
    $('#winMin').onclick = function () { desk.minimize(); };
    $('#winMax').onclick = function () { desk.toggleMaximize(); };
    $('#winClose').onclick = function () { saveNow(); flushProject().then(function () { desk.close(); }); };
    desk.onMaximized(function (m) { if (!desk.nativeFrame) document.documentElement.classList.toggle('maximized', m); });
    const grip = $('#resizeGrip');
    grip.addEventListener('mousedown', function (e) { e.preventDefault(); desk.resizeStart(); });
    window.addEventListener('mouseup', function () { desk.resizeStop(); });
    window.addEventListener('blur', function () { desk.resizeStop(); });
  }
  function openExternal(url) {
    if (desk) desk.openExternal(url); else window.open(url, '_blank', 'noopener');
  }

  // ---------- Theme ----------
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', S.settings.theme === 'light' ? 'light' : 'dark');
    document.documentElement.style.setProperty('--editor-size', S.settings.fontSize + 'px');
    [levelCM, playCM].forEach(function (cm) { if (cm) cm.refresh(); });
  }
  $('#themeBtn').onclick = function () { S.settings.theme = S.settings.theme === 'light' ? 'dark' : 'light'; applyTheme(); save(); if (currentView === 'profile') renderProfile(); };

  // ---------- Navigation ----------
  let currentView = 'map';
  function showView(v) {
    currentView = v;
    $$('.view').forEach(function (el) { el.classList.toggle('active', el.id === 'view-' + v); });
    $$('.nav-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.view === v); });
    if (v === 'map') renderMap();
    if (v === 'profile') renderProfile();
    if (v === 'level') { if (!currentLevel) openLevel(S.last || nextOpenLevel()); setTimeout(function () { levelCM.refresh(); if (!isPhone()) levelCM.focus(); }, 30); }
    if (v === 'play') { initPlayground(); renderPlayView(); setTimeout(function () { playCM.refresh(); if (P && !isPhone()) playCM.focus(); }, 30); }
    if (v === 'ref' && !$('#refPage').firstChild) renderReference($('#refPage'), false);
  }
  $$('.nav-btn').forEach(function (b) { b.addEventListener('click', function () { showView(b.dataset.view); }); });
  $('#tbRank').onclick = function () { showView('profile'); };

  // ---------- Kopfzeile (Rang/XP) ----------
  function renderHeader() {
    const d = doneCount(S);
    const r = Math.min(10, Math.floor(d / 10));
    $('#rankBadge').textContent = r + 1;
    $('#rankTitle').textContent = RANKS[r];
    $('#xpFill').style.width = (r >= 10 ? 100 : (d % 10) * 10) + '%';
    $('#xpLabel').textContent = totalXp() + ' XP';
    $('#doneCount').textContent = d;
  }

  // ---------- Lernpfad ----------
  function renderMap() {
    const d = doneCount(S);
    const pct = Math.round(d / TOTAL * 100);
    $('#heroRing').style.setProperty('--p', pct);
    $('#heroPct').textContent = pct + '%';
    const name = S.name ? S.name : '';
    if (d === 0) { $('#heroEyebrow').textContent = 'Willkommen' + (name ? ', ' + name : '') + '!'; $('#heroTitle').textContent = 'Von 0 auf HTML-Profi'; $('#continueBtn').innerHTML = ic('play') + '<span>Los geht’s mit Level 1</span>'; }
    else if (d >= TOTAL) { $('#heroEyebrow').textContent = 'Legende!'; $('#heroTitle').textContent = 'Du hast alle Level geschafft!'; $('#continueBtn').innerHTML = ic('play') + '<span>Zu deinen Projekten</span>'; }
    else { $('#heroEyebrow').textContent = 'Weiter so' + (name ? ', ' + name : '') + '!'; $('#heroTitle').textContent = RANKS[Math.min(10, Math.floor(d / 10))] + ' · ' + d + ' von ' + TOTAL + ' Leveln'; $('#continueBtn').innerHTML = ic('play') + '<span>Weiter mit Level ' + nextOpenLevel() + '</span>'; }

    const cur = nextOpenLevel();
    const wrap = $('#worlds'); wrap.innerHTML = '';
    WORLDS.forEach(function (w) {
      const lv = worldLevels(w.n);
      if (!lv.length) return;
      const dn = lv.filter(function (l) { return S.done[l.id]; }).length;
      const anyOpen = lv.some(function (l) { return isUnlocked(l.id); });
      const sec = document.createElement('section');
      sec.className = 'world' + (anyOpen ? '' : ' locked');
      sec.dataset.n = w.n;
      sec.innerHTML = '<div class="world-head"><div class="world-icon">' + ic('world-' + w.n) + '</div><div><span class="world-num">Welt ' + w.n + '</span><h3>' + escapeHtml(w.name) + '</h3><p>' + escapeHtml(w.desc) + '</p></div>' +
        '<div class="world-prog">' + dn + ' / ' + lv.length + (dn === lv.length ? ' ' + ic('check') : '') + '<div class="bar"><i style="width:' + (dn / lv.length * 100) + '%"></i></div></div></div>';
      const row = document.createElement('div'); row.className = 'level-row';
      lv.forEach(function (l) {
        const b = document.createElement('button');
        const unlocked = isUnlocked(l.id), stars = S.done[l.id] || 0;
        b.className = 'level-node' + (stars ? ' done' : '') + (!unlocked ? ' locked' : '') + (l.id === cur && unlocked && !stars ? ' current' : '') + (l.type === 'projekt' ? ' boss' : '');
        b.setAttribute('aria-label', 'Level ' + l.id + ': ' + l.title + (stars ? ', geschafft' : '') + (!unlocked ? ', gesperrt' : ''));
        b.innerHTML = '<span class="ln-type">' + (unlocked ? ic(l.type) : '<span class="lock-ico">' + ic('lock') + '</span>') + '</span>' + l.id +
          '<span class="ln-stars">' + starsHtml(stars) + '</span>' +
          '<span class="tooltip">' + escapeHtml(l.title) + '</span>';
        b.onclick = function () {
          if (!unlocked) { toast('Schaff zuerst Level ' + (l.id - 1) + '!', 'bad'); return; }
          openLevel(l.id); showView('level');
        };
        row.appendChild(b);
      });
      sec.appendChild(row);
      wrap.appendChild(sec);
    });
  }
  $('#continueBtn').onclick = function () {
    if (doneCount(S) >= TOTAL) { showView('play'); return; }
    openLevel(nextOpenLevel()); showView('level');
  };

  // ---------- Editoren ----------
  function makeEditor(host, onChange, extraKeys) {
    const cm = CodeMirror(host, {
      mode: 'htmlmixed', lineNumbers: true, tabSize: 2, indentUnit: 2, lineWrapping: true,
      autoCloseTags: true, matchTags: { bothTags: true }, autoCloseBrackets: true, styleActiveLine: true,
      extraKeys: Object.assign({
        'Tab': function (c) { if (c.somethingSelected()) c.indentSelection('add'); else c.replaceSelection('  ', 'end'); },
        'Ctrl-/': 'toggleComment', 'Cmd-/': 'toggleComment'
      }, extraKeys || {})
    });
    cm.on('change', onChange);
    return cm;
  }

  // Cursor dorthin, wo man schreiben soll: hinter "… hier …"-Kommentar, sonst vor </body>, sonst ans Ende
  function smartCursor(cm) {
    const n = cm.lineCount();
    for (let i = 0; i < n; i++) { const t = cm.getLine(i); if (/<!--[^>]*(hier|dein code|deine)[^>]*-->/i.test(t)) { cm.setCursor(i, t.length); return; } }
    for (let i = 0; i < n; i++) {
      if (/<\/body>/i.test(cm.getLine(i))) {
        if (i > 0 && /^\s*$/.test(cm.getLine(i - 1))) cm.setCursor(i - 1, cm.getLine(i - 1).length);
        else cm.setCursor(i, cm.getLine(i).search(/<\/body>/i));
        return;
      }
    }
    cm.setCursor(n, 0);
  }

  function writePreview(frame, code, opts) {
    let y = 0;
    try { y = frame.contentWindow ? frame.contentWindow.scrollY : 0; } catch (e) { /* */ }
    frame.onload = function () {
      let doc; try { doc = frame.contentDocument; } catch (e) { return; }
      if (!doc) return;
      try { frame.contentWindow.scrollTo(0, y); } catch (e) { /* */ }
      doc.addEventListener('click', function (e) {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        const href = a.getAttribute('href') || '';
        e.preventDefault();
        if (href.charAt(0) === '#') {
          const t = href.length > 1 ? doc.getElementById(decodeURIComponent(href.slice(1))) : doc.body;
          if (t) t.scrollIntoView({ behavior: 'smooth' }); else toast('Sprungziel „' + href + '“ nicht gefunden', 'bad');
        } else if (/^(https?:|mailto:)/i.test(href)) {
          toast('Öffnet im Browser: ' + href.slice(0, 50));
          openExternal(href);
        } else if (!(opts && opts.onLink && opts.onLink(href))) {
          toast('Link zu „' + href + '“ (gibt es in der App nicht)');
        }
      }, true);
      doc.addEventListener('submit', function (e) { e.preventDefault(); toast('Formular abgeschickt! (nur Übung)', 'ok'); }, true);
      reportBrokenImages(frame, doc);
    };
    frame.srcdoc = opts && opts.resolve ? opts.resolve(code) : window.QuestImages ? QuestImages.resolve(code) : code;
  }

  // ---------- Hinweis, wenn ein Bild nicht lädt ----------
  function imageProblem(src) {
    const s = String(src || '').trim();
    if (!s) return 'Ein Bild hat kein <b>src</b> – woher soll der Browser das Bild nehmen?';
    let m;
    if ((m = /^(?:\.\/)?bilder\/(.+)$/.exec(s)) && !/^meine-/.test(s)) return 'Das Bild <b>bilder/' + escapeHtml(m[1]) + '</b> gibt es nicht. Tippfehler? Schau unter <b>„Bilder“</b>, welche es gibt.';
    if (window.QuestImages && QuestImages.isLocal(s) && !/^[a-z]:\\/i.test(s)) {
      const file = s.split(/[?#]/)[0].split('/').pop();
      const stem = QuestImages.normName(file).replace(/\.[a-z0-9]+$/, '');
      const near = QuestImages.list().filter(function (x) { return x.name.replace(/\.[a-z0-9]+$/, '') === stem; })[0];
      if (near) return 'Die Datei <b>' + escapeHtml(file) + '</b> gibt es nicht – aber <b>' + escapeHtml(near.name) + '</b>. Andere Endung? Schreib <code>src="' + escapeHtml(near.name) + '"</code>.';
      return 'Die Bilddatei <b>' + escapeHtml(file) + '</b> gibt es hier noch nicht. Lade sie über <b>„Bilder“</b> hoch oder zieh sie in den Code-Editor – dann klappt <code>src="' + escapeHtml(file) + '"</code> sofort.';
    }
    if ((m = /^(?:\.\/)?bilder\/(.+)$/.exec(s))) return 'Das Bild <b>bilder/' + escapeHtml(m[1]) + '</b> gibt es nicht. Tippfehler? Schau unter <b>„Bilder“</b>, welche es gibt.';
    if (/^https?:\/\//i.test(s)) {
      const isImgExt = /\.(jpe?g|png|gif|webp|svg|bmp|avif)(\?|#|$)/i.test(s);
      if (/wikipedia\.org\/wiki\/|google\.[a-z.]+\/(search|imgres)|\/search\?|pinterest\.[a-z.]+\/pin\//i.test(s) || (!isImgExt && /\.(html?|php)(\?|#|$)|\/$/i.test(s)))
        return 'Das sieht nach der Adresse einer <b>Webseite</b> aus, nicht nach einem Bild. Rechtsklick direkt <b>auf das Bild</b> → <b>„Bildadresse kopieren“</b>.';
      return 'Ein Bild aus dem Internet lädt nicht. Mögliche Gründe: kein Internet, Tippfehler in der Adresse oder die Seite erlaubt das nicht. Tipp: Rechtsklick aufs Bild → <b>„Bild kopieren“</b> und im Editor <b>Strg+V</b>.';
    }
    if (/^[a-z]:\\|^file:/i.test(s)) return 'Pfade wie <b>C:\\…</b> funktionieren nur auf deinem PC. Lade das Bild lieber über <b>„Bilder“</b> hoch.';
    return 'Das Bild <b>' + escapeHtml(s) + '</b> wurde nicht gefunden. Prüfe Ordner und Dateinamen.';
  }
  // ---------- Tippfehler in Tags (<titel> statt <title>) ----------
  // Der Browser kennt jeden echten HTML-Tag. Alles andere wird zu einem "unbekannten Element" –
  // daran erkennen wir Tippfehler und deutsche Wörter.
  const KNOWN_TAGS = ('html head title body h1 h2 h3 h4 h5 h6 p a img ul ol li dl dt dd table tr td th thead tbody tfoot caption ' +
    'form input label button select option textarea div span header footer nav main section article aside figure figcaption ' +
    'strong em b i u s br hr blockquote q code pre mark small sub sup del ins audio video source iframe style script link meta ' +
    'abbr address time details summary fieldset legend progress meter picture canvas kbd cite').split(' ');
  const GERMAN_TAGS = {
    titel: 'title', ueberschrift: 'h1', 'überschrift': 'h1', absatz: 'p', bild: 'img', bilder: 'img', foto: 'img', liste: 'ul',
    aufzaehlung: 'ul', 'aufzählung': 'ul', punkt: 'li', listenpunkt: 'li', eintrag: 'li', tabelle: 'table', zeile: 'tr', zelle: 'td',
    spalte: 'td', knopf: 'button', schaltflaeche: 'button', 'schaltfläche': 'button', verweis: 'a', fett: 'strong', kursiv: 'em',
    unterstrichen: 'u', kopf: 'head', koerper: 'body', 'körper': 'body', inhalt: 'body', zitat: 'blockquote', formular: 'form',
    eingabe: 'input', feld: 'input', auswahl: 'select', bereich: 'div', kasten: 'div', box: 'div', kopfzeile: 'header',
    fusszeile: 'footer', 'fußzeile': 'footer', navigation: 'nav', menue: 'nav', 'menü': 'nav', hauptteil: 'main', abschnitt: 'section',
    umbruch: 'br', zeilenumbruch: 'br', linie: 'hr', strich: 'hr', video: 'video', ton: 'audio', musik: 'audio', farbe: 'span',
    schrift: 'span', text: 'p', paragraph: 'p', paragraf: 'p', titel1: 'h1', ueberschrift1: 'h1', unterueberschrift: 'h2', heading: 'h1', header1: 'h1', image: 'img', picture: 'picture', list: 'ul', bold: 'strong'
  };
  function editDistance(a, b) {
    const d = []; for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : Infinity);
    return d[a.length][b.length];
  }
  function suggestTag(t) {
    if (GERMAN_TAGS[t]) return GERMAN_TAGS[t];
    let best = null, bd = 99;
    KNOWN_TAGS.forEach(function (k) { const dd = editDistance(t, k); if (dd < bd) { bd = dd; best = k; } });
    return bd <= (t.length > 4 ? 2 : 1) ? best : null;
  }
  function unknownTags(frame, doc) {
    const W = frame.contentWindow; if (!W || !W.HTMLUnknownElement) return [];
    const seen = {};
    Array.prototype.forEach.call(doc.querySelectorAll('*'), function (el) {
      if (el instanceof W.HTMLUnknownElement) seen[el.localName] = 1;
    });
    return Object.keys(seen).map(function (t) { return { tag: t, fix: suggestTag(t) }; });
  }
  function tagProblem(u) {
    const t = '<b>&lt;' + escapeHtml(u.tag) + '&gt;</b>';
    if (u.fix) return 'Tippfehler? ' + t + ' gibt es in HTML nicht – meinst du <b>&lt;' + u.fix + '&gt;</b>?' + (GERMAN_TAGS[u.tag] ? ' HTML-Tags sind englische Wörter.' : '') + (/^(img|br|hr|input|meta|link|source)$/.test(u.fix) ? '' : ' Das End-Tag muss genauso heißen: <b>&lt;/' + u.fix + '&gt;</b>.');
    return t + ' ist kein HTML-Tag. Schau unter <b>„Befehle“</b> nach, wie der richtige heißt.';
  }

  function reportBrokenImages(frame, doc) {
    const pane = frame.closest('.pane'); if (!pane) return;
    let warn = pane.querySelector('.img-warn');
    if (!warn) {
      const actions = pane.querySelector('.pane-head .pane-actions');
      if (!actions) return;
      warn = document.createElement('button'); warn.type = 'button'; warn.className = 'img-warn'; warn.hidden = true;
      actions.insertBefore(warn, actions.firstChild);
      warn.onclick = function () { (warn._msgs || []).slice(0, 3).forEach(function (m) { toastHtml(m, 'bad', 8000); }); };
    }
    const broken = Array.prototype.filter.call(doc.images, function (im) { return im.complete && im.naturalWidth === 0; });
    const tags = unknownTags(frame, doc);
    frame._tagHints = tags.map(tagProblem);
    if (!broken.length && !tags.length) { warn.hidden = true; return; }
    const msgs = frame._tagHints.slice(); broken.forEach(function (im) { const m = imageProblem(im.getAttribute('src')); if (msgs.indexOf(m) < 0) msgs.push(m); });
    warn._msgs = msgs;
    const label = tags.length && !broken.length ? 'Tippfehler: &lt;' + escapeHtml(tags[0].tag) + '&gt;' + (tags.length > 1 ? ' +' + (tags.length - 1) : '')
      : broken.length && !tags.length ? (broken.length === 1 ? '1 Bild lädt nicht' : broken.length + ' Bilder laden nicht')
      : (broken.length + tags.length) + ' Probleme';
    warn.innerHTML = ic('alert') + '<span>' + label + '</span>';
    warn.title = 'Klicken für Hilfe';
    warn.hidden = false;
  }
  function toastHtml(html, kind, ms) {
    toast('', kind, ms);
    const all = $$('#toasts .toast'); const el = all[all.length - 1]; if (el) { el.innerHTML = '<span class="toast-text">' + html + '</span>'; el.classList.add('toast-long'); }
  }

  // ---------- Speichern & Öffnen ----------
  let saveCtx = null; // { code, name }
  function openSaveDialog(code, name, project) {
    saveCtx = { code: code, name: name, project: !!project };
    $('#saveModal').classList.add('open');
    setTimeout(function () { $('#saveAsHtml').focus(); }, 50);
  }
  function closeSaveDialog() { $('#saveModal').classList.remove('open'); }
  function savedInfo(r, what) {
    let msg = what + ' wird gespeichert.';
    const miss = r.missing && r.missing.length;
    if (miss) msg += ' Achtung: ' + r.missing.join(', ') + ' fehlt.';
    if (/src\s*=\s*["']?https?:/i.test(saveCtx.code)) msg += ' Bilder aus dem Internet brauchen beim Öffnen Internet.';
    toast(msg, miss ? 'bad' : 'ok', 5000);
    S.flags.savedFile = true; save(); awardSilently();
  }
  $('#saveAsHtml').onclick = async function () {
    if (!saveCtx) return; closeSaveDialog();
    if (saveCtx.project && P) { try { await exportProjectHtml(); toast('HTML-Datei wird heruntergeladen (Bilder und CSS sind eingebaut)', 'ok', 4000); } catch (err) { toast(err.message, 'bad'); } return; }
    const r = await QuestExport.saveHtml(saveCtx.code, saveCtx.name + '.html');
    savedInfo(r, 'HTML-Datei „' + saveCtx.name + '.html“');
  };
  $('#saveAsZip').onclick = async function () {
    if (!saveCtx) return; closeSaveDialog();
    if (saveCtx.project && P) { try { const z = await exportProjectZip(); toast('ZIP mit ' + z.count + ' Dateien wird heruntergeladen', 'ok', 4000); } catch (err) { toast(err.message, 'bad'); } return; }
    const r = await QuestExport.saveZip(saveCtx.code, saveCtx.name);
    savedInfo(r, 'Projekt-Ordner „' + saveCtx.name + '.zip“' + (r.count ? ' mit ' + r.count + (r.count === 1 ? ' Bild' : ' Bildern') : ''));
  };
  $('#saveCancel').onclick = closeSaveDialog;
  $('#saveModal').addEventListener('click', function (e) { if (e.target.id === 'saveModal') closeSaveDialog(); });
  $('#levelSave').onclick = function () { if (currentLevel) openSaveDialog(levelCM.getValue(), 'level-' + currentLevel.id + '-meine-website'); };

  // ---------- Level ----------
  let currentLevel = null;
  let lastResults = null;
  const levelCM = makeEditor($('#levelEditor'), function () {
    if (!currentLevel || loadingLevel) return;
    S.drafts[currentLevel.id] = levelCM.getValue(); save();
    updateLevelPreview(); liveCheck();
  }, { 'Ctrl-Enter': function () { checkLevel(); }, 'Cmd-Enter': function () { checkLevel(); },
    'Ctrl-S': function () { $('#levelSave').click(); }, 'Cmd-S': function () { $('#levelSave').click(); } });
  let loadingLevel = false;
  hookEditorImages(levelCM);
  const updateLevelPreview = debounce(function () { writePreview($('#levelPreview'), levelCM.getValue()); }, 250);
  const liveCheck = debounce(async function () {
    if (!currentLevel) return;
    const lv = currentLevel;
    const res = await QuestChecker.run(lv, levelCM.getValue());
    if (lv !== currentLevel) return;
    renderChecks(res.results, false);
  }, 700);

  function renderChecks(results, strict) {
    const ul = $('#lvChecks');
    const items = $$('li', ul);
    currentLevel.checks.forEach(function (c, i) {
      const li = items[i]; if (!li) return;
      const r = results ? results[i] : null;
      const was = li.classList.contains('ok');
      li.classList.remove('ok', 'bad', 'pop');
      if (r && r.ok) { li.classList.add('ok'); if (!was) { void li.offsetWidth; li.classList.add('pop'); } li.querySelector('.ci').innerHTML = ic('check'); }
      else if (r && strict) { li.classList.add('bad'); li.querySelector('.ci').innerHTML = ic('alert') || '!'; }
      else li.querySelector('.ci').textContent = '';
    });
  }

  function openLevel(id) {
    const lv = BY_ID[id]; if (!lv) return;
    currentLevel = lv; S.last = id; save();
    $('#view-level').dataset.mtab = 'task'; $('#mtabDot').hidden = true;
    const w = WORLDS[lv.world - 1] || WORLDS[0];
    $('#lvWorld').textContent = 'Welt ' + lv.world + ' · ' + w.name;
    const t = $('#lvType'); t.className = 'chip type ' + lv.type; t.innerHTML = ic(lv.type) + '<span>' + (TYPE_LABEL[lv.type] || lv.type) + '</span>';
    $('#lvXp').innerHTML = '+' + lv.xp + ' XP' + (S.done[id] ? '<span class="chip-stars">' + starsHtml(S.done[id]) + '</span>' : '');
    $('#lvTitle').textContent = 'Level ' + lv.id + ': ' + lv.title;
    $('#lvIntro').innerHTML = lv.intro || '';
    if (lv.example) { $('#lvExampleWrap').style.display = ''; $('#lvExample').innerHTML = highlight(lv.example); }
    else $('#lvExampleWrap').style.display = 'none';
    const ff = $('#lvFunfact'); if (lv.funFact) { ff.style.display = ''; ff.textContent = lv.funFact; } else ff.style.display = 'none';
    $('#lvTask').innerHTML = lv.task || '';
    $('#lvChecks').innerHTML = lv.checks.map(function (c) { return '<li><span class="ci"></span><span>' + c.label + '</span></li>'; }).join('');
    renderHints();
    $('#lvNum').textContent = lv.id;
    $('#prevLevel').disabled = !BY_ID[id - 1];
    $('#nextLevel').disabled = !BY_ID[id + 1] || !isUnlocked(id + 1);
    loadingLevel = true;
    const code = S.drafts[id] != null ? S.drafts[id] : lv.starter;
    levelCM.setValue(code);
    levelCM.clearHistory();
    loadingLevel = false;
    // Cursor ans Ende des Starter-Codes
    smartCursor(levelCM);
    writePreview($('#levelPreview'), code);
    $('.lesson-scroll').scrollTop = 0;
    liveCheck();
  }

  function renderHints() {
    const lv = currentLevel; const box = $('#lvHints'); box.innerHTML = '';
    const used = S.hintsUsed[lv.id] || 0;
    for (let i = 0; i < Math.min(used, lv.hints.length); i++) {
      const d = document.createElement('div'); d.className = 'hint';
      d.innerHTML = '<b class="hl">' + ic('bulb') + 'Tipp ' + (i + 1) + ':</b> ' + lv.hints[i];
      box.appendChild(d);
    }
    if (S.solutionSeen[lv.id]) {
      const d = document.createElement('div'); d.className = 'hint';
      d.innerHTML = '<b class="hl">' + ic('key') + 'Lösung:</b><pre class="code-block" style="padding:8px 0 4px">' + highlight(lv.solution) + '</pre><button class="mini-btn" id="useSolution">In den Editor übernehmen</button>';
      box.appendChild(d);
      $('#useSolution').onclick = function () { levelCM.setValue(lv.solution); levelCM.focus(); };
    }
    const hb = $('#hintBtn');
    hb.disabled = used >= lv.hints.length;
    hb.innerHTML = ic('bulb') + '<span>' + (used >= lv.hints.length ? 'Keine Tipps mehr' : 'Tipp (' + (lv.hints.length - used) + ')') + '</span>';
  }

  $('#hintBtn').onclick = function () {
    const lv = currentLevel; if (!lv) return;
    S.hintsUsed[lv.id] = Math.min(lv.hints.length, (S.hintsUsed[lv.id] || 0) + 1); save();
    renderHints();
    const sc = $('.lesson-scroll'); sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
  };
  $('#solutionBtn').onclick = function () {
    const lv = currentLevel; if (!lv) return;
    if (!S.solutionSeen[lv.id] && !S.done[lv.id]) {
      if (!confirm('Lösung wirklich anzeigen?\n\nVersuch es ruhig noch mal mit einem Tipp – mit Lösung gibt es nur noch 1 Stern.')) return;
    }
    S.solutionSeen[lv.id] = true; save(); renderHints();
    const sc = $('.lesson-scroll'); sc.scrollTo({ top: sc.scrollHeight, behavior: 'smooth' });
  };
  $('#resetBtn').onclick = function () {
    if (!currentLevel) return;
    if (!confirm('Code auf den Anfang zurücksetzen?')) return;
    delete S.drafts[currentLevel.id]; save();
    levelCM.setValue(currentLevel.starter); levelCM.focus();
  };
  $('#prevLevel').onclick = function () { if (currentLevel && BY_ID[currentLevel.id - 1]) openLevel(currentLevel.id - 1); };
  $('#nextLevel').onclick = function () { if (currentLevel && BY_ID[currentLevel.id + 1] && isUnlocked(currentLevel.id + 1)) openLevel(currentLevel.id + 1); };
  $('#copyExample').onclick = function () { if (currentLevel) copyText(currentLevel.example); };
  $('#checkBtn').onclick = function () { checkLevel(); };

  const PRAISE = ['Stark!', 'Mega!', 'Läuft bei dir!', 'Sauber!', 'Nice!', 'Hammer!', 'Krass gut!', 'Genial!', 'Wie ein Profi!'];
  const ALMOST = ['Fast!', 'Gleich hast du’s!', 'Knapp daneben!', 'Noch ein bisschen!', 'Nicht aufgeben!'];

  let checking = false;
  async function checkLevel() {
    if (!currentLevel || checking) return;
    checking = true;
    const lv = currentLevel;
    const res = await QuestChecker.run(lv, levelCM.getValue());
    checking = false;
    if (lv !== currentLevel) return;
    renderChecks(res.results, true);
    lastResults = res;
    if (res.passed) completeLevel(lv);
    else {
      const ok = res.results.filter(function (r) { return r.ok; }).length;
      const btn = $('#checkBtn'); btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
      toast(ALMOST[Math.floor(Math.random() * ALMOST.length)] + ' ' + ok + ' von ' + res.results.length + ' Punkten erfüllt.' + (isPhone() ? ' Details unter „Aufgabe“.' : ''), 'bad', isPhone() ? 3500 : 0);
      if (isPhone() && $('#view-level').dataset.mtab !== 'task') $('#mtabDot').hidden = false;
      const firstBad = $('#lvChecks li.bad'); if (firstBad) firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const th = $('#levelPreview')._tagHints || []; if (th.length) setTimeout(function () { toastHtml(th[0], 'bad', 9000); }, 350);
    }
  }

  function completeLevel(lv) {
    const stars = S.solutionSeen[lv.id] ? 1 : ((S.hintsUsed[lv.id] || 0) > 0 ? 2 : 3);
    const prevStars = S.done[lv.id] || 0;
    const firstTime = !prevStars;
    S.done[lv.id] = Math.max(prevStars, stars);
    const xp = Math.round(lv.xp * [0, 0.5, 0.8, 1][S.done[lv.id]]);
    const gained = Math.max(0, xp - (S.xpEarned[lv.id] || 0));
    S.xpEarned[lv.id] = Math.max(S.xpEarned[lv.id] || 0, xp);
    const newBadges = checkBadges();
    const rankBefore = Math.min(10, Math.floor((doneCount(S) - (firstTime ? 1 : 0)) / 10));
    const rankAfter = Math.min(10, Math.floor(doneCount(S) / 10));
    saveNow(); renderHeader();
    $('#lvXp').innerHTML = '+' + lv.xp + ' XP<span class="chip-stars">' + starsHtml(S.done[lv.id]) + '</span>';
    $('#nextLevel').disabled = !BY_ID[lv.id + 1];

    // Modal
    const isBoss = lv.type === 'projekt';
    $('#modalEmoji').innerHTML = ic(lv.id === 100 ? 'trophy' : isBoss ? 'crown' : 'party');
    $('#modalTitle').textContent = lv.id === 100 ? 'DU HAST ES GESCHAFFT!' : isBoss ? 'Boss besiegt!' : PRAISE[Math.floor(Math.random() * PRAISE.length)];
    $('#modalStars').innerHTML = [1, 2, 3].map(function (n) { return '<span class="' + (n <= stars ? 'on' : '') + '">' + (ic('star-filled') || '★') + '</span>'; }).join('');
    let text = 'Level ' + lv.id + ' „' + lv.title + '“ geschafft.';
    if (stars === 3) text += ' Ganz ohne Hilfe – perfekt!';
    else if (stars === 2) text += ' Tipp: Ohne Tipps gibt’s 3 Sterne.';
    else text += ' Probier’s später nochmal ohne Lösung für mehr Sterne!';
    if (lv.id === 100) text = 'Alle 100 Level! Du bist offiziell HTML-Held. Zeig deinen Freunden, was du gebaut hast!';
    $('#modalText').textContent = text;
    $('#modalXp').textContent = gained > 0 ? '+' + gained + ' XP' : 'Schon geschafft – keine neuen XP';
    const nb = $('#modalBadges'); nb.innerHTML = '';
    if (rankAfter > rankBefore) nb.innerHTML += '<div class="nb">' + ic('rank-up') + 'Neuer Rang: ' + RANKS[rankAfter] + '</div>';
    newBadges.forEach(function (b) { nb.innerHTML += '<div class="nb">' + ic(b.icon) + 'Abzeichen freigeschaltet: ' + b.name + '</div>'; });
    if (lv.world && worldDone(S, lv.world) && firstTime && isBoss) nb.innerHTML += '<div class="nb">' + ic('flag') + 'Welt ' + lv.world + ' abgeschlossen!</div>';
    const hasNext = !!BY_ID[lv.id + 1];
    $('#modalNext').style.display = hasNext ? '' : 'none';
    $('#modal').classList.add('open');
    setTimeout(function () { (hasNext ? $('#modalNext') : $('#modalStay')).focus(); }, 50);
    confetti(isBoss ? 260 : 140);
  }
  function closeModal() { $('#modal').classList.remove('open'); }
  $('#modalStay').onclick = function () { closeModal(); levelCM.focus(); };
  $('#modalNext').onclick = function () { closeModal(); if (currentLevel && BY_ID[currentLevel.id + 1]) { openLevel(currentLevel.id + 1); levelCM.focus(); } };
  $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') closeModal(); });

  function checkBadges() {
    const got = [];
    BADGES.forEach(function (b) { if (S.badges.indexOf(b.id) < 0 && b.test(S)) { S.badges.push(b.id); got.push(b); } });
    return got;
  }
  function awardSilently() { const g = checkBadges(); if (g.length) { save(); g.forEach(function (b) { toast('Abzeichen: ' + b.name, 'ok'); }); } }

  // ---------- Konfetti ----------
  function confetti(n) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = $('#confetti'), ctx = c.getContext('2d');
    const W = c.width = c.offsetWidth, H = c.height = c.offsetHeight;
    const colors = ['#2440c4', '#ffe14d', '#c3302a', '#1d7549', '#1b1d26'];
    const parts = [];
    for (let i = 0; i < n; i++) parts.push({ x: W / 2 + (Math.random() - .5) * 200, y: H * .45, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 5,
      s: Math.random() * 7 + 4, r: Math.random() * 6, vr: (Math.random() - .5) * .3, c: colors[i % colors.length], shape: Math.random() < .5 });
    let frame = 0;
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      parts.forEach(function (p) {
        p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.shape) ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); else { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.5, 0, 7); ctx.fill(); }
        ctx.restore();
      });
      if (++frame < 160) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    })();
  }

  // ---------- Splitter ----------
  function makeSplitter(split) {
    split.addEventListener('mousedown', function (e) {
      e.preventDefault();
      const ws = split.parentElement, left = split.previousElementSibling, right = split.nextElementSibling;
      const rect = ws.getBoundingClientRect();
      document.body.classList.add('dragging'); split.classList.add('drag');
      function move(ev) {
        const x = Math.max(220, Math.min(rect.width - 220, ev.clientX - rect.left));
        const pct = x / rect.width * 100;
        left.style.flex = '0 0 calc(' + pct + '% - 6px)'; right.style.flex = '1 1 0';
      }
      function up() { document.body.classList.remove('dragging'); split.classList.remove('drag'); window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); levelCM.refresh(); if (playCM) playCM.refresh(); }
      window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
    });
  }
  makeSplitter($('#levelSplitter')); makeSplitter($('#playSplitter'));

  // ---------- Projekte: echte Website-Ordner ----------
  const TEMPLATES = [
    { name: 'Leer', files: { 'index.html': '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Meine Seite</title>\n  </head>\n  <body>\n    <h1>Hallo Welt!</h1>\n    \n  </body>\n</html>\n' } },
    { name: 'Steckbrief', files: { 'index.html': '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Mein Steckbrief</title>\n    <style>\n      body { font-family: Arial, sans-serif; background: #f3f0ff; padding: 20px; }\n      h1 { color: #6a46ff; }\n      img { border-radius: 50%; }\n    </style>\n  </head>\n  <body>\n    <h1>Steckbrief</h1>\n    <img src="bilder/katze.svg" alt="Mein Profilbild" width="120">\n    <ul>\n      <li><strong>Name:</strong> Alex</li>\n      <li><strong>Klasse:</strong> 10b</li>\n      <li><strong>Hobbys:</strong> Fußball, Musik, Zocken</li>\n    </ul>\n  </body>\n</html>\n' } },
    { name: 'Visitenkarte', files: { 'index.html': '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Visitenkarte</title>\n    <style>\n      body { background: #1c1f3a; display: flex; justify-content: center; padding-top: 60px; font-family: Segoe UI, Arial, sans-serif; }\n      .karte { background: white; width: 320px; padding: 24px; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,.4); text-align: center; }\n      .karte h2 { margin: 10px 0 4px; color: #6a46ff; }\n      .karte p { color: #666; margin: 4px 0; }\n      a { color: #0ea5c6; }\n    </style>\n  </head>\n  <body>\n    <div class="karte">\n      <img src="bilder/rakete.svg" alt="Rakete" width="80">\n      <h2>Alex Beispiel</h2>\n      <p>Web-Entwickler:in in Ausbildung</p>\n      <p><a href="mailto:alex@example.de">alex@example.de</a></p>\n    </div>\n  </body>\n</html>\n' } },
    { name: 'Website mit 2 Seiten + CSS', files: {
      'index.html': '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Meine Website</title>\n    <link rel="stylesheet" href="style.css">\n  </head>\n  <body>\n    <header>\n      <h1>Meine Website</h1>\n      <nav><a href="index.html">Start</a> <a href="ueber-mich.html">Über mich</a></nav>\n    </header>\n    <main>\n      <h2>Willkommen!</h2>\n      <p>Das ist die Startseite. Klick oben auf „Über mich“.</p>\n      <img src="bilder/rakete-fliegt.gif" alt="Eine fliegende Rakete" width="120">\n    </main>\n  </body>\n</html>\n',
      'ueber-mich.html': '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Über mich</title>\n    <link rel="stylesheet" href="style.css">\n  </head>\n  <body>\n    <header>\n      <h1>Über mich</h1>\n      <nav><a href="index.html">Start</a> <a href="ueber-mich.html">Über mich</a></nav>\n    </header>\n    <main>\n      <p>Hier schreibst du etwas über dich.</p>\n      <img src="bilder/hund.svg" alt="Ein Hund" width="120">\n    </main>\n  </body>\n</html>\n',
      'style.css': '/* Das Aussehen für ALLE Seiten */\nbody {\n  margin: 0;\n  font-family: Arial, sans-serif;\n  background: #f4f6fb;\n}\nheader {\n  background: #2440c4;\n  color: white;\n  padding: 16px 24px;\n}\nnav a {\n  color: white;\n  margin-right: 14px;\n}\nmain {\n  padding: 24px;\n}\n'
    } }
  ];
  const TEXT_EXT = /\.(html?|css|js|txt|json|md)$/i;
  const HTML_EXT = /\.html?$/i;
  let playCM = null;
  let P = null;                  // offenes Projekt
  let hubOpen = false;

  function relTime(ms) {
    if (!ms) return '';
    const d = (Date.now() - ms) / 1000;
    if (d < 60) return 'gerade eben';
    if (d < 3600) return 'vor ' + Math.floor(d / 60) + ' Min.';
    if (d < 86400) return 'vor ' + Math.floor(d / 3600) + ' Std.';
    if (d < 172800) return 'gestern';
    return new Date(ms).toLocaleDateString('de-DE');
  }
  function dirOf(p) { const i = String(p).lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i + 1); }
  function joinPath(baseDir, v) {
    let s = String(v).trim().split(/[?#]/)[0].replace(/\\/g, '/');
    try { s = decodeURIComponent(s); } catch (e) { /* */ }
    const out = [];
    (baseDir + s).split('/').forEach(function (x) { if (!x || x === '.') return; if (x === '..') { out.pop(); return; } out.push(x); });
    return out.join('/');
  }
  function projectLabel(name) {
    const k = QuestFS.kind;
    if (k === 'desktop') { const r = QuestFS.label(), sep = r.indexOf('\\') >= 0 ? '\\' : '/'; return r + sep + 'Projekte' + sep + name; }
    if (k === 'folder') return 'HTML-Quest/Projekte/' + name;
    return 'im Browser gespeichert';
  }
  function findProjectFile(path) {
    if (!P || !path) return null;
    if (P.files.some(function (f) { return f.path === path; })) return path;
    const lc = path.toLowerCase(), n = window.QuestImages ? QuestImages.normName(path.split('/').pop()) : '';
    const f = P.files.find(function (x) { return x.path.toLowerCase() === lc; }) ||
      P.files.find(function (x) { return dirOf(x.path) === dirOf(path) && QuestImages.normName(x.path.split('/').pop()) === n; });
    return f ? f.path : null;
  }
  function htmlFiles() { return P ? P.files.filter(function (f) { return HTML_EXT.test(f.path); }).map(function (f) { return f.path; }) : []; }
  function firstHtml() { const h = htmlFiles(); return h.indexOf('index.html') >= 0 ? 'index.html' : h.sort()[0]; }

  // ----- Speichern-Anzeige -----
  function setSaveState(st, msg) {
    const el = $('#saveState'); if (!el) return;
    el.className = 'save-state ' + st;
    el.innerHTML = st === 'saved' ? ic('check') + 'Gespeichert' : st === 'saving' ? 'Speichert …' : st === 'dirty' ? 'Ungespeichert …' : ic('alert') + 'Nicht gespeichert! ' + escapeHtml(msg || '');
  }

  // ----- Dateien laden -----
  async function loadAsset(path) {
    const f = P.files.find(function (x) { return x.path === path; });
    if (!f || f.size > 25 * 1024 * 1024) return;
    try {
      if (TEXT_EXT.test(path)) { if (!HTML_EXT.test(path) || P.texts[path] == null) P.texts[path] = await QuestFS.readText(P.name, path); }
      else { const b = await QuestFS.readBlob(P.name, path); if (P.urls[path]) URL.revokeObjectURL(P.urls[path]); P.urls[path] = URL.createObjectURL(b); }
      P.loaded[path] = f.mtime;
    } catch (e) { /* Datei gerade nicht lesbar */ }
  }
  async function loadAssets() {
    for (const f of P.files) { if (!HTML_EXT.test(f.path)) await loadAsset(f.path); }
  }

  // ----- Vorschau -----
  function textBlob(path, type) {
    const text = P.texts[path] || '';
    const c = P.blobCache[path];
    if (c && c.text === text) return c.url;
    if (c) URL.revokeObjectURL(c.url);
    const body = type === 'text/css' ? resolveProject(text, path) : text;
    const url = URL.createObjectURL(new Blob([body], { type: type + ';charset=utf-8' }));
    P.blobCache[path] = { text: text, url: url };
    return url;
  }
  function projUrl(v, from) {
    if (!QuestImages.isLocal(v)) return null;
    const f = findProjectFile(joinPath(dirOf(from), v));
    if (f) {
      if (HTML_EXT.test(f)) return null;
      if (/\.css$/i.test(f)) return textBlob(f, 'text/css');
      if (/\.js$/i.test(f)) return textBlob(f, 'text/javascript');
      return P.urls[f] || null;
    }
    const b = QuestImages.builtinOf(v); if (b) return new URL(b, document.baseURI).href;
    const g = QuestImages.find(v); return g ? QuestImages.url(g) : null;
  }
  function resolveProject(code, from) { return QuestImages.mapPaths(code, function (v) { return projUrl(v, from); }); }
  const updatePlayPreview = debounce(function () {
    if (!P || !P.page) return;
    const code = P.file === P.page ? playCM.getValue() : (P.texts[P.page] || '');
    $('#playUrl').textContent = P.page;
    writePreview($('#playPreview'), code, {
      resolve: function (c) { return resolveProject(c, P.page); },
      onLink: function (href) {
        const f = findProjectFile(joinPath(dirOf(P.page), href));
        if (f && HTML_EXT.test(f)) { openFile(f); toast('Seite „' + f + '“ geöffnet'); return true; }
        if (f) { toast('„' + f + '“ liegt im Projektordner'); return true; }
        if (/\.html?$/i.test(href.split(/[?#]/)[0])) { toast('Die Seite „' + href + '“ gibt es noch nicht. Leg sie mit „Neue Datei“ an!', 'bad', 4000); return true; }
        return false;
      }
    });
  }, 250);

  // ----- Fehlende Bilder automatisch in den Projektordner kopieren -----
  // So ist der Ordner immer eine komplette, echte Website (auch ohne HTML-Quest).
  const ensureAssetsSoon = debounce(function () { ensureAssets(); }, 1500);
  async function ensureAssets() {
    if (!P) return;
    const name = P.name, todo = {};
    Object.keys(P.texts).forEach(function (path) {
      if (!/\.(html?|css)$/i.test(path)) return;
      QuestImages.mapPaths(P.texts[path], function (v) {
        if (!QuestImages.isLocal(v)) return null;
        const target = joinPath(dirOf(path), v);
        if (!target || findProjectFile(target)) return null;
        const b = QuestImages.builtinOf(v), g = b ? null : QuestImages.find(v);
        if (b || g) todo[target] = b ? { builtin: b } : { mine: g };
        return null;
      });
    });
    const copied = [];
    for (const target of Object.keys(todo)) {
      let blob = null;
      if (todo[target].builtin) { const d = window.BILDER_DATA && BILDER_DATA[todo[target].builtin]; if (d) blob = await (await fetch(d)).blob(); }
      else blob = await QuestImages.getBlob(todo[target].mine);
      if (!blob || !P || P.name !== name) continue;
      try {
        const mt = await QuestFS.writeBlob(name, target, blob);
        P.files.push({ path: target, size: blob.size, mtime: mt || Date.now() });
        P.urls[target] = URL.createObjectURL(blob); P.loaded[target] = mt;
        copied.push(target);
      } catch (e) { /* später nochmal */ }
    }
    if (copied.length) { renderFileSelect(); renderImgDrawerIfOpen(); toast(copied.length === 1 ? '„' + copied[0] + '“ wurde in deinen Projektordner kopiert' : copied.length + ' Bilder wurden in deinen Projektordner kopiert', 'ok', 3500); }
  }

  // ----- Öffnen, Speichern -----
  async function flushProject() {
    if (!P || !P.dirty) return true;
    clearTimeout(P.timer);
    const name = P.name, file = P.file, text = P.texts[file];
    P.dirty = false; setSaveState('saving');
    try {
      const mt = await QuestFS.writeText(name, file, text);
      if (P && P.name === name) {
        P.loaded[file] = mt || Date.now();
        const f = P.files.find(function (x) { return x.path === file; });
        if (f) { f.mtime = P.loaded[file]; f.size = text.length; } else P.files.push({ path: file, size: text.length, mtime: P.loaded[file] });
        setSaveState(P.dirty ? 'dirty' : 'saved');
        ensureAssetsSoon();
      }
      return true;
    } catch (e) {
      if (P && P.name === name) { P.dirty = true; setSaveState('error', e.message); }
      return false;
    }
  }
  function onProjectEdit() {
    if (!P || P.loading) return;
    P.texts[P.file] = playCM.getValue();
    P.dirty = true; setSaveState('dirty');
    clearTimeout(P.timer); P.timer = setTimeout(flushProject, 600);
    updatePlayPreview();
  }
  function initPlayground() {
    if (playCM) return;
    const saveKey = function () { flushProject().then(function (ok) { if (ok) toast('Gespeichert – das passiert übrigens auch automatisch', 'ok'); }); };
    playCM = makeEditor($('#playEditor'), onProjectEdit, { 'Ctrl-S': saveKey, 'Cmd-S': saveKey });
    hookEditorImages(playCM);
  }
  function modeFor(path) { return /\.css$/i.test(path) ? 'css' : /\.js$/i.test(path) ? 'javascript' : 'htmlmixed'; }
  async function openFile(path) {
    if (!P) return;
    await flushProject();
    P.loading = true;
    try {
      const text = await QuestFS.readText(P.name, path);
      P.texts[path] = text;
      const f = P.files.find(function (x) { return x.path === path; }); P.loaded[path] = f ? f.mtime : Date.now();
    } catch (e) { P.loading = false; toast('„' + path + '“ konnte nicht geöffnet werden', 'bad'); return; }
    P.file = path;
    if (HTML_EXT.test(path)) P.page = path;
    else if (!P.page) { P.page = firstHtml(); if (P.page && P.texts[P.page] == null) { try { P.texts[P.page] = await QuestFS.readText(P.name, P.page); } catch (e) { /* */ } } }
    playCM.setOption('mode', modeFor(path));
    playCM.setValue(P.texts[path]); playCM.clearHistory();
    if (HTML_EXT.test(path)) smartCursor(playCM);
    P.loading = false;
    S.projectFile = S.projectFile || {}; S.projectFile[P.name] = path; save();
    renderFileSelect(); setSaveState('saved'); updatePlayPreview();
    setTimeout(function () { playCM.refresh(); }, 20);
  }
  async function openProject(name, file) {
    await flushProject();
    let files;
    try { files = await QuestFS.files(name); }
    catch (e) { toast('Projekt „' + name + '“ konnte nicht geöffnet werden: ' + e.message, 'bad', 5000); return; }
    if (P) { Object.values(P.urls).forEach(URL.revokeObjectURL); Object.values(P.blobCache).forEach(function (c) { URL.revokeObjectURL(c.url); }); }
    P = { name: name, files: files, file: null, page: null, urls: {}, texts: {}, loaded: {}, blobCache: {}, dirty: false, timer: null, loading: false };
    if (!files.some(function (f) { return HTML_EXT.test(f.path); })) {
      await QuestFS.writeText(name, 'index.html', TEMPLATES[0].files['index.html']);
      P.files = await QuestFS.files(name);
    }
    await loadAssets();
    S.lastProject = name; save();
    closeHub();
    showView('play');
    renderProjectHead();
    const want = file || (S.projectFile && S.projectFile[name]);
    await openFile(want && P.files.some(function (f) { return f.path === want; }) ? want : firstHtml());
    // alle HTML/CSS-Texte kennen, damit fehlende Bilder kopiert werden können
    for (const h of htmlFiles()) { if (P.texts[h] == null) { try { P.texts[h] = await QuestFS.readText(name, h); } catch (e) { /* */ } } }
    ensureAssets();
    if (!isPhone()) playCM.focus();
  }
  async function closeProject() {
    await flushProject();
    P = null; S.lastProject = null; save();
    renderPlayView();
  }
  function renderProjectHead() {
    if (!P) return;
    $('#projName').textContent = P.name;
    $('#projPath').textContent = projectLabel(P.name);
    $('#projPath').title = projectLabel(P.name);
    $('#projFolder').hidden = !QuestFS.has('openFolder');
  }
  function renderFileSelect() {
    if (!P) return;
    const sel = $('#fileSelect');
    const list = P.files.filter(function (f) { return TEXT_EXT.test(f.path); }).map(function (f) { return f.path; })
      .sort(function (a, b) { return (a === 'index.html' ? -1 : b === 'index.html' ? 1 : 0) || (HTML_EXT.test(b) - HTML_EXT.test(a)) || a.localeCompare(b); });
    sel.innerHTML = list.map(function (p) { return '<option value="' + escapeHtml(p) + '"' + (p === P.file ? ' selected' : '') + '>' + escapeHtml(p) + '</option>'; }).join('');
  }
  $('#fileSelect').onchange = function (e) { openFile(e.target.value); };
  function renderPlayView() {
    const has = !!P;
    $('#view-play').classList.toggle('has-project', has);
    if (!has) renderHub($('#projHubHost'), false);
    else { renderProjectHead(); setTimeout(function () { playCM.refresh(); }, 20); }
  }

  // Änderungen von außen (z. B. Bild in den Ordner kopiert, Datei im Editor geändert)
  let refreshing = false;
  async function refreshProject() {
    if (!P || refreshing || hubOpen) return;
    refreshing = true;
    try {
      const name = P.name, files = await QuestFS.files(name);
      if (!P || P.name !== name) return;
      const old = {}; P.files.forEach(function (f) { old[f.path] = f.mtime; });
      let changed = false;
      P.files = files;
      for (const f of files) {
        if (old[f.path] == null || (P.loaded[f.path] && f.mtime > P.loaded[f.path] + 500)) {
          changed = true;
          if (f.path === P.file) {
            if (!P.dirty) {
              const cur = playCM.getCursor(); const text = await QuestFS.readText(name, f.path);
              if (text !== playCM.getValue()) { P.loading = true; P.texts[f.path] = text; playCM.setValue(text); playCM.setCursor(cur); P.loading = false; toast('„' + f.path + '“ wurde außerhalb geändert – neu geladen'); }
              P.loaded[f.path] = f.mtime;
            }
          } else if (HTML_EXT.test(f.path)) { P.texts[f.path] = await QuestFS.readText(name, f.path); P.loaded[f.path] = f.mtime; }
          else await loadAsset(f.path);
        }
      }
      Object.keys(P.urls).forEach(function (p) { if (!files.some(function (f) { return f.path === p; })) { URL.revokeObjectURL(P.urls[p]); delete P.urls[p]; changed = true; } });
      if (Object.keys(old).length !== files.length) changed = true;
      if (changed) { renderFileSelect(); renderImgDrawerIfOpen(); updatePlayPreview(); }
    } catch (e) { /* Ordner gerade nicht erreichbar */ }
    finally { refreshing = false; }
  }
  window.addEventListener('focus', function () { refreshProject(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshProject(); });
  setInterval(function () { if (currentView === 'play' && !document.hidden) refreshProject(); }, 5000);

  // ----- Projekt umbenennen -----
  $('#projName').onclick = function () {
    if (!P) return;
    const h = $('#projName'), inp = document.createElement('input');
    inp.className = 'proj-name-input'; inp.value = P.name; inp.maxLength = 60;
    h.replaceWith(inp); inp.focus(); inp.select();
    let done = false;
    const finish = async function (ok) {
      if (done) return; done = true;
      inp.replaceWith(h);
      const nn = QuestFS.cleanProjectName(inp.value);
      if (!ok || !P || nn === P.name) return;
      await flushProject();
      try {
        const old = P.name, n = await QuestFS.rename(old, nn);
        P.name = n; S.lastProject = n; if (S.projectFile && S.projectFile[old]) { S.projectFile[n] = S.projectFile[old]; delete S.projectFile[old]; } save();
        renderProjectHead(); toast('Projekt heißt jetzt „' + n + '“', 'ok');
      } catch (e) { toast('Umbenennen ging nicht: ' + e.message, 'bad', 4000); }
    };
    inp.onkeydown = function (e) { if (e.key === 'Enter') finish(true); if (e.key === 'Escape') finish(false); };
    inp.onblur = function () { finish(true); };
  };
  $('#projBack').onclick = function () { closeProject(); };
  $('#projFolder').onclick = function () { if (P) QuestFS.openFolder(P.name).catch(function (e) { toast(e.message, 'bad'); }); };
  $('#playRef').onclick = function () { openDrawer(); };

  // ----- Neue Datei -----
  function openFileModal() {
    const m = $('#fileModal');
    if (!$('#newPageName')) {
      const lab = document.createElement('label'); lab.className = 'fname-field';
      lab.innerHTML = '<span>Name der neuen Seite</span><span class="fname-row"><input id="newPageName" value="ueber-mich" spellcheck="false" autocomplete="off"><b>.html</b></span>';
      m.querySelector('.save-opts').before(lab);
    }
    $('#newCss').hidden = !!findProjectFile('style.css');
    m.classList.add('open');
    setTimeout(function () { $('#newPageName').focus({ preventScroll: true }); $('#newPageName').select(); }, 50);
  }
  function closeFileModal() { $('#fileModal').classList.remove('open'); }
  $('#newFileBtn').onclick = function () { if (P) openFileModal(); };
  $('#fileCancel').onclick = closeFileModal;
  $('#fileModal').addEventListener('click', function (e) { if (e.target.id === 'fileModal') closeFileModal(); });
  async function createFile(path, text) {
    if (findProjectFile(path)) { toast('„' + path + '“ gibt es schon – ich öffne sie', 'bad'); closeFileModal(); return openFile(findProjectFile(path)); }
    try {
      const mt = await QuestFS.writeText(P.name, path, text);
      P.files.push({ path: path, size: text.length, mtime: mt || Date.now() });
      closeFileModal(); await openFile(path);
      toast('„' + path + '“ angelegt', 'ok');
    } catch (e) { toast('Ging nicht: ' + e.message, 'bad'); }
  }
  $('#newPage').onclick = function () {
    const base = (QuestImages.normName($('#newPageName').value || 'seite').replace(/\.html?$/i, '') || 'seite');
    const title = base.replace(/[-_]+/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); });
    const css = findProjectFile('style.css') ? '    <link rel="stylesheet" href="style.css">\n' : '';
    createFile(base + '.html', '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>' + title + '</title>\n' + css + '  </head>\n  <body>\n    <h1>' + title + '</h1>\n    <p><a href="index.html">Zurück zur Startseite</a></p>\n    \n  </body>\n</html>\n');
  };
  $('#newCss').onclick = function () {
    createFile('style.css', '/* Das Aussehen deiner Website. Einbinden im <head> jeder Seite mit:\n   <link rel="stylesheet" href="style.css">            */\n\nbody {\n  font-family: Arial, sans-serif;\n}\n');
    setTimeout(function () { toast('Tipp: Schreib in den <head> deiner Seiten: <link rel="stylesheet" href="style.css">', '', 6000); }, 600);
  };

  // ----- Exportieren (ZIP / eine HTML-Datei) -----
  $('#playSave').onclick = async function () { if (!P) return; await flushProject(); openSaveDialog(playCM.getValue(), P.name, true); };
  async function dataUrlFor(v, from, depth) {
    if (!QuestImages.isLocal(v)) return null;
    const f = findProjectFile(joinPath(dirOf(from), v));
    let blob = null;
    if (f && HTML_EXT.test(f)) return null;
    if (f && /\.css$/i.test(f)) {
      const css = await inlineRefs(P.texts[f] != null ? P.texts[f] : await QuestFS.readText(P.name, f), f, depth + 1);
      return 'data:text/css;charset=utf-8,' + encodeURIComponent(css);
    }
    if (f) blob = await QuestFS.readBlob(P.name, f);
    else if (QuestImages.builtinOf(v)) { const d = window.BILDER_DATA && BILDER_DATA[QuestImages.builtinOf(v)]; return d || null; }
    else if (QuestImages.find(v)) blob = await QuestImages.getBlob(QuestImages.find(v));
    if (!blob) return null;
    return new Promise(function (res) { const r = new FileReader(); r.onload = function () { res(r.result); }; r.readAsDataURL(blob); });
  }
  async function inlineRefs(code, from, depth) {
    if (depth > 3) return code;
    const vals = []; QuestImages.mapPaths(code, function (v) { vals.push(v); return null; });
    const map = {};
    for (const v of vals) { if (map[v] === undefined) map[v] = await dataUrlFor(v, from, depth); }
    return QuestImages.mapPaths(code, function (v) { return map[v] || null; });
  }
  async function exportProjectHtml() {
    const page = P.page || firstHtml();
    const html = await inlineRefs(P.texts[page] != null ? P.texts[page] : await QuestFS.readText(P.name, page), page, 0);
    downloadFile(QuestImages.normName(P.name).replace(/\.+$/, '') + (page === 'index.html' ? '' : '-' + page.replace(/\.html?$/i, '').replace(/\//g, '-')) + '.html', html, 'text/html;charset=utf-8');
    return { missing: [] };
  }
  async function exportProjectZip() {
    const root = (QuestImages.normName(P.name) || 'website') + '/';
    const files = [];
    for (const f of P.files) { const b = await QuestFS.readBlob(P.name, f.path); files.push({ path: root + f.path, bytes: new Uint8Array(await b.arrayBuffer()) }); }
    downloadFile(root.slice(0, -1) + '.zip', QuestExport._makeZip(files), 'application/zip');
    return { count: files.length, missing: [] };
  }

  // ----- Importieren (Ordner oder ZIP) -----
  async function importEntries(name, entries) {
    // gemeinsamen obersten Ordner entfernen (z. B. "meine-website/index.html")
    const paths = entries.map(function (e) { return e.path.replace(/\\/g, '/'); });
    const first = paths[0] ? paths[0].split('/')[0] : '';
    const strip = first && paths.every(function (p) { return p.indexOf(first + '/') === 0; }) ? first.length + 1 : 0;
    const n = await QuestFS.create(name || (strip ? first : 'Importiert'));
    for (let i = 0; i < entries.length; i++) {
      const rel = paths[i].slice(strip);
      if (!rel || /(^|\/)(\.|__MACOSX)/.test(rel)) continue;
      await QuestFS.writeBlob(n, rel, entries[i].blob);
    }
    return n;
  }
  async function importZipFile(f) {
    const entries = await QuestExport._readZip(await f.arrayBuffer());
    if (!entries.some(function (e) { return HTML_EXT.test(e.path); })) throw new Error('Im ZIP ist keine .html-Datei.');
    const n = await importEntries(null, entries.map(function (e) { return { path: e.path, blob: new Blob([e.bytes], { type: QuestFS.mimeOf(e.path) }) }; }));
    return n;
  }
  $('#playFile').onchange = async function (e) {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try {
      let n;
      if (/\.zip$/i.test(f.name)) n = await importZipFile(f);
      else { n = await QuestFS.create(f.name.replace(/\.[^.]+$/, '')); await QuestFS.writeText(n, 'index.html', await f.text()); }
      toast('Projekt „' + n + '“ importiert', 'ok'); openProject(n);
    } catch (err) { toast(err.message || 'Import ging nicht', 'bad', 4000); }
  };
  $('#playDir').onchange = async function (e) {
    const list = Array.prototype.slice.call(e.target.files || []); e.target.value = ''; if (!list.length) return;
    try {
      const n = await importEntries(null, list.map(function (f) { return { path: f.webkitRelativePath || f.name, blob: f }; }));
      toast('Projekt „' + n + '“ importiert', 'ok'); openProject(n);
    } catch (err) { toast(err.message || 'Import ging nicht', 'bad', 4000); }
  };

  // ----- Startbildschirm / Projektübersicht -----
  function openHub() {
    hubOpen = true;
    $('#hubOverlay').hidden = false;
    renderHub($('#hubStart'), true);
  }
  function closeHub() { if (!hubOpen) return; hubOpen = false; $('#hubOverlay').hidden = true; }
  async function renderHub(host, startup) {
    await fsReady;
    const st = fsStatus || {};
    const name = S.name ? S.name.split(' ')[0] : '';
    const next = nextOpenLevel(), lv = BY_ID[next], d = doneCount(S);
    let h = '<div class="hub-top">' + (startup ? '<img class="hub-logo" src="img/logo.svg" alt="HTML-Quest"><button class="icon-btn hub-close" id="hubClose" type="button" title="Schließen" aria-label="Schließen">' + ic('close') + '</button>' : '') +
      '<h1>' + (name ? 'Hallo ' + escapeHtml(name) + '!' : 'Willkommen!') + '</h1><p>Woran arbeitest du heute?</p></div>';
    h += '<div class="hub-actions">' +
      '<form class="hub-card hub-new" id="hubNewForm" autocomplete="off"><div class="hub-card-head">' + ic('plus') + '<b>Neues Projekt</b></div>' +
      '<label class="hub-field"><span>Name</span><input id="hubNewName" placeholder="z. B. Meine Website" maxlength="60" spellcheck="false"></label>' +
      '<div class="hub-tpls" role="radiogroup" aria-label="Vorlage">' + TEMPLATES.map(function (t, i) { return '<label class="hub-tpl"><input type="radio" name="tpl" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + escapeHtml(t.name) + '</span></label>'; }).join('') + '</div>' +
      '<button class="btn primary" type="submit">' + ic('folder') + 'Projekt erstellen</button></form>' +
      '<div class="hub-card hub-learn"><div class="hub-card-head">' + ic('map') + '<b>Weiterlernen</b></div>' +
      '<p class="hub-lv">' + (d >= TOTAL ? 'Alle 100 Level geschafft!' : 'Level ' + next + ': ' + escapeHtml(lv ? lv.title : '')) + '</p>' +
      '<div class="hub-prog"><i style="width:' + Math.round(d / TOTAL * 100) + '%"></i></div><p class="hub-sub">' + d + ' von ' + TOTAL + ' Leveln · dein Level-Code wird automatisch gespeichert</p>' +
      '<button class="btn" type="button" id="hubLearn">' + ic('play') + (d ? 'Weiter mit Level ' + next : 'Mit Level 1 starten') + '</button></div></div>';

    if (st.needs === 'setup') {
      h += '<div class="hub-box"><h3>' + ic('folder') + 'Wo sollen deine Projekte gespeichert werden?</h3>' +
        '<p>Am besten in einem <b>echten Ordner</b> auf deinem Computer. Dort liegt jede Website als normaler Ordner mit <code>index.html</code> und deinen Bildern.</p>' +
        '<div class="hub-box-btns"><button class="btn primary" id="hubUseFolder" type="button">' + ic('folder') + 'Ordner auswählen (empfohlen)</button>' +
        '<button class="btn ghost" id="hubUseBrowser" type="button">Nur im Browser speichern</button></div>' +
        '<p class="hub-sub">Tipp: Wähle z. B. „Dokumente“ – HTML-Quest legt darin den Ordner <b>HTML-Quest</b> an.</p></div>';
    } else if (st.needs === 'permission') {
      h += '<div class="hub-box"><h3>' + ic('lock') + 'Zugriff auf deinen Ordner „HTML-Quest“</h3><p>Der Browser fragt aus Sicherheitsgründen bei jedem Start einmal nach.</p>' +
        '<div class="hub-box-btns"><button class="btn primary" id="hubGrant" type="button">' + ic('lock-open') + 'Zugriff erlauben</button><button class="btn ghost" id="hubUseFolder" type="button">Anderen Ordner wählen</button></div></div>';
    } else if (st.needs === 'root' || !st.ready) {
      h += '<div class="hub-box bad"><h3>' + ic('alert') + 'Speicherort nicht erreichbar</h3><p><b>' + escapeHtml(QuestFS.label() || '') + '</b><br>' + escapeHtml(st.error || '') + '<br>Ist der USB-Stick oder das Netzlaufwerk verbunden?</p>' +
        '<div class="hub-box-btns"><button class="btn primary" id="hubRetry" type="button">' + ic('refresh') + 'Nochmal versuchen</button><button class="btn ghost" id="hubChoose" type="button">Anderen Ordner wählen</button></div></div>';
    } else {
      let list = [];
      try { list = await QuestFS.list(); } catch (e) { /* */ }
      h += '<div class="hub-list-head"><h3>Deine Projekte <span>' + list.length + '</span></h3><div class="hub-list-btns">' +
        '<button class="btn ghost small" id="hubImport" type="button">' + ic('upload') + 'Importieren</button>' +
        (QuestFS.has('openFolder') ? '<button class="btn ghost small" id="hubOpenRoot" type="button">' + ic('folder') + 'Ordner öffnen</button>' : '') + '</div></div>';
      if (list.length) {
        h += '<div class="hub-grid">' + list.map(function (p) {
          return '<div class="hub-proj" data-name="' + escapeHtml(p.name) + '" role="button" tabindex="0"><span class="hub-proj-ic">' + ic('folder') + '</span>' +
            '<span class="hub-proj-txt"><b>' + escapeHtml(p.name) + '</b><small>' + (p.name === S.lastProject ? 'zuletzt geöffnet · ' : '') + relTime(p.mtime) + '</small></span>' +
            '<button class="icon-btn hub-del" type="button" title="Löschen" aria-label="Projekt löschen">' + ic('trash') + '</button></div>';
        }).join('') + '</div>';
      } else h += '<p class="hub-empty">Noch keine Projekte. Leg oben dein erstes an!</p>';
      h += '<div class="hub-import" id="hubImportBox" hidden><p>Was möchtest du importieren?</p><div class="hub-box-btns">' +
        '<button class="btn small" id="hubImpDir" type="button">' + ic('folder') + 'Website-Ordner</button><button class="btn small" id="hubImpZip" type="button">' + ic('file') + 'ZIP oder HTML-Datei</button></div></div>';
      h += '<p class="hub-where">' + ic(QuestFS.kind === 'browser' ? 'globe' : 'folder') + '<span>' +
        (QuestFS.kind === 'browser' ? 'Deine Projekte liegen <b>im Speicher dieses Browsers</b>. Sichere wichtige Projekte mit „Exportieren“ als ZIP.' : 'Gespeichert in <b>' + escapeHtml(QuestFS.label()) + '</b>') + '</span>' +
        (QuestFS.has('chooseRoot') && QuestFS.backend.canChooseRoot ? '<button class="mini-btn" id="hubChoose" type="button">Ändern</button>' : '') +
        (QuestFS.kind === 'browser' && QuestFS.canFolder ? '<button class="mini-btn" id="hubUseFolder" type="button">Echten Ordner benutzen</button>' : '') + '</p>' +
        (window.questApp ? '' : '<p class="hub-where">' + ic('download') + '<span>Lieber als Programm? Download für ' +
          '<a href="https://github.com/dariusbardi/html-quest/releases/latest/download/HTML-Quest.zip" target="_blank" rel="noopener">Windows</a> · ' +
          '<a href="https://github.com/dariusbardi/html-quest/releases/latest/download/HTML-Quest-Mac-arm64.zip" target="_blank" rel="noopener">Mac (Apple-Chip)</a> · ' +
          '<a href="https://github.com/dariusbardi/html-quest/releases/latest/download/HTML-Quest-Mac-x64.zip" target="_blank" rel="noopener">Mac (Intel)</a></span></p>');
    }
    host.innerHTML = h;

    const q = function (id) { return host.querySelector('#' + id); };
    if (q('hubClose')) q('hubClose').onclick = function () { closeHub(); };
    q('hubLearn').onclick = function () { closeHub(); openLevel(d >= TOTAL ? S.last || 1 : next); showView('level'); };
    q('hubNewForm').onsubmit = async function (e) {
      e.preventDefault();
      if (!fsStatus || !fsStatus.ready) { toast('Wähle zuerst unten aus, wo gespeichert werden soll.', 'bad', 4000); return; }
      const t = TEMPLATES[+(host.querySelector('input[name="tpl"]:checked') || { value: 0 }).value] || TEMPLATES[0];
      try {
        const n = await QuestFS.create(q('hubNewName').value || 'Meine Website');
        for (const path of Object.keys(t.files)) await QuestFS.writeText(n, path, t.files[path]);
        S.flags.savedFile = true; save(); awardSilently();
        toast('Projekt „' + n + '“ erstellt', 'ok');
        openProject(n, 'index.html');
      } catch (err) { toast('Projekt konnte nicht erstellt werden: ' + err.message, 'bad', 5000); }
    };
    $$('.hub-proj', host).forEach(function (card) {
      const n = card.dataset.name;
      card.onclick = function (e) { if (e.target.closest('.hub-del')) return; openProject(n); };
      card.onkeydown = function (e) { if (e.key === 'Enter') openProject(n); };
      card.querySelector('.hub-del').onclick = async function () {
        const msg = QuestFS.backend.trash ? 'Projekt „' + n + '“ in den Papierkorb verschieben?' : 'Projekt „' + n + '“ endgültig löschen? Das kann man nicht rückgängig machen!';
        if (!confirm(msg)) return;
        try { await QuestFS.remove(n); if (S.lastProject === n) { S.lastProject = null; save(); } toast('Projekt gelöscht'); renderHub(host, startup); }
        catch (err) { toast(err.message, 'bad'); }
      };
    });
    if (q('hubImport')) q('hubImport').onclick = async function () {
      if (QuestFS.has('importFolder')) {
        // Windows-App: Ordner direkt auswählen; ZIP über die Datei-Auswahl
        q('hubImportBox').hidden = !q('hubImportBox').hidden; return;
      }
      q('hubImportBox').hidden = !q('hubImportBox').hidden;
    };
    if (q('hubImpDir')) q('hubImpDir').onclick = async function () {
      if (QuestFS.has('importFolder')) {
        try { const n = await QuestFS.importFolder(); if (n) { toast('Projekt „' + n + '“ importiert', 'ok'); openProject(n); } } catch (err) { toast(err.message, 'bad'); }
      } else $('#playDir').click();
    };
    if (q('hubImpZip')) q('hubImpZip').onclick = function () { $('#playFile').click(); };
    if (q('hubOpenRoot')) q('hubOpenRoot').onclick = function () { QuestFS.openFolder().catch(function (err) { toast(err.message, 'bad'); }); };
    if (q('hubChoose')) q('hubChoose').onclick = async function () {
      try { if (await QuestFS.chooseRoot()) { fsStatus = { ready: true }; await afterStorageReady(); renderHub(host, startup); } } catch (err) { if (err && err.name !== 'AbortError') toast(err.message, 'bad'); }
    };
    if (q('hubUseFolder')) q('hubUseFolder').onclick = async function () {
      try { await QuestFS.useFolder(); fsStatus = { ready: true }; await afterStorageReady(); renderHub(host, startup); } catch (err) { if (err && err.name !== 'AbortError') toast(err.message, 'bad'); }
    };
    if (q('hubUseBrowser')) q('hubUseBrowser').onclick = async function () { await QuestFS.useBrowser(); fsStatus = { ready: true }; await afterStorageReady(); renderHub(host, startup); };
    if (q('hubGrant')) q('hubGrant').onclick = async function () {
      try { if (await QuestFS.grant()) { fsStatus = { ready: true }; await afterStorageReady(); renderHub(host, startup); } else toast('Ohne Zugriff kann HTML-Quest deine Projekte nicht öffnen.', 'bad', 4000); } catch (err) { toast(err.message, 'bad'); }
    };
    if (q('hubRetry')) q('hubRetry').onclick = async function () { fsStatus = await QuestFS.init().catch(function (e) { return { ready: false, needs: 'root', error: e.message }; }); if (fsStatus.ready) await afterStorageReady(); renderHub(host, startup); };
    fillIcons(host);
  }
  $('#hubOverlay').addEventListener('click', function (e) { if (e.target.id === 'hubOverlay') closeHub(); });

  // ----- Speicher starten, Spielstand mit dem Ordner abgleichen -----
  async function afterStorageReady() {
    // 1) Spielstand: neuere Version gewinnt (z. B. Schul-PC wurde zurückgesetzt)
    if (QuestFS.backend && QuestFS.backend.persistent) {
      let text = null; try { text = await QuestFS.loadState(); } catch (e) { /* */ }
      let p = null; try { p = text && JSON.parse(text); } catch (e) { /* */ }
      if (p && typeof p.done === 'object' && (p.savedAt || 0) > (S.savedAt || 0)) {
        S = Object.assign(defaultState(), p); S.settings = Object.assign(defaultState().settings, p.settings || {}); S.flags = p.flags || {};
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* */ }
        currentLevel = null; applyTheme(); renderHeader(); if (currentView === 'map') renderMap();
        toast('Dein Spielstand wurde aus dem HTML-Quest-Ordner geladen', 'ok', 3500);
      } else stateToFolder();
    }
    // 2) alte Spielwiese einmalig als Projekt übernehmen
    if (S.playground && !S.flags.playMigrated) {
      try { const n = await QuestFS.create('Spielwiese'); await QuestFS.writeText(n, 'index.html', S.playground); S.flags.playMigrated = true; save(); } catch (e) { /* */ }
    }
  }
  function stateToFolder() {
    if (!fsStatus || !fsStatus.ready || !QuestFS.backend || !QuestFS.backend.persistent) return;
    clearTimeout(stateToFolder.t);
    stateToFolder.t = setTimeout(function () { QuestFS.saveState(JSON.stringify(S, null, 1)).catch(function () { /* */ }); }, 700);
  }
  const fsReady = QuestFS.init().then(function (r) { fsStatus = r; }).catch(function (e) { fsStatus = { ready: false, needs: 'setup', error: e.message }; })
    .then(function () { return fsStatus.ready ? afterStorageReady() : null; });

  // ---------- Befehle ----------
  function renderReference(host, inDrawer) {
    host.innerHTML = '<div class="ref"><div class="ref-top">' + (inDrawer ? '' : '<div><h2>Befehle &amp; Spickzettel</h2><p>Alle wichtigen HTML- und CSS-Befehle mit Beispiel. Kopieren, ausprobieren, verstehen.</p></div>') +
      '<label class="search">' + ic('search') + '<input type="search" placeholder="Suchen … z. B. Bild, Liste, Farbe, a, table" aria-label="Befehle durchsuchen"></label>' +
      '<div class="cats"></div></div><div class="ref-list"></div></div>';
    const input = $('input', host), cats = $('.cats', host), list = $('.ref-list', host);
    let activeCat = null;
    const allBtn = document.createElement('button'); allBtn.className = 'cat-btn active'; allBtn.textContent = 'Alle'; cats.appendChild(allBtn);
    allBtn.onclick = function () { activeCat = null; draw(); };
    window.REFERENCE.forEach(function (c) {
      const b = document.createElement('button'); b.className = 'cat-btn'; b.innerHTML = ic(c.icon) + '<span>' + c.cat + '</span>'; b.dataset.cat = c.cat;
      b.onclick = function () { activeCat = activeCat === c.cat ? null : c.cat; draw(); };
      cats.appendChild(b);
    });
    function draw() {
      $$('.cat-btn', cats).forEach(function (b) { b.classList.toggle('active', (b.dataset.cat || null) === activeCat); });
      const q = input.value.trim().toLowerCase();
      list.innerHTML = '';
      let count = 0;
      window.REFERENCE.forEach(function (c) {
        if (activeCat && c.cat !== activeCat) return;
        const items = c.items.filter(function (it) {
          if (!q) return true;
          return (it.name + ' ' + it.tag + ' ' + it.desc.replace(/<[^>]+>/g, '') + ' ' + it.code + ' ' + c.cat).toLowerCase().indexOf(q) >= 0;
        });
        if (!items.length) return;
        count += items.length;
        const t = document.createElement('div'); t.className = 'ref-cat-title'; t.innerHTML = ic(c.icon) + '<span>' + c.cat + '</span>'; list.appendChild(t);
        const grid = document.createElement('div'); grid.className = 'ref-grid'; list.appendChild(grid);
        items.forEach(function (it) {
          const card = document.createElement('div'); card.className = 'ref-card';
          card.innerHTML = '<div class="ref-card-head"><h4>' + escapeHtml(it.name) + '</h4><span class="ref-tag">' + escapeHtml(it.tag) + '</span></div>' +
            '<div class="ref-desc">' + it.desc + '</div>' +
            '<div class="ref-code"><pre class="code-block">' + highlight(it.code) + '</pre></div>' +
            '<div class="ref-actions"><button class="mini-btn" data-a="copy">' + ic('copy') + 'Kopieren</button><button class="mini-btn" data-a="prev">' + ic('eye') + 'Vorschau</button>' +
            '<button class="mini-btn" data-a="ins">' + ic('plus') + 'In Editor einfügen</button></div>' +
            '<div class="ref-preview"><iframe sandbox="allow-same-origin" title="Vorschau"></iframe></div>';
          card.querySelector('[data-a="copy"]').onclick = function () { copyText(it.code); S.flags.copiedRef = true; save(); awardSilently(); };
          card.querySelector('[data-a="prev"]').onclick = function () {
            const p = card.querySelector('.ref-preview'); p.classList.toggle('open');
            if (p.classList.contains('open')) p.querySelector('iframe').srcdoc = '<style>body{font-family:Segoe UI,Arial,sans-serif;margin:12px}</style>' + (window.QuestImages ? QuestImages.resolve(it.code) : it.code);
          };
          card.querySelector('[data-a="ins"]').onclick = function () { insertIntoEditor(it.code); };
          grid.appendChild(card);
        });
      });
      if (!count) list.innerHTML = '<div class="ref-empty">Nichts gefunden für „' + escapeHtml(q) + '“.</div>';
    }
    input.addEventListener('input', draw);
    draw();
    return input;
  }

  function insertIntoEditor(code) {
    // In der Level-Ansicht → Level-Editor, sonst Spielwiese
    let cm;
    cm = activeEditor(); if (!cm) return;
    closeDrawer();
    cm.replaceSelection(code + '\n');
    S.flags.copiedRef = true; save(); awardSilently();
    setTimeout(function () { cm.focus(); }, 50);
    toast('Eingefügt!', 'ok');
  }

  let drawerOpen = false, drawerInput = null;
  function openDrawer() {
    if (imgDrawerOpen) closeImgDrawer();
    if (!$('#drawerBody').firstChild) drawerInput = renderReference($('#drawerBody'), true);
    drawerOpen = true;
    $('#drawer').classList.add('open'); $('#drawerBackdrop').classList.add('open');
    setTimeout(function () { if (drawerInput) drawerInput.focus(); }, 280);
  }
  function closeDrawer() { drawerOpen = false; $('#drawer').classList.remove('open'); if (!imgDrawerOpen) $('#drawerBackdrop').classList.remove('open'); }
  $('#refDrawerBtn').onclick = openDrawer;
  $('#drawerClose').onclick = closeDrawer;
  $('#drawerBackdrop').onclick = function () { closeDrawer(); closeImgDrawer(); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if ($('#updModal').classList.contains('open') && !$('#updLater').disabled) closeUpdModal(); else if ($('#fileModal').classList.contains('open')) closeFileModal(); else if ($('#saveModal').classList.contains('open')) closeSaveDialog(); else if (hubOpen) closeHub(); else if ($('#modal').classList.contains('open')) closeModal(); else if (drawerOpen) closeDrawer(); else if (imgDrawerOpen) closeImgDrawer(); }
    if (e.key === 'F1') { e.preventDefault(); openDrawer(); }
  });

  // ---------- Bilder ----------
  function activeEditor() {
    if (currentView === 'level') return levelCM;
    if (P) { if (currentView !== 'play') showView('play'); return playCM; }
    if (currentView === 'play') { toast('Öffne oder erstelle zuerst ein Projekt', 'bad', 3500); return null; }
    showView('level'); return levelCM;
  }
  function imgCode(src, alt) { return '<img src="' + src + '" alt="' + String(alt).replace(/"/g, '') + '">'; }
  function insertImage(src, alt) {
    const cm = activeEditor(); if (!cm) return;
    closeImgDrawer();
    cm.replaceSelection(imgCode(src, alt));
    setTimeout(function () { cm.focus(); }, 50);
    toast('Bild eingefügt – vergiss nicht, den alt-Text anzupassen!', 'ok');
  }
  async function addImageFiles(files, cm) {
    const list = Array.prototype.filter.call(files || [], function (f) { return f && /^image\//.test(f.type); });
    if (!list.length) { toast('Das ist leider keine Bilddatei (erlaubt: jpg, png, gif, webp, svg).', 'bad'); return; }
    if (P && (cm === playCM || (!cm && currentView === 'play'))) return addProjectImages(list, cm);
    for (const f of list) {
      try {
        const name = await QuestImages.add(f, f.name && f.name !== 'image.png' ? f.name : 'bild.' + ((f.type.split('/')[1] || 'png').replace('jpeg', 'jpg')));
        S.flags.uploadedImage = true; save(); awardSilently();
        if (cm) { cm.replaceSelection(imgCode(name, QuestImages.altFromName(name)) + '\n'); cm.focus(); toast('Bild „' + name + '“ gespeichert und eingefügt', 'ok'); }
        else toast('Bild „' + name + '“ gespeichert', 'ok');
      } catch (err) { toast(err.message || 'Bild konnte nicht gespeichert werden', 'bad'); }
    }
    if (imgDrawerOpen) renderImgDrawer();
    if (levelCM) updateLevelPreview();
    if (playCM) updatePlayPreview();
  }
  async function addProjectImages(list, cm) {
    for (const f of list) {
      if (f.size > 25 * 1024 * 1024) { toast('„' + f.name + '“ ist zu groß (max. 25 MB).', 'bad'); continue; }
      let base = QuestImages.normName(f.name && f.name !== 'image.png' ? f.name : 'bild.' + ((f.type.split('/')[1] || 'png').replace('jpeg', 'jpg').replace('svg+xml', 'svg')));
      base = base.replace(/^[-.]+/, '') || 'bild.png';
      if (!/\.[a-z0-9]{2,5}$/.test(base)) base += '.' + ((f.type.split('/')[1] || 'png').replace('jpeg', 'jpg').replace('svg+xml', 'svg'));
      let name = base, i = 2;
      while (findProjectFile(name)) { name = base.replace(/(\.[a-z0-9]+)$/, '-' + i + '$1'); i++; }
      try {
        const mt = await QuestFS.writeBlob(P.name, name, f);
        P.files.push({ path: name, size: f.size, mtime: mt || Date.now() });
        P.urls[name] = URL.createObjectURL(f); P.loaded[name] = mt;
        S.flags.uploadedImage = true; save(); awardSilently();
        if (cm) { cm.replaceSelection(imgCode(name, QuestImages.altFromName(name)) + '\n'); cm.focus(); toast('„' + name + '“ liegt jetzt in deinem Projektordner und ist eingefügt', 'ok', 3500); }
        else toast('„' + name + '“ liegt jetzt in deinem Projektordner', 'ok');
      } catch (err) { toast('Bild konnte nicht gespeichert werden: ' + err.message, 'bad', 4000); }
    }
    renderImgDrawerIfOpen(); updatePlayPreview();
  }
  function hookEditorImages(cm) {
    cm.getWrapperElement().addEventListener('paste', function (e) {
      const files = e.clipboardData && e.clipboardData.files;
      if (files && files.length && Array.prototype.some.call(files, function (f) { return /^image\//.test(f.type); })) {
        e.preventDefault(); e.stopPropagation(); addImageFiles(files, cm);
      }
    }, true);
    cm.on('drop', function (c, e) {
      const files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) {
        e.preventDefault();
        const pos = c.coordsChar({ left: e.clientX, top: e.clientY }); c.setCursor(pos);
        addImageFiles(files, c);
      }
    });
  }
  // Dateien, die irgendwo anders aufs Fenster gezogen werden, nicht als Seite öffnen
  window.addEventListener('dragover', function (e) { e.preventDefault(); });
  window.addEventListener('drop', function (e) { e.preventDefault(); });

  let imgDrawerOpen = false;
  function renderImgDrawerIfOpen() { if (imgDrawerOpen) renderImgDrawer(); }
  function bytes(n) { return n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function renderImgDrawer() {
    const host = $('#imgDrawerBody');
    const mine = window.QuestImages ? QuestImages.list() : [];
    const inProject = !!(P && currentView === 'play');
    let h = '<div class="img-scroll">';
    if (inProject) {
      const imgs = P.files.filter(function (f) { return /\.(png|jpe?g|gif|webp|svg|bmp|avif|ico)$/i.test(f.path); }).sort(function (a, b) { return a.path.localeCompare(b.path); });
      h += '<section class="img-section"><h4 class="img-section-title">' + ic('folder') + '<span>Bilder in „' + escapeHtml(P.name) + '“</span></h4>' +
        '<div class="img-drop" id="imgDrop" tabindex="0" role="button" aria-label="Bild hinzufügen">' + ic('image') +
        '<b>Bild hinzufügen</b><span class="img-drop-hint">Klicken, Datei hierher ziehen oder ein Bild kopieren und im Code-Editor <kbd>Strg</kbd>+<kbd>V</kbd> drücken. Das Bild wird als echte Datei in deinen Projektordner kopiert.</span></div>' +
        '<input type="file" id="imgFile" accept="image/*" multiple hidden>' +
        '<div class="img-proj-btns">' + (QuestFS.has('openFolder') ? '<button class="btn small" id="imgOpenFolder" type="button">' + ic('folder') + 'Projektordner öffnen</button>' : '') +
        '<button class="btn ghost small" id="imgRefresh" type="button">' + ic('refresh') + 'Aktualisieren</button></div>' +
        (QuestFS.kind !== 'browser' ? '<p class="img-empty">Du kannst Bilder auch direkt in den Ordner <b>' + escapeHtml(projectLabel(P.name)) + '</b> kopieren – sie erscheinen dann hier.</p>' : '');
      if (imgs.length) {
        h += '<div class="img-grid">' + imgs.map(function (m) {
          return '<div class="img-card" data-name="' + escapeHtml(m.path) + '" data-proj="1"><div class="img-thumb"><img src="' + (P.urls[m.path] || '') + '" alt=""></div>' +
            '<div class="img-name" title="' + escapeHtml(m.path) + '">' + escapeHtml(m.path) + '<small>' + bytes(m.size) + '</small></div>' +
            '<div class="img-actions"><button class="mini-btn" data-a="ins">' + ic('plus') + 'Einfügen</button><button class="mini-btn" data-a="copy">' + ic('copy') + 'Code</button>' +
            '<button class="mini-btn" data-a="del" aria-label="Löschen" title="Löschen">' + ic('trash') + '</button></div></div>';
        }).join('') + '</div>';
      } else h += '<p class="img-empty">Noch keine Bilder in diesem Projekt. So benutzt du eins später: <code>&lt;img src="foto.jpg" alt="…"&gt;</code></p>';
      h += '</section>';
    } else {
    h += '<section class="img-section"><h4 class="img-section-title">' + ic('upload') + '<span>Eigene Bilder</span></h4>' +
      '<div class="img-drop" id="imgDrop" tabindex="0" role="button" aria-label="Bild hochladen">' + ic('image') +
      '<b>Bild hochladen</b><span class="img-drop-hint">Klicken, Datei hierher ziehen oder ein Bild kopieren und im Code-Editor <kbd>Strg</kbd>+<kbd>V</kbd> drücken. Erlaubt: JPG, PNG, GIF, WEBP, SVG.</span></div>' +
      '<input type="file" id="imgFile" accept="image/*" multiple hidden>';
    if (mine.length) {
      h += '<div class="img-grid">' + mine.map(function (m) {
        return '<div class="img-card" data-name="' + escapeHtml(m.name) + '"><div class="img-thumb"><img src="' + QuestImages.url(m.name) + '" alt=""></div>' +
          '<div class="img-name" title="' + escapeHtml(m.name) + '">' + escapeHtml(m.name) + '<small>' + bytes(m.size) + '</small></div>' +
          '<div class="img-actions"><button class="mini-btn" data-a="ins">' + ic('plus') + 'Einfügen</button><button class="mini-btn" data-a="copy">' + ic('copy') + 'Code</button>' +
          '<button class="mini-btn" data-a="del" aria-label="Löschen" title="Löschen">' + ic('trash') + '</button></div></div>';
      }).join('') + '</div>';
    } else h += '<p class="img-empty">Noch keine eigenen Bilder. Lade eins hoch – dann schreibst du wie bei einer echten Website einfach den Dateinamen: <code>&lt;img src="urlaub.jpg"&gt;</code></p>';
    if (mine.length) h += '<p class="img-empty">So benutzt du sie – wie bei einer echten Website: <code>&lt;img src="' + escapeHtml(mine[0].name) + '"&gt;</code></p>';
    h += '</section>';
    }
    h += '<section class="img-section"><h4 class="img-section-title">' + ic('folder') + '<span>Mitgelieferte Bilder &amp; GIFs</span></h4><div class="img-grid">' +
      QuestImages.BUILTIN.map(function (b) {
        return '<div class="img-card" data-file="' + b.file + '" data-alt="' + escapeHtml(b.alt) + '"><div class="img-thumb"><img src="' + b.file + '" alt=""></div>' +
          '<div class="img-name">' + b.file + (/\.gif$/.test(b.file) ? '<small>GIF</small>' : '') + '</div>' +
          '<div class="img-actions"><button class="mini-btn" data-a="ins">' + ic('plus') + 'Einfügen</button><button class="mini-btn" data-a="copy">' + ic('copy') + 'Code</button></div></div>';
      }).join('') + '</div></section>';
    h += '<section class="img-section"><h4 class="img-section-title">' + ic('globe') + '<span>Bild aus dem Internet</span></h4><div class="img-howto"><ol>' +
      '<li>Öffne im Browser eine Seite mit dem Bild oder GIF (z. B. Wikipedia oder eine GIF-Seite).</li>' +
      '<li><b>Rechtsklick</b> auf das Bild → <b>„Bildadresse kopieren“</b> (bei manchen Browsern: „Bild-URL kopieren“).</li>' +
      '<li>Im Code einfügen: <code>&lt;img src="<i>hier einfügen</i>" alt="Beschreibung"&gt;</code></li></ol>' +
      '<p>Die Adresse beginnt mit <code>https://</code> und endet oft auf <code>.jpg</code>, <code>.png</code> oder <code>.gif</code>. Das klappt nur mit Internet – und nimm nur Bilder, die du benutzen darfst!</p>' +
      '<p><b>Alternative:</b> Rechtsklick → „Bild kopieren“ und dann im Code-Editor <kbd>Strg</kbd>+<kbd>V</kbd> – dann wird es als eigenes Bild gespeichert und funktioniert auch offline.</p>' +
      '<button class="mini-btn" id="imgUrlTpl">' + ic('plus') + 'Vorlage einfügen</button></div></section></div>';
    host.innerHTML = h;
    const drop = $('#imgDrop'), file = $('#imgFile');
    drop.onclick = function () { file.click(); };
    drop.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); } };
    file.onchange = function () { addImageFiles(file.files, null); file.value = ''; };
    drop.addEventListener('dragover', function (e) { e.preventDefault(); drop.classList.add('over'); });
    drop.addEventListener('dragleave', function () { drop.classList.remove('over'); });
    drop.addEventListener('drop', function (e) { e.preventDefault(); e.stopPropagation(); drop.classList.remove('over'); addImageFiles(e.dataTransfer.files, null); });
    $$('.img-card', host).forEach(function (card) {
      const src = card.dataset.file || card.dataset.name;
      const alt = card.dataset.alt || QuestImages.altFromName(card.dataset.name || '');
      card.querySelector('[data-a="ins"]').onclick = function () { insertImage(src, alt); };
      card.querySelector('[data-a="copy"]').onclick = function () { copyText(imgCode(src, alt)); };
      const del = card.querySelector('[data-a="del"]');
      if (del) del.onclick = async function () {
        if (card.dataset.proj) {
          const n = card.dataset.name;
          if (!confirm('„' + n + '“ aus dem Projektordner ' + (QuestFS.backend.trash ? 'in den Papierkorb verschieben?' : 'löschen?'))) return;
          try { await QuestFS.remove(P.name, n); P.files = P.files.filter(function (f) { return f.path !== n; }); if (P.urls[n]) { URL.revokeObjectURL(P.urls[n]); delete P.urls[n]; } renderImgDrawer(); updatePlayPreview(); toast('Bild gelöscht'); }
          catch (err) { toast(err.message, 'bad'); }
          return;
        }
        if (!confirm('Bild „' + card.dataset.name + '“ löschen? Seiten, die es benutzen, zeigen es dann nicht mehr an.')) return;
        await QuestImages.remove(card.dataset.name); renderImgDrawer(); toast('Bild gelöscht');
      };
    });
    if ($('#imgOpenFolder')) $('#imgOpenFolder').onclick = function () { if (P) QuestFS.openFolder(P.name).catch(function (err) { toast(err.message, 'bad'); }); };
    if ($('#imgRefresh')) $('#imgRefresh').onclick = function () { refreshProject().then(function () { renderImgDrawer(); }); };
    $('#imgUrlTpl').onclick = function () {
      const cm = activeEditor(); if (!cm) return; closeImgDrawer();
      cm.replaceSelection('<img src="https://HIER-DIE-BILDADRESSE-EINFUEGEN" alt="Beschreibung des Bildes">');
      setTimeout(function () { cm.focus(); }, 50);
    };
  }
  async function openImgDrawer() {
    if (drawerOpen) closeDrawer();
    if (window.QuestImages) await QuestImages.ready;
    renderImgDrawer();
    imgDrawerOpen = true;
    $('#imgDrawer').classList.add('open'); $('#drawerBackdrop').classList.add('open');
  }
  function closeImgDrawer() { imgDrawerOpen = false; $('#imgDrawer').classList.remove('open'); if (!drawerOpen) $('#drawerBackdrop').classList.remove('open'); }
  $('#imgDrawerBtn').onclick = openImgDrawer;
  $('#playImg').onclick = openImgDrawer;
  $('#imgDrawerClose').onclick = closeImgDrawer;

  // ---------- Erfolge / Profil ----------
  function renderProfile() {
    const d = doneCount(S), r = Math.min(10, Math.floor(d / 10));
    const stars = Object.values(S.done).reduce(function (a, b) { return a + b; }, 0);
    const worlds = WORLDS.filter(function (w) { return worldDone(S, w.n); }).length;
    const el = $('#profile');
    el.innerHTML =
      '<div class="profile-card"><div class="avatar" id="avatar" title="Klicken: Farbe ändern" style="background:' + AVATARS[S.avatar % AVATARS.length] + '">' + escapeHtml(initials(S.name)) + '</div><div>' +
      '<input class="name-input" id="nameInput" placeholder="Dein Name" maxlength="30" value="' + escapeHtml(S.name || '') + '" aria-label="Dein Name">' +
      '<div class="sub">Rang ' + (r + 1) + ': <b>' + RANKS[r] + '</b> · ' + totalXp() + ' XP</div></div></div>' +
      '<div class="stats">' +
      '<div class="stat"><b>' + d + '<small style="font-size:14px;color:var(--muted)"> / ' + TOTAL + '</small></b><span>Level geschafft</span></div>' +
      '<div class="stat"><b>' + totalXp() + '</b><span>Erfahrungspunkte (XP)</span></div>' +
      '<div class="stat"><b>' + stars + '</b><span>Sterne gesammelt</span></div>' +
      '<div class="stat"><b>' + worlds + ' / 10</b><span>Welten abgeschlossen</span></div></div>' +
      '<h3 class="section-title">Ränge</h3><div class="ranks">' + RANKS.map(function (n, i) { return '<span class="rank-pill' + (i < r ? ' got' : '') + (i === r ? ' now' : '') + '">' + (i + 1) + '. ' + n + '</span>'; }).join('') + '</div>' +
      '<h3 class="section-title">Abzeichen (' + S.badges.length + ' / ' + BADGES.length + ')</h3><div class="badges">' +
      BADGES.map(function (b) { return '<div class="badge' + (S.badges.indexOf(b.id) >= 0 ? ' got' : '') + '"><div class="bi">' + ic(b.icon) + '</div><div><b>' + b.name + '</b><span>' + b.desc + '</span></div></div>'; }).join('') + '</div>' +
      '<h3 class="section-title">Einstellungen</h3><div class="settings">' +
      '<div class="setting"><div><b>Helles Design</b><span>Zwischen dunklem und hellem Look wechseln</span></div><label class="switch"><input type="checkbox" id="setLight"' + (S.settings.theme === 'light' ? ' checked' : '') + '><i></i></label></div>' +
      '<div class="setting"><div><b>Alle Level freischalten</b><span>Für Lehrkräfte oder wer schon etwas kann – Level in beliebiger Reihenfolge spielen</span></div><label class="switch"><input type="checkbox" id="setUnlock"' + (S.settings.unlockAll ? ' checked' : '') + '><i></i></label></div>' +
      '<div class="setting"><div><b>Schriftgröße im Editor</b><span>Größer = besser lesbar am Beamer</span></div><select class="select" id="setFont">' +
      [13, 14.5, 16, 18, 20].map(function (s) { return '<option value="' + s + '"' + (S.settings.fontSize == s ? ' selected' : '') + '>' + s + ' px</option>'; }).join('') + '</select></div>' +
      '<div class="setting"><div><b>Spielstand sichern</b><span>Als Datei speichern – z. B. auf USB-Stick, um an einem anderen PC weiterzumachen</span></div><div style="display:flex;gap:8px"><button class="btn small" id="exportBtn">' + ic('download') + 'Speichern</button><button class="btn small" id="importBtn">' + ic('upload') + 'Laden</button><input type="file" id="importFile" accept=".json" hidden></div></div>' +
      (window.questUpdate
        ? '<div class="setting"><div><b>Updates</b><span id="updInfo">Version …</span></div><div class="set-upd"><label class="auto">automatisch suchen <span class="switch"><input type="checkbox" id="setUpdAuto"><i></i></span></label><button class="btn small" id="updCheckBtn">' + ic('refresh') + 'Jetzt suchen</button></div></div>'
        : '<div class="setting"><div><b>Updates</b><span>Die Web-App aktualisiert sich automatisch, sobald eine neue Version online ist.</span></div></div>') +
      '<div class="setting"><div><b>Fortschritt zurücksetzen</b><span>Löscht alle Level, XP und Abzeichen</span></div><button class="btn small danger" id="resetAll">Zurücksetzen</button></div>' +
      '</div><p style="color:var(--dim);font-size:12px;margin-top:26px"><span id="verLbl">HTML-Quest</span> · Tastenkürzel: Strg+Enter = Prüfen · F1 = Befehle · Strg+/ = Kommentar · Strg+Z = Rückgängig</p>';

    $('#avatar').onclick = function () { S.avatar = (S.avatar + 1) % AVATARS.length; save(); renderProfile(); };
    $('#nameInput').oninput = function (e) { S.name = e.target.value.trim(); save(); $('#avatar').textContent = initials(S.name); };
    $('#setLight').onchange = function (e) { S.settings.theme = e.target.checked ? 'light' : 'dark'; applyTheme(); save(); };
    $('#setUnlock').onchange = function (e) { S.settings.unlockAll = e.target.checked; save(); toast(e.target.checked ? 'Alle Level freigeschaltet' : 'Level wieder der Reihe nach'); };
    $('#setFont').onchange = function (e) { S.settings.fontSize = parseFloat(e.target.value); applyTheme(); save(); };
    if (window.questUpdate) {
      questUpdate.info().then(function (i) {
        $('#verLbl').textContent = 'HTML-Quest ' + i.version;
        $('#updInfo').textContent = 'Du hast Version ' + i.version + (i.lastCheck ? ' · zuletzt gesucht ' + relTime(i.lastCheck) : '') + (i.configured ? '' : ' · keine Update-Adresse eingestellt');
        $('#setUpdAuto').checked = i.auto;
      }).catch(function () { /* */ });
      $('#setUpdAuto').onchange = function (e) { questUpdate.setAuto(e.target.checked); };
      $('#updCheckBtn').onclick = function () { checkUpdates(true).then(function () { if (currentView === 'profile') renderProfile(); }); };
    } else $('#verLbl').textContent = 'HTML-Quest (Web-App)';
    $('#exportBtn').onclick = function () { saveNow(); downloadFile('html-quest-spielstand.json', JSON.stringify(S, null, 1), 'application/json'); };
    $('#importBtn').onclick = function () { $('#importFile').click(); };
    $('#importFile').onchange = function (e) {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = function () {
        try {
          const p = JSON.parse(String(rd.result));
          if (!p || typeof p.done !== 'object') throw new Error('kein Spielstand');
          S = Object.assign(defaultState(), p); S.settings = Object.assign(defaultState().settings, p.settings || {}); S.flags = p.flags || {};
          saveNow(); applyTheme(); renderHeader(); renderProfile(); currentLevel = null;
          toast('Spielstand geladen!', 'ok');
        } catch (err) { toast('Das ist keine gültige Spielstand-Datei.', 'bad'); }
      };
      rd.readAsText(f);
    };
    $('#resetAll').onclick = function () {
      if (!confirm('Wirklich ALLES zurücksetzen? Das kann man nicht rückgängig machen!')) return;
      const keep = S.settings; S = defaultState(); S.settings = keep; saveNow();
      currentLevel = null; renderHeader(); renderProfile(); toast('Fortschritt zurückgesetzt');
    };
  }

  // ---------- Updates (Windows-App) ----------
  // Sucht beim Start nach einer neuen Version (updater.js). Kleine App-Updates (~3 MB)
  // werden beim nächsten Start aktiv; Komplett-Updates entpackt ein Helfer nach dem Beenden.
  let updState = null;
  function mb(n) { return (n / 1048576).toFixed(n >= 10485760 ? 0 : 1).replace('.', ',') + ' MB'; }
  async function checkUpdates(manual) {
    if (!window.questUpdate) return;
    let r;
    try { r = await questUpdate.check(); }
    catch (e) { if (manual) toast(e.message, 'bad', 5000); return; }
    updState = r;
    if (!r.available) { if (manual) toast('Alles aktuell – du hast die neueste Version (' + r.current + ')', 'ok', 3500); return; }
    if (manual) openUpdModal();
    else {
      $('#updateText').textContent = 'HTML-Quest ' + r.version + ' ist da!';
      $('#updateBtn').textContent = 'Was ist neu?';
      $('#updateBtn').onclick = openUpdModal;
      $('#updateBar').hidden = false;
    }
  }
  $('#updateClose').onclick = function () { $('#updateBar').hidden = true; };
  function setUpdButtons(go, goFn, later) {
    $('#updGo').textContent = go; $('#updGo').disabled = !goFn; $('#updGo').onclick = goFn;
    $('#updLater').textContent = later || 'Später'; $('#updLater').disabled = false;
  }
  function updMsg(t, kind) { const m = $('#updMsg'); m.textContent = t || ''; m.className = 'upd-msg' + (kind ? ' ' + kind : ''); }
  function openUpdModal() {
    const r = updState; if (!r) return;
    $('#updateBar').hidden = true;
    $('#updTitle').textContent = 'HTML-Quest ' + r.version;
    $('#updSub').textContent = 'Du hast Version ' + r.current + (r.date ? ' · erschienen am ' + new Date(r.date).toLocaleDateString('de-DE') : '') + ' · ' +
      (r.kind === 'app' ? 'Download: ' + mb(r.size || 0) : 'Komplett-Update: ' + mb(r.size || 0));
    $('#updNotes').innerHTML = (r.notes.length ? r.notes : ['Verbesserungen und Fehlerbehebungen']).map(function (n) { return '<li>' + escapeHtml(n) + '</li>'; }).join('');
    $('#updProg').hidden = true; $('#updBar').style.width = '0';
    updMsg(r.kind === 'app' ? 'Deine Projekte und dein Spielstand bleiben natürlich erhalten.' : 'Das Programm selbst wird erneuert. Danach startet HTML-Quest von allein neu. Projekte und Spielstand bleiben erhalten.');
    setUpdButtons('Jetzt installieren', installUpdate);
    $('#updModal').classList.add('open');
  }
  function closeUpdModal() { $('#updModal').classList.remove('open'); }
  $('#updLater').onclick = closeUpdModal;
  if (window.questUpdate) questUpdate.onProgress(function (p) {
    const pct = p.total ? Math.min(100, Math.round(p.got / p.total * 100)) : 0;
    $('#updBar').style.width = pct + '%';
    $('#updProgTxt').textContent = mb(p.got) + (p.total ? ' von ' + mb(p.total) + ' · ' + pct + ' %' : '');
  });
  async function installUpdate() {
    $('#updProg').hidden = false; updMsg('Wird heruntergeladen …');
    $('#updGo').disabled = true; $('#updLater').disabled = true;
    let d;
    try { d = await questUpdate.download(); }
    catch (e) { updMsg(e.message, 'bad'); setUpdButtons('Nochmal versuchen', installUpdate); return; }
    if (d.kind === 'app') {
      updMsg('Fertig! Die neue Version ist geprüft und installiert. Sie startet beim nächsten Öffnen – oder jetzt sofort:', 'ok');
      setUpdButtons('Jetzt neu starten', async function () { saveNow(); await flushProject(); questUpdate.restart(); }, 'Beim nächsten Start');
    } else {
      updMsg('Fertig geladen. Beim Klick wird HTML-Quest beendet, aktualisiert und startet nach etwa einer Minute von selbst neu.', 'ok');
      setUpdButtons('Installieren & neu starten', async function () {
        saveNow(); await flushProject();
        try {
          const r = await questUpdate.installFull();
          if (r && r.manual && r.mac) { updMsg('Die neue Version wurde im Finder geöffnet: Doppelklick auf die ZIP, dann HTML-Quest in den Programme-Ordner ziehen und die alte Version ersetzen.', 'ok'); setUpdButtons('OK', closeUpdModal); }
          else if (r && r.manual) { updMsg('Der Programmordner ist schreibgeschützt. Die neue Version wurde im Explorer geöffnet: Entpacke sie und ersetze damit den alten HTML-Quest-Ordner.', 'bad'); setUpdButtons('OK', closeUpdModal); }
        } catch (e) { updMsg(e.message, 'bad'); }
      });
    }
  }
  if (window.questUpdate) {
    setTimeout(function () {
      questUpdate.info().then(function (i) { if (i.auto && i.configured) checkUpdates(false); }).catch(function () { /* */ });
    }, 4000);
  }

  // Mac: ⌘ statt „Strg“ in allen Texten der Oberfläche (nicht im Code-Editor)
  if (document.documentElement.classList.contains('mac') || /Mac/.test(navigator.platform)) {
    const fixKeys = function (root) {
      if (!root || (root.closest && root.closest('.CodeMirror, iframe'))) return;
      const w = document.createTreeWalker(root, 4);
      const list = []; while (w.nextNode()) list.push(w.currentNode);
      if (root.nodeType === 3) list.push(root);
      list.forEach(function (n) {
        if (n.nodeValue.indexOf('Strg') < 0) return;
        const p = n.parentElement; if (p && p.closest('.CodeMirror')) return;
        n.nodeValue = n.nodeValue.replace(/Strg\s*\+\s*/g, '⌘').replace(/\bStrg\b/g, '⌘');
      });
    };
    fixKeys(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) fixKeys(n.nodeType === 1 ? n : n.parentElement ? n : null); }); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  // Rahmen der App dürfen nie verrutschen (Browser scrollt sonst beim Fokussieren mancher Felder)
  ['#app', '.body', '.main', '#view-level', '#view-play', '.proj-open', '.level-layout'].forEach(function (sel) {
    $$(sel).forEach(function (el) { el.addEventListener('scroll', function () { if (el.scrollLeft || el.scrollTop) { el.scrollLeft = 0; el.scrollTop = 0; } }); });
  });

  // ---------- Start ----------
  fillIcons(document);
  openHub();
  if (window.QuestImages) QuestImages.ready.then(function () { if (currentLevel) writePreview($('#levelPreview'), levelCM.getValue()); });
  applyTheme();
  renderHeader();
  renderMap();
  if (!LEVELS.length) toast('Keine Level gefunden!', 'bad');

  // Für automatische Tests
  // ---------- Handy: Aufgabe / Code / Vorschau ----------
  function isPhone() { return window.matchMedia('(max-width: 700px)').matches; }
  $$('.mtab').forEach(function (b) {
    b.addEventListener('click', function () {
      const view = b.closest('[data-mtab]'); view.dataset.mtab = b.dataset.mtab;
      if (b.dataset.mtab === 'task') $('#mtabDot').hidden = true;
      setTimeout(function () { [levelCM, playCM].forEach(function (cm) { if (cm) cm.refresh(); }); }, 20);
    });
  });
  window.matchMedia('(max-width: 1000px)').addEventListener('change', function () { setTimeout(function () { [levelCM, playCM].forEach(function (cm) { if (cm) cm.refresh(); }); }, 50); });

  // ---------- Web-App (PWA): offline, installieren, Updates ----------
  if (!desk && /^https?:$/.test(location.protocol)) {
    if ('serviceWorker' in navigator) {
      let wantReload = false;
      const showUpdate = function (reg) {
        $('#updateBar').hidden = false;
        $('#updateBtn').onclick = function () {
          saveNow(); wantReload = true;
          if (reg.waiting) reg.waiting.postMessage('skipWaiting'); else location.reload();
        };
      };
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg);
        reg.addEventListener('updatefound', function () {
          const w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(reg); });
        });
        setInterval(function () { reg.update().catch(function () {}); }, 30 * 60 * 1000);
      }).catch(function () {});
      navigator.serviceWorker.addEventListener('controllerchange', function () { if (wantReload) { wantReload = false; location.reload(); } });
    }
    // Speicher (Fortschritt, eigene Bilder) möglichst nicht vom Browser löschen lassen
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});

    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let installEvt = null;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; $('#installBtn').hidden = false; });
    window.addEventListener('appinstalled', function () { $('#installBtn').hidden = true; installEvt = null; toast('HTML-Quest ist jetzt als App installiert!', 'ok', 3500); });
    if (isIOS && !standalone) $('#installBtn').hidden = false;
    $('#installBtn').onclick = function () {
      if (installEvt) {
        installEvt.prompt();
        installEvt.userChoice.then(function () { installEvt = null; $('#installBtn').hidden = true; });
      } else if (isIOS) {
        toastHtml('Auf iPhone/iPad: unten auf <b>Teilen</b> tippen → <b>„Zum Home-Bildschirm“</b>.', 'ok', 7000);
      }
    };
  }

  window.__quest = { openImages: openImgDrawer, fillIcons: fillIcons, openLevel: openLevel, showView: showView, check: checkLevel, cm: function () { return levelCM; }, state: function () { return S; } };
})();
