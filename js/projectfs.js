/* HTML-Quest – Speicher für Projekte (window.QuestFS)
 *
 *  desktop  Windows-App: echter Ordner, z. B. Dokumente\HTML-Quest\Projekte\<Name>\
 *  folder   Web (Chrome/Edge am PC): ein echter Ordner, den man einmal auswählt
 *  browser  Web (iPad, Handy, Firefox …): Projekte liegen im Speicher des Browsers
 *
 * Alle Funktionen sind async. Pfade sind relativ zum Projekt ("index.html", "fotos/hund.png").
 */
(function () {
  'use strict';
  const MIME = {
    html: 'text/html', htm: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif', ico: 'image/x-icon',
    mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', mp4: 'video/mp4', webm: 'video/webm',
    woff: 'font/woff', woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf', pdf: 'application/pdf'
  };
  function ext(p) { return (String(p).split('.').pop() || '').toLowerCase(); }
  function mimeOf(p) { return MIME[ext(p)] || 'application/octet-stream'; }
  function cleanProjectName(n) {
    const s = String(n || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s.]+|[\s.]+$/g, '').slice(0, 60);
    return s || 'Mein Projekt';
  }
  function segs(rel) {
    const out = [];
    String(rel || '').replace(/\\/g, '/').split('/').forEach(function (s) {
      if (!s || s === '.') return;
      if (s === '..') { if (out.length) out.pop(); return; }
      out.push(s);
    });
    if (!out.length) throw new Error('Ungültiger Dateiname');
    return out;
  }
  const SKIP = /^(\.|node_modules$|Thumbs\.db$|desktop\.ini$)/i;

  // ---------- kleiner IndexedDB-Helfer ----------
  function idb(name, stores) {
    return new Promise(function (res, rej) {
      const r = indexedDB.open(name, 1);
      r.onupgradeneeded = function () { stores.forEach(function (s) { if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s); }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function rq(r) { return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  let metaDb = null;
  async function meta() { if (!metaDb) metaDb = await idb('htmlquest-fs', ['kv']); return metaDb; }
  async function kvGet(k) { const d = await meta(); return rq(d.transaction('kv').objectStore('kv').get(k)); }
  async function kvSet(k, v) { const d = await meta(); return rq(d.transaction('kv', 'readwrite').objectStore('kv').put(v, k)); }

  // =====================================================================
  // 1) Windows-App
  // =====================================================================
  function desktopBackend() {
    const F = window.questFS;
    let info = null;
    return {
      kind: 'desktop', canOpenFolder: true, canChooseRoot: true, persistent: true,
      async init() { info = await F.info(); return { ready: info.ok, needs: info.ok ? null : 'root', error: info.error }; },
      label() { return info ? info.root : ''; },
      async chooseRoot() { const r = await F.chooseRoot(); if (r) info = await F.info(); return !!r; },
      list: F.list, create: F.create,
      files: F.files,
      readText: function (p, rel) { return F.read(p, rel, true); },
      readBlob: async function (p, rel) { return new Blob([await F.read(p, rel, false)], { type: mimeOf(rel) }); },
      writeText: function (p, rel, text) { return F.write(p, rel, String(text)); },
      writeBlob: async function (p, rel, blob) { return F.write(p, rel, new Uint8Array(await blob.arrayBuffer())); },
      stat: F.stat,
      remove: F.remove, rename: F.rename,
      openFolder: F.openFolder,
      importFolder: F.importFolder,
      loadState: F.loadState, saveState: F.saveState,
      trash: true
    };
  }

  // =====================================================================
  // 2) Web mit echtem Ordner (File System Access API)
  // =====================================================================
  function folderBackend() {
    let root = null, projects = null;
    async function dirOf(p, create) { return projects.getDirectoryHandle(p, { create: !!create }); }
    async function walkTo(dir, parts, create) {
      let d = dir;
      for (const s of parts) d = await d.getDirectoryHandle(s, { create: !!create });
      return d;
    }
    async function fileHandle(p, rel, create) {
      const s = segs(rel);
      const d = await walkTo(await dirOf(p, create), s.slice(0, -1), create);
      return d.getFileHandle(s[s.length - 1], { create: !!create });
    }
    async function newest(dir) {
      let m = 0;
      for await (const [n, h] of dir.entries()) { if (h.kind === 'file' && !SKIP.test(n)) { m = Math.max(m, (await h.getFile()).lastModified); } }
      return m;
    }
    async function walk(dir, prefix, out, depth) {
      if (depth > 5 || out.length > 800) return;
      for await (const [n, h] of dir.entries()) {
        if (SKIP.test(n)) continue;
        if (h.kind === 'directory') await walk(h, prefix + n + '/', out, depth + 1);
        else { const f = await h.getFile(); out.push({ path: prefix + n, size: f.size, mtime: f.lastModified }); }
      }
    }
    async function exists(name) { try { await projects.getDirectoryHandle(name); return true; } catch (e) { return false; } }
    async function unique(name) { let n = cleanProjectName(name), i = 2; while (await exists(n)) n = cleanProjectName(name) + ' ' + (i++); return n; }
    async function write(p, rel, data) {
      const h = await fileHandle(p, rel, true);
      const w = await h.createWritable(); await w.write(data); await w.close();
      return (await h.getFile()).lastModified;
    }
    async function copyInto(src, dst) {
      for await (const [n, h] of src.entries()) {
        if (SKIP.test(n)) continue;
        if (h.kind === 'directory') await copyInto(h, await dst.getDirectoryHandle(n, { create: true }));
        else { const f = await h.getFile(); const t = await dst.getFileHandle(n, { create: true }); const w = await t.createWritable(); await w.write(f); await w.close(); }
      }
    }
    async function attach(handle) {
      // Hat man einen Ordner gewählt, der nicht "HTML-Quest" heißt, legen wir darin einen an.
      root = /^html-quest$/i.test(handle.name) ? handle : await handle.getDirectoryHandle('HTML-Quest', { create: true });
      projects = await root.getDirectoryHandle('Projekte', { create: true });
    }
    return {
      kind: 'folder', canOpenFolder: false, canChooseRoot: true, persistent: true,
      async init() {
        const h = await kvGet('root');
        if (!h) return { ready: false, needs: 'setup' };
        const perm = await h.queryPermission({ mode: 'readwrite' });
        if (perm !== 'granted') { root = h; return { ready: false, needs: 'permission' }; }
        await attach(h); return { ready: true };
      },
      async grant() {   // braucht einen Klick (Browser-Regel)
        const h = root || await kvGet('root'); if (!h) return false;
        const perm = await h.requestPermission({ mode: 'readwrite' });
        if (perm !== 'granted') return false;
        await attach(h); return true;
      },
      label() { return root ? 'Ordner „' + root.name + '“ auf deinem Computer' : ''; },
      async chooseRoot() {
        const h = await window.showDirectoryPicker({ id: 'html-quest', mode: 'readwrite', startIn: 'documents' });
        await attach(h); await kvSet('root', root); return true;
      },
      async list() {
        const out = [];
        for await (const [n, h] of projects.entries()) { if (h.kind === 'directory' && !SKIP.test(n)) out.push({ name: n, mtime: await newest(h) }); }
        return out.sort(function (a, b) { return b.mtime - a.mtime; });
      },
      async create(name) { const n = await unique(name); await projects.getDirectoryHandle(n, { create: true }); return n; },
      async files(p) { const out = []; await walk(await dirOf(p), '', out, 0); return out; },
      async readText(p, rel) { return (await (await fileHandle(p, rel)).getFile()).text(); },
      async readBlob(p, rel) { const f = await (await fileHandle(p, rel)).getFile(); return new Blob([f], { type: mimeOf(rel) }); },
      writeText: function (p, rel, text) { return write(p, rel, String(text)); },
      writeBlob: function (p, rel, blob) { return write(p, rel, blob); },
      async stat(p, rel) { try { return (await (await fileHandle(p, rel)).getFile()).lastModified; } catch (e) { return 0; } },
      async remove(p, rel) {
        if (!rel) { await projects.removeEntry(p, { recursive: true }); return true; }
        const s = segs(rel); const d = await walkTo(await dirOf(p), s.slice(0, -1));
        await d.removeEntry(s[s.length - 1]); return true;
      },
      async rename(p, newName) {
        const n = await unique(newName); const src = await dirOf(p);
        if (typeof src.move === 'function') { try { await src.move(projects, n); return n; } catch (e) { /* Fallback unten */ } }
        await copyInto(src, await projects.getDirectoryHandle(n, { create: true }));
        await projects.removeEntry(p, { recursive: true }); return n;
      },
      openFolder: null,
      async loadState() { try { return await (await (await root.getFileHandle('spielstand.json')).getFile()).text(); } catch (e) { return null; } },
      async saveState(text) { const h = await root.getFileHandle('spielstand.json', { create: true }); const w = await h.createWritable(); await w.write(String(text)); await w.close(); return true; },
      trash: false
    };
  }

  // =====================================================================
  // 3) Web ohne Ordner-Zugriff: im Browser (IndexedDB)
  // =====================================================================
  function browserBackend() {
    let db = null;
    const K = function (p, rel) { return p + '\u0000' + rel; };
    function st(name, mode) { return db.transaction(name, mode || 'readonly').objectStore(name); }
    async function touch(p) { await rq(st('projects', 'readwrite').put({ name: p, mtime: Date.now() }, p)); }
    async function keysOf(p) { const all = await rq(st('files').getAllKeys()); return all.filter(function (k) { return String(k).indexOf(p + '\u0000') === 0; }); }
    async function unique(name) {
      const names = (await rq(st('projects').getAllKeys())).map(String);
      let n = cleanProjectName(name), i = 2; while (names.indexOf(n) >= 0) n = cleanProjectName(name) + ' ' + (i++); return n;
    }
    async function put(p, rel, blob) {
      const path = segs(rel).join('/'), now = Date.now();
      await rq(st('files', 'readwrite').put({ path: path, blob: blob, mtime: now }, K(p, path)));
      await touch(p); return now;
    }
    return {
      kind: 'browser', canOpenFolder: false, canChooseRoot: false, persistent: false,
      async init() { db = await idb('htmlquest-projects', ['projects', 'files']); return { ready: true }; },
      label() { return 'im Speicher dieses Browsers'; },
      async list() {
        const vals = await rq(st('projects').getAll());
        return vals.sort(function (a, b) { return b.mtime - a.mtime; });
      },
      async create(name) { const n = await unique(name); await touch(n); return n; },
      async files(p) {
        const out = [];
        for (const k of await keysOf(p)) { const v = await rq(st('files').get(k)); out.push({ path: v.path, size: v.blob.size, mtime: v.mtime }); }
        return out;
      },
      async readText(p, rel) { const v = await rq(st('files').get(K(p, segs(rel).join('/')))); if (!v) throw new Error('Datei fehlt'); return v.blob.text(); },
      async readBlob(p, rel) { const v = await rq(st('files').get(K(p, segs(rel).join('/')))); if (!v) throw new Error('Datei fehlt'); return v.blob; },
      writeText: function (p, rel, text) { return put(p, rel, new Blob([String(text)], { type: mimeOf(rel) })); },
      writeBlob: function (p, rel, blob) { return put(p, rel, blob); },
      async stat(p, rel) { const v = await rq(st('files').get(K(p, segs(rel).join('/')))); return v ? v.mtime : 0; },
      async remove(p, rel) {
        if (rel) { await rq(st('files', 'readwrite').delete(K(p, segs(rel).join('/')))); await touch(p); return true; }
        for (const k of await keysOf(p)) await rq(st('files', 'readwrite').delete(k));
        await rq(st('projects', 'readwrite').delete(p)); return true;
      },
      async rename(p, newName) {
        const n = await unique(newName);
        for (const k of await keysOf(p)) { const v = await rq(st('files').get(k)); await rq(st('files', 'readwrite').put(v, K(n, v.path))); await rq(st('files', 'readwrite').delete(k)); }
        await rq(st('projects', 'readwrite').delete(p)); await touch(n); return n;
      },
      openFolder: null,
      loadState: async function () { return null; }, saveState: async function () { return true; },
      trash: false
    };
  }

  // =====================================================================
  let B = null;
  const canFolder = typeof window.showDirectoryPicker === 'function';
  function pickBackend(pref) {
    if (window.questFS) return desktopBackend();
    if (pref === 'folder' && canFolder) return folderBackend();
    return browserBackend();
  }
  const api = {
    MIME: MIME, mimeOf: mimeOf, ext: ext, cleanProjectName: cleanProjectName,
    canFolder: canFolder,
    get kind() { return B && B.kind; },
    get backend() { return B; },
    // Liefert { ready, needs: null | 'setup' | 'permission' | 'root', error }
    async init() {
      let pref = null; try { pref = localStorage.getItem('htmlquest.storage'); } catch (e) { /* */ }
      if (!window.questFS && !pref && canFolder) { B = folderBackend(); const r = await B.init(); if (r.ready || r.needs === 'permission') return r; return { ready: false, needs: 'setup' }; }
      B = pickBackend(pref);
      try { return await B.init(); } catch (e) { return { ready: false, needs: B.kind === 'desktop' ? 'root' : 'setup', error: e.message }; }
    },
    async useFolder() { B = folderBackend(); await B.chooseRoot(); try { localStorage.setItem('htmlquest.storage', 'folder'); } catch (e) { /* */ } return true; },
    async useBrowser() { B = browserBackend(); await B.init(); try { localStorage.setItem('htmlquest.storage', 'browser'); } catch (e) { /* */ } return true; }
  };
  api.label = function () { return B ? B.label() : ''; };
  ['chooseRoot', 'grant', 'list', 'create', 'files', 'readText', 'readBlob', 'writeText', 'writeBlob', 'stat', 'remove', 'rename', 'openFolder', 'importFolder', 'loadState', 'saveState'].forEach(function (k) {
    api[k] = function () { if (!B || typeof B[k] !== 'function') return Promise.reject(new Error('Nicht verfügbar')); return B[k].apply(B, arguments); };
  });
  api.has = function (k) { return !!(B && typeof B[k] === 'function'); };
  window.QuestFS = api;
})();
