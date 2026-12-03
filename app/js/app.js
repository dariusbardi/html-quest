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
    { id: 'play', icon: 'badge-play', name: 'Forscher', desc: 'Eine Datei in der Spielwiese gespeichert', test: function (s) { return !!s.flags.savedFile; } },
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
  function saveNow() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* voll/gesperrt */ } }
  window.addEventListener('beforeunload', saveNow);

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
    if (desk.nativeFrame) document.documentElement.classList.add('maximized'); // Windows 11 rundet selbst
    $('#winMin').onclick = function () { desk.minimize(); };
    $('#winMax').onclick = function () { desk.toggleMaximize(); };
    $('#winClose').onclick = function () { saveNow(); desk.close(); };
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
    if (v === 'play') { initPlayground(); setTimeout(function () { playCM.refresh(); if (!isPhone()) playCM.focus(); }, 30); }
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
    else if (d >= TOTAL) { $('#heroEyebrow').textContent = 'Legende!'; $('#heroTitle').textContent = 'Du hast alle Level geschafft!'; $('#continueBtn').innerHTML = ic('play') + '<span>Zur Spielwiese</span>'; }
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

  function writePreview(frame, code) {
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
        } else {
          toast('Link zu „' + href + '“ (gibt es in der App nicht)');
        }
      }, true);
      doc.addEventListener('submit', function (e) { e.preventDefault(); toast('Formular abgeschickt! (nur Übung)', 'ok'); }, true);
      reportBrokenImages(frame, doc);
    };
    frame.srcdoc = window.QuestImages ? QuestImages.resolve(code) : code;
  }

  // ---------- Hinweis, wenn ein Bild nicht lädt ----------
  function imageProblem(src) {
    const s = String(src || '').trim();
    if (!s) return 'Ein Bild hat kein <b>src</b> – woher soll der Browser das Bild nehmen?';
    let m;
    if ((m = /^meine-bilder\/(.+)$/.exec(s))) return 'Eigenes Bild <b>' + escapeHtml(m[1]) + '</b> gibt es nicht. Lade es über den Knopf <b>„Bilder“</b> hoch oder prüfe den Dateinamen.';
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
  function reportBrokenImages(frame, doc) {
    const pane = frame.closest('.pane'); if (!pane) return;
    let warn = pane.querySelector('.img-warn');
    if (!warn) {
      const actions = pane.querySelector('.pane-head .pane-actions');
      if (!actions) return;
      warn = document.createElement('button'); warn.type = 'button'; warn.className = 'img-warn'; warn.hidden = true;
      actions.insertBefore(warn, actions.firstChild);
      warn.onclick = function () { (warn._msgs || []).slice(0, 2).forEach(function (m) { toastHtml(m, 'bad', 7000); }); };
    }
    const broken = Array.prototype.filter.call(doc.images, function (im) { return im.complete && im.naturalWidth === 0; });
    if (!broken.length) { warn.hidden = true; return; }
    const msgs = []; broken.forEach(function (im) { const m = imageProblem(im.getAttribute('src')); if (msgs.indexOf(m) < 0) msgs.push(m); });
    warn._msgs = msgs;
    warn.innerHTML = ic('alert') + '<span>' + (broken.length === 1 ? '1 Bild lädt nicht' : broken.length + ' Bilder laden nicht') + '</span>';
    warn.title = 'Klicken für Hilfe';
    warn.hidden = false;
  }
  function toastHtml(html, kind, ms) {
    toast('', kind, ms);
    const all = $$('#toasts .toast'); const el = all[all.length - 1]; if (el) { el.innerHTML = '<span class="toast-text">' + html + '</span>'; el.classList.add('toast-long'); }
  }

  // ---------- Speichern & Öffnen ----------
  let saveCtx = null; // { code, name }
  function openSaveDialog(code, name) {
    saveCtx = { code: code, name: name };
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
    const r = await QuestExport.saveHtml(saveCtx.code, saveCtx.name + '.html');
    savedInfo(r, 'HTML-Datei „' + saveCtx.name + '.html“');
  };
  $('#saveAsZip').onclick = async function () {
    if (!saveCtx) return; closeSaveDialog();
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

  // ---------- Spielwiese ----------
  const TEMPLATES = [
    { name: 'Leeres Grundgerüst', code: '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Meine Seite</title>\n  </head>\n  <body>\n    <h1>Hallo Welt!</h1>\n    \n  </body>\n</html>\n' },
    { name: 'Steckbrief', code: '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Mein Steckbrief</title>\n    <style>\n      body { font-family: Arial, sans-serif; background: #f3f0ff; padding: 20px; }\n      h1 { color: #6a46ff; }\n      img { border-radius: 50%; }\n    </style>\n  </head>\n  <body>\n    <h1>Steckbrief</h1>\n    <img src="bilder/katze.svg" alt="Mein Profilbild" width="120">\n    <ul>\n      <li><strong>Name:</strong> Alex</li>\n      <li><strong>Klasse:</strong> 10b</li>\n      <li><strong>Hobbys:</strong> Fußball, Musik, Zocken</li>\n    </ul>\n  </body>\n</html>\n' },
    { name: 'Visitenkarte mit CSS', code: '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Visitenkarte</title>\n    <style>\n      body { background: #1c1f3a; display: flex; justify-content: center; padding-top: 60px; font-family: Segoe UI, Arial, sans-serif; }\n      .karte { background: white; width: 320px; padding: 24px; border-radius: 18px; box-shadow: 0 10px 30px rgba(0,0,0,.4); text-align: center; }\n      .karte h2 { margin: 10px 0 4px; color: #6a46ff; }\n      .karte p { color: #666; margin: 4px 0; }\n      a { color: #0ea5c6; }\n    </style>\n  </head>\n  <body>\n    <div class="karte">\n      <img src="bilder/rakete.svg" alt="Rakete" width="80">\n      <h2>Alex Beispiel</h2>\n      <p>Web-Entwickler:in in Ausbildung</p>\n      <p><a href="mailto:alex@example.de">alex@example.de</a></p>\n    </div>\n  </body>\n</html>\n' },
    { name: 'Mini-Website (Layout)', code: '<!DOCTYPE html>\n<html lang="de">\n  <head>\n    <meta charset="UTF-8">\n    <title>Meine Website</title>\n    <style>\n      body { margin: 0; font-family: Arial, sans-serif; }\n      header { background: #6a46ff; color: white; padding: 20px; }\n      nav { display: flex; gap: 16px; background: #eee; padding: 10px 20px; }\n      main { padding: 20px; }\n      .karten { display: flex; gap: 12px; }\n      .karte { flex: 1; background: #f3f0ff; padding: 16px; border-radius: 12px; }\n      footer { background: #222; color: #aaa; padding: 12px 20px; }\n    </style>\n  </head>\n  <body>\n    <header><h1>Meine Website</h1></header>\n    <nav><a href="#">Start</a><a href="#">Über mich</a><a href="#">Kontakt</a></nav>\n    <main>\n      <h2>Willkommen!</h2>\n      <div class="karten">\n        <div class="karte"><h3>Hobbys</h3><p>Fußball und Musik.</p></div>\n        <div class="karte"><h3>Schule</h3><p>Lieblingsfach: Informatik.</p></div>\n        <div class="karte"><h3>Ziele</h3><p>Eine eigene App bauen.</p></div>\n      </div>\n    </main>\n    <footer>© 2026 Ich</footer>\n  </body>\n</html>\n' }
  ];
  let playCM = null;
  const updatePlayPreview = debounce(function () { writePreview($('#playPreview'), playCM.getValue()); }, 250);
  function initPlayground() {
    if (playCM) return;
    playCM = makeEditor($('#playEditor'), function () { S.playground = playCM.getValue(); save(); updatePlayPreview(); },
      { 'Ctrl-S': function () { savePlayground(); }, 'Cmd-S': function () { savePlayground(); } });
    hookEditorImages(playCM);
    const code = S.playground != null ? S.playground : TEMPLATES[0].code;
    playCM.setValue(code); playCM.clearHistory(); smartCursor(playCM);
    writePreview($('#playPreview'), code);
    const sel = $('#templateSelect');
    TEMPLATES.forEach(function (t, i) { const o = document.createElement('option'); o.value = String(i); o.textContent = t.name; sel.appendChild(o); });
    sel.onchange = function () {
      if (sel.value === '') return;
      if (confirm('Vorlage „' + TEMPLATES[+sel.value].name + '“ laden? Dein aktueller Code wird ersetzt.')) { playCM.setValue(TEMPLATES[+sel.value].code); }
      sel.value = '';
    };
  }
  function savePlayground() { openSaveDialog(playCM.getValue(), 'meine-website'); }
  $('#playSave').onclick = function () { savePlayground(); };
  $('#playOpen').onclick = function () { $('#playFile').click(); };
  $('#playFile').onchange = function (e) {
    const f = e.target.files[0]; if (!f) return;
    e.target.value = '';
    if (/\.zip$/i.test(f.name)) {
      QuestExport.openProjectZip(f).then(function (res) {
        playCM.setValue(res.code); renderImgDrawerIfOpen();
        toast('Projekt „' + f.name + '“ geöffnet' + (res.imported ? ' – ' + res.imported + ' Bild(er) zu „Meine Bilder“ hinzugefügt' : ''), 'ok', 4000);
      }).catch(function (err) { toast(err.message || 'ZIP konnte nicht geöffnet werden', 'bad', 4000); });
      return;
    }
    const r = new FileReader();
    r.onload = function () { playCM.setValue(String(r.result)); toast('„' + f.name + '“ geöffnet', 'ok'); };
    r.readAsText(f);
  };
  $('#playRef').onclick = function () { openDrawer(); };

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
    if (drawerOpen && currentView === 'level') cm = levelCM;
    else { if (currentView !== 'play') showView('play'); initPlayground(); cm = playCM; }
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
    if (e.key === 'Escape') { if ($('#saveModal').classList.contains('open')) closeSaveDialog(); else if ($('#modal').classList.contains('open')) closeModal(); else if (drawerOpen) closeDrawer(); else if (imgDrawerOpen) closeImgDrawer(); }
    if (e.key === 'F1') { e.preventDefault(); openDrawer(); }
  });

  // ---------- Bilder ----------
  function activeEditor() {
    if (currentView === 'play' && playCM) return playCM;
    if (currentView === 'level') return levelCM;
    showView('play'); initPlayground(); return playCM;
  }
  function imgCode(src, alt) { return '<img src="' + src + '" alt="' + String(alt).replace(/"/g, '') + '">'; }
  function insertImage(src, alt) {
    const cm = activeEditor();
    closeImgDrawer();
    cm.replaceSelection(imgCode(src, alt));
    setTimeout(function () { cm.focus(); }, 50);
    toast('Bild eingefügt – vergiss nicht, den alt-Text anzupassen!', 'ok');
  }
  async function addImageFiles(files, cm) {
    const list = Array.prototype.filter.call(files || [], function (f) { return f && /^image\//.test(f.type); });
    if (!list.length) { toast('Das ist leider keine Bilddatei (erlaubt: jpg, png, gif, webp, svg).', 'bad'); return; }
    for (const f of list) {
      try {
        const name = await QuestImages.add(f, f.name && f.name !== 'image.png' ? f.name : 'bild.' + ((f.type.split('/')[1] || 'png').replace('jpeg', 'jpg')));
        S.flags.uploadedImage = true; save(); awardSilently();
        if (cm) { cm.replaceSelection(imgCode('meine-bilder/' + name, QuestImages.altFromName(name)) + '\n'); cm.focus(); toast('Bild „' + name + '“ gespeichert und eingefügt', 'ok'); }
        else toast('Bild „' + name + '“ gespeichert', 'ok');
      } catch (err) { toast(err.message || 'Bild konnte nicht gespeichert werden', 'bad'); }
    }
    if (imgDrawerOpen) renderImgDrawer();
    if (levelCM) updateLevelPreview();
    if (playCM) updatePlayPreview();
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
    let h = '<div class="img-scroll">';
    h += '<section class="img-section"><h4 class="img-section-title">' + ic('upload') + '<span>Eigene Bilder</span></h4>' +
      '<div class="img-drop" id="imgDrop" tabindex="0" role="button" aria-label="Bild hochladen">' + ic('image') +
      '<b>Bild hochladen</b><span class="img-drop-hint">Klicken, Datei hierher ziehen oder ein Bild kopieren und im Code-Editor <kbd>Strg</kbd>+<kbd>V</kbd> drücken. Erlaubt: JPG, PNG, GIF, WEBP, SVG.</span></div>' +
      '<input type="file" id="imgFile" accept="image/*" multiple hidden>';
    if (mine.length) {
      h += '<div class="img-grid">' + mine.map(function (m) {
        return '<div class="img-card" data-name="' + escapeHtml(m.name) + '"><div class="img-thumb"><img src="' + QuestImages.url(m.name) + '" alt=""></div>' +
          '<div class="img-name" title="meine-bilder/' + escapeHtml(m.name) + '">meine-bilder/' + escapeHtml(m.name) + '<small>' + bytes(m.size) + '</small></div>' +
          '<div class="img-actions"><button class="mini-btn" data-a="ins">' + ic('plus') + 'Einfügen</button><button class="mini-btn" data-a="copy">' + ic('copy') + 'Code</button>' +
          '<button class="mini-btn" data-a="del" aria-label="Löschen" title="Löschen">' + ic('trash') + '</button></div></div>';
      }).join('') + '</div>';
    } else h += '<p class="img-empty">Noch keine eigenen Bilder. Lade eins hoch – es ist dann im Code unter <code>meine-bilder/name.jpg</code> erreichbar.</p>';
    h += '</section>';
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
      const src = card.dataset.file || ('meine-bilder/' + card.dataset.name);
      const alt = card.dataset.alt || QuestImages.altFromName(card.dataset.name || '');
      card.querySelector('[data-a="ins"]').onclick = function () { insertImage(src, alt); };
      card.querySelector('[data-a="copy"]').onclick = function () { copyText(imgCode(src, alt)); };
      const del = card.querySelector('[data-a="del"]');
      if (del) del.onclick = async function () {
        if (!confirm('Bild „' + card.dataset.name + '“ löschen? Seiten, die es benutzen, zeigen es dann nicht mehr an.')) return;
        await QuestImages.remove(card.dataset.name); renderImgDrawer(); toast('Bild gelöscht');
      };
    });
    $('#imgUrlTpl').onclick = function () {
      const cm = activeEditor(); closeImgDrawer();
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
      '<div class="setting"><div><b>Fortschritt zurücksetzen</b><span>Löscht alle Level, XP und Abzeichen</span></div><button class="btn small danger" id="resetAll">Zurücksetzen</button></div>' +
      '</div><p style="color:var(--dim);font-size:12px;margin-top:26px">HTML-Quest 1.0 · Tastenkürzel: Strg+Enter = Prüfen · F1 = Befehle · Strg+/ = Kommentar · Strg+Z = Rückgängig</p>';

    $('#avatar').onclick = function () { S.avatar = (S.avatar + 1) % AVATARS.length; save(); renderProfile(); };
    $('#nameInput').oninput = function (e) { S.name = e.target.value.trim(); save(); $('#avatar').textContent = initials(S.name); };
    $('#setLight').onchange = function (e) { S.settings.theme = e.target.checked ? 'light' : 'dark'; applyTheme(); save(); };
    $('#setUnlock').onchange = function (e) { S.settings.unlockAll = e.target.checked; save(); toast(e.target.checked ? 'Alle Level freigeschaltet' : 'Level wieder der Reihe nach'); };
    $('#setFont').onchange = function (e) { S.settings.fontSize = parseFloat(e.target.value); applyTheme(); save(); };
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

  // ---------- Start ----------
  fillIcons(document);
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
      const view = b.closest('.view'); view.dataset.mtab = b.dataset.mtab;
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
