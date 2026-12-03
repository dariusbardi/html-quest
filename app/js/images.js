/* HTML-Quest – Bilder-Verwaltung
 * Eigene Bilder werden im Browser-Speicher (IndexedDB) abgelegt und sind im Code
 * unter "meine-bilder/DATEINAME" erreichbar – genau wie ein echter Ordner.
 */
(function () {
  'use strict';
  const DB_NAME = 'htmlquest-images', STORE = 'images';
  const MAX_BYTES = 8 * 1024 * 1024;
  let db = null;
  const urls = {};      // name -> objectURL
  let metas = [];       // { name, type, size, added }

  const BUILTIN = [
    { file: 'bilder/katze.svg', alt: 'Eine orange Katze' },
    { file: 'bilder/hund.svg', alt: 'Ein brauner Hund' },
    { file: 'bilder/pizza.svg', alt: 'Ein Stück Pizza' },
    { file: 'bilder/berg.svg', alt: 'Berge mit Sonne' },
    { file: 'bilder/rakete.svg', alt: 'Eine Rakete im Weltall' },
    { file: 'bilder/logo.svg', alt: 'Ein Logo mit spitzen Klammern' },
    { file: 'bilder/katze-winkt.gif', alt: 'Eine winkende Katze' },
    { file: 'bilder/hund-wedelt.gif', alt: 'Ein Hund wedelt mit dem Schwanz' },
    { file: 'bilder/rakete-fliegt.gif', alt: 'Eine fliegende Rakete' },
    { file: 'bilder/ball.gif', alt: 'Ein hüpfender Ball' },
    { file: 'bilder/stern.gif', alt: 'Ein drehender Stern' },
    { file: 'bilder/herz.gif', alt: 'Ein schlagendes Herz' }
  ];

  function openDb() {
    return new Promise(function (res, rej) {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = function () { r.result.createObjectStore(STORE, { keyPath: 'name' }); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function tx(mode) { return db.transaction(STORE, mode).objectStore(STORE); }
  function req(r) { return new Promise(function (res, rej) { r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }

  async function init() {
    try {
      db = await openDb();
      const all = await req(tx('readonly').getAll());
      all.forEach(function (rec) {
        urls[rec.name] = URL.createObjectURL(rec.blob);
        metas.push({ name: rec.name, type: rec.type, size: rec.size, added: rec.added });
      });
    } catch (e) { db = null; }
  }
  const ready = init();

  const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/webp': 'webp', 'image/svg+xml': 'svg', 'image/bmp': 'bmp', 'image/avif': 'avif' };
  function cleanName(name, type) {
    let base = String(name || 'bild').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/\s+/g, '-').replace(/[^a-z0-9._-]/g, '').replace(/-+/g, '-').replace(/^[-.]+|[-.]+$/g, '');
    let ext = (base.match(/\.([a-z0-9]{2,5})$/) || [])[1];
    if (ext) base = base.slice(0, -(ext.length + 1));
    if (!ext || ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp', 'avif'].indexOf(ext) < 0) ext = EXT[type] || 'png';
    if (!base || /^image$/.test(base)) base = 'bild';
    let n = base + '.' + ext, i = 2;
    while (urls[n]) { n = base + '-' + i + '.' + ext; i++; }
    return n;
  }

  async function add(blob, fileName) {
    await ready;
    if (!blob || !/^image\//.test(blob.type)) throw new Error('Das ist leider keine Bilddatei.');
    if (blob.size > MAX_BYTES) throw new Error('Das Bild ist zu groß (max. 8 MB).');
    const name = cleanName(fileName || blob.name, blob.type);
    const rec = { name: name, blob: blob, type: blob.type, size: blob.size, added: Date.now() };
    if (db) await req(tx('readwrite').put(rec));
    urls[name] = URL.createObjectURL(blob);
    metas.push({ name: name, type: rec.type, size: rec.size, added: rec.added });
    return name;
  }
  async function remove(name) {
    await ready;
    if (db) await req(tx('readwrite').delete(name));
    if (urls[name]) URL.revokeObjectURL(urls[name]);
    delete urls[name];
    metas = metas.filter(function (m) { return m.name !== name; });
  }
  async function getBlob(name) {
    await ready;
    if (!db) return null;
    const rec = await req(tx('readonly').get(name));
    return rec ? rec.blob : null;
  }
  function list() { return metas.slice().sort(function (a, b) { return b.added - a.added; }); }
  function url(name) { return urls[name] || null; }

  // meine-bilder/xyz.png -> blob:URL (nur für die Vorschau; der Code selbst bleibt unverändert)
  function resolve(code) {
    return String(code).replace(/meine-bilder\/([A-Za-z0-9._-]+)/g, function (m, n) { return urls[n] || m; });
  }
  function toDataUrl(blob) {
    return new Promise(function (res) { const r = new FileReader(); r.onload = function () { res(r.result); }; r.readAsDataURL(blob); });
  }
  // Für "Als Datei speichern": eigene Bilder direkt in die Datei einbetten, damit sie überall funktioniert
  async function inline(code) {
    await ready;
    const names = {}; String(code).replace(/meine-bilder\/([A-Za-z0-9._-]+)/g, function (m, n) { names[n] = 1; return m; });
    const map = {};
    for (const n of Object.keys(names)) {
      if (!db) break;
      const rec = await req(tx('readonly').get(n));
      if (rec) map[n] = await toDataUrl(rec.blob);
    }
    return String(code).replace(/meine-bilder\/([A-Za-z0-9._-]+)/g, function (m, n) { return map[n] || m; });
  }
  function altFromName(name) {
    return name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').replace(/\s\d+$/, '').trim() || 'Mein Bild';
  }

  window.QuestImages = { ready: ready, getBlob: getBlob, add: add, remove: remove, list: list, url: url, resolve: resolve, inline: inline, BUILTIN: BUILTIN, altFromName: altFromName };
})();
