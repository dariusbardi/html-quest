/* HTML-Quest – Website speichern & öffnen
 *  - Als HTML-Datei: eine einzige .html, alle Bilder aus der App werden eingebettet
 *    (funktioniert überall, auch offline, per Doppelklick im Browser).
 *  - Als Projekt-Ordner (.zip): index.html + alle Bilder genau dort, wo der Code sie
 *    erwartet (src="katze.png" -> katze.png neben index.html) – wie eine echte Website.
 *    Kann in der App wieder geöffnet werden.
 */
(function () {
  'use strict';
  const IMG_EXT = /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i;

  // ---------- Hilfen ----------
  function dataUrlToBytes(dataUrl) {
    const m = /^data:([^;,]+)?(;base64)?,(.*)$/.exec(dataUrl);
    if (!m) return new Uint8Array(0);
    if (m[2]) { const bin = atob(m[3]); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
    return new TextEncoder().encode(decodeURIComponent(m[3]));
  }
  function blobToDataUrl(blob) {
    return new Promise(function (res) { const r = new FileReader(); r.onload = function () { res(r.result); }; r.readAsDataURL(blob); });
  }
  async function bytesOf(ref) {
    // ref: { builtin: 'bilder/x.svg' } oder { mine: 'x.png' } -> { dataUrl, bytes } oder null
    if (ref.builtin) {
      const d = window.BILDER_DATA && window.BILDER_DATA[ref.builtin];
      return d ? { dataUrl: d, bytes: dataUrlToBytes(d) } : null;
    }
    const blob = window.QuestImages && await QuestImages.getBlob(ref.mine);
    if (!blob) return null;
    return { dataUrl: await blobToDataUrl(blob), bytes: new Uint8Array(await blob.arrayBuffer()) };
  }
  function cleanPath(v) {
    let p = String(v).trim().split(/[?#]/)[0].replace(/\\/g, '/');
    try { p = decodeURIComponent(p); } catch (e) {}
    p = p.replace(/^(\.\/)+/, '');
    if (!p || /(^|\/)\.\.(\/|$)/.test(p)) return null; // "../" passt nicht in den Projekt-Ordner
    return p;
  }
  // Alle lokalen Bilder im Code: { value, path, ref } bzw. fehlende Bilddateien
  function usedLocalImages(code) {
    const found = {}, missing = {};
    if (!window.QuestImages) return { list: [], missing: [] };
    QuestImages.mapPaths(code, function (v) {
      if (!QuestImages.isLocal(v)) return null;
      const b = QuestImages.builtinOf(v), m = b ? null : QuestImages.find(v);
      if (b || m) found[v] = { value: v, path: cleanPath(v), ref: b ? { builtin: b } : { mine: m } };
      else if (IMG_EXT.test(String(v).split(/[?#]/)[0])) missing[v.trim()] = 1;
      return null;
    });
    return { list: Object.values(found), missing: Object.keys(missing) };
  }
  function download(name, data, type) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: type });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  // ---------- Als eine HTML-Datei ----------
  async function toSingleHtml(code) {
    const used = usedLocalImages(code), map = {};
    for (const im of used.list) { const r = await bytesOf(im.ref); if (r) map[im.value] = r.dataUrl; else used.missing.push(im.value); }
    const out = QuestImages.mapPaths(code, function (v) { return map[v] || null; });
    return { html: out, embedded: Object.keys(map).length, missing: used.missing };
  }

  // ---------- ZIP schreiben (ohne Kompression, "stored") ----------
  const CRC_TABLE = (function () { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u8) { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = CRC_TABLE[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function dosTime(d) {
    return { time: (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
             date: ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate() };
  }
  function makeZip(files) { // files: [{ path, bytes }]
    const enc = new TextEncoder(), now = dosTime(new Date());
    const parts = [], central = []; let offset = 0;
    files.forEach(function (f) {
      const name = enc.encode(f.path), data = f.bytes, crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, now.time, true); lh.setUint16(12, now.date, true); lh.setUint32(14, crc, true);
      lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
      ch.setUint16(12, now.time, true); ch.setUint16(14, now.date, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
      ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    const cdSize = central.reduce(function (a, b) { return a + b.length; }, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }

  async function toProjectZip(code, folderName) {
    const root = (folderName || 'meine-website').replace(/[^A-Za-z0-9._-]+/g, '-') + '/';
    const used = usedLocalImages(code), files = [], written = {}, rewrite = {};
    for (const im of used.list) {
      const r = await bytesOf(im.ref);
      if (!r) { used.missing.push(im.value); continue; }
      let path = im.path;
      if (!path) { // z. B. "../bild.png": Bild neben index.html legen und Pfad anpassen
        path = im.ref.builtin || im.ref.mine; rewrite[im.value] = path;
      }
      if (!written[path]) { written[path] = 1; files.push({ path: root + path, bytes: r.bytes }); }
    }
    const html = Object.keys(rewrite).length ? QuestImages.mapPaths(code, function (v) { return rewrite[v] || null; }) : code;
    files.unshift({ path: root + 'index.html', bytes: new TextEncoder().encode(html) });
    return { blob: makeZip(files), count: files.length - 1, missing: used.missing };
  }

  // ---------- ZIP lesen (stored + deflate) ----------
  async function inflateRaw(u8) {
    if (typeof DecompressionStream === 'undefined') throw new Error('Dieses ZIP ist komprimiert und kann hier nicht gelesen werden.');
    const ds = new DecompressionStream('deflate-raw');
    const stream = new Blob([u8]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function readZip(arrayBuffer) {
    const u8 = new Uint8Array(arrayBuffer), dv = new DataView(arrayBuffer);
    let eocd = -1;
    for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) { if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) throw new Error('Das ist keine gültige ZIP-Datei.');
    const count = dv.getUint16(eocd + 10, true); let p = dv.getUint32(eocd + 16, true);
    const dec = new TextDecoder(), out = [];
    for (let n = 0; n < count; n++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
      const nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true);
      const lho = dv.getUint32(p + 42, true);
      const name = dec.decode(u8.subarray(p + 46, p + 46 + nlen));
      p += 46 + nlen + xlen + clen;
      if (name.endsWith('/')) continue;
      const lnlen = dv.getUint16(lho + 26, true), lxlen = dv.getUint16(lho + 28, true);
      const start = lho + 30 + lnlen + lxlen, raw = u8.subarray(start, start + csize);
      let bytes;
      if (method === 0) bytes = raw.slice();
      else if (method === 8) bytes = await inflateRaw(raw);
      else continue;
      out.push({ path: name.replace(/\\/g, '/'), bytes: bytes });
    }
    return out;
  }
  const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif' };
  // Öffnet ein Projekt-ZIP: liefert { code, imported } und legt eigene Bilder in "Meine Bilder" ab
  async function openProjectZip(file) {
    const entries = await readZip(await file.arrayBuffer());
    const htmls = entries.filter(function (e) { return /\.html?$/i.test(e.path); })
      .sort(function (a, b) { return (/(^|\/)index\.html?$/i.test(b.path) ? 1 : 0) - (/(^|\/)index\.html?$/i.test(a.path) ? 1 : 0) || a.path.split('/').length - b.path.split('/').length; });
    if (!htmls.length) throw new Error('Im ZIP ist keine .html-Datei.');
    const main = htmls[0];
    const base = main.path.slice(0, main.path.lastIndexOf('/') + 1);
    let code = new TextDecoder().decode(main.bytes);
    let imported = 0;
    for (const e of entries) {
      if (!e.path.startsWith(base) || !window.QuestImages) continue;
      const rel = e.path.slice(base.length), file = rel.split('/').pop();
      const ext = (file.split('.').pop() || '').toLowerCase();
      if (!MIME[ext] || QuestImages.builtinOf(rel)) continue;     // keine Bilddatei / mitgeliefertes Bild
      if (QuestImages.find(file)) continue;                      // gibt es schon
      await QuestImages.add(new Blob([e.bytes], { type: MIME[ext] }), file);
      imported++;
    }
    return { code: code, imported: imported, name: main.path };
  }

  window.QuestExport = {
    saveHtml: async function (code, fileName) {
      const r = await toSingleHtml(code);
      download(fileName, r.html, 'text/html;charset=utf-8');
      return r;
    },
    saveZip: async function (code, folderName) {
      const r = await toProjectZip(code, folderName);
      download(folderName + '.zip', r.blob);
      return r;
    },
    openProjectZip: openProjectZip,
    _makeZip: makeZip, _readZip: readZip, _toSingleHtml: toSingleHtml, _toProjectZip: toProjectZip
  };
})();
