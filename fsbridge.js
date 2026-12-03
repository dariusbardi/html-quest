// HTML-Quest – echte Projekt-Ordner auf dem PC (nur Windows-App / Electron)
//
// Aufbau:   <Speicherort>/HTML-Quest/
//              spielstand.json        Fortschritt, Level-Code, Einstellungen
//              Projekte/<Name>/       echte Website-Ordner (index.html, Bilder, style.css …)
//
// Alle Pfade werden geprüft: die Oberfläche kommt nur an Dateien innerhalb von HTML-Quest/.
const fs = require('fs');
const fsp = fs.promises;
const path = require('path');

const FOLDER = 'HTML-Quest';
const SKIP = /^(\.|node_modules$|Thumbs\.db$|desktop\.ini$)/i;

let ctx = null;          // { app, dialog, shell, getWin }
let root = null;         // ...\HTML-Quest

function configFile() { return path.join(ctx.app.getPath('userData'), 'speicherort.json'); }
function defaultRoot() { return path.join(ctx.app.getPath('documents'), FOLDER); }
function loadRoot() {
  try { const c = JSON.parse(fs.readFileSync(configFile(), 'utf8')); if (c && c.root) return c.root; } catch (e) { /* */ }
  return defaultRoot();
}
function setRoot(r) {
  root = r;
  try { fs.mkdirSync(path.dirname(configFile()), { recursive: true }); fs.writeFileSync(configFile(), JSON.stringify({ root: r })); } catch (e) { /* */ }
}
function projectsDir() { return path.join(root, 'Projekte'); }

function cleanProjectName(n) {
  const s = String(n || '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s.]+|[\s.]+$/g, '').slice(0, 60);
  return s || 'Mein Projekt';
}
function projDir(project) {
  const name = cleanProjectName(project);
  if (name !== String(project)) throw new Error('Ungültiger Projektname');
  return path.join(projectsDir(), name);
}
function inside(base, rel) {
  const p = path.resolve(base, String(rel || '').replace(/\\/g, '/'));
  if (p !== base && !p.startsWith(base + path.sep)) throw new Error('Pfad außerhalb des Projekts');
  return p;
}
async function ensureRoot() { await fsp.mkdir(projectsDir(), { recursive: true }); }

async function newestMtime(dir) {
  let m = 0;
  try {
    for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
      if (SKIP.test(e.name) || !e.isFile()) continue;
      const st = await fsp.stat(path.join(dir, e.name)); m = Math.max(m, st.mtimeMs);
    }
  } catch (e) { /* */ }
  return m;
}
async function walk(base, dir, out, depth) {
  if (depth > 5 || out.length > 800) return;
  for (const e of await fsp.readdir(dir, { withFileTypes: true })) {
    if (SKIP.test(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walk(base, full, out, depth + 1);
    else if (e.isFile()) { const st = await fsp.stat(full); out.push({ path: path.relative(base, full).split(path.sep).join('/'), size: st.size, mtime: st.mtimeMs }); }
  }
}
async function uniqueName(name) {
  let n = cleanProjectName(name), i = 2;
  while (fs.existsSync(path.join(projectsDir(), n))) n = cleanProjectName(name) + ' ' + (i++);
  return n;
}
async function writeAtomic(file, data) {
  await fsp.mkdir(path.dirname(file), { recursive: true });
  const tmp = file + '.tmp-' + process.pid;
  await fsp.writeFile(tmp, data);
  await fsp.rename(tmp, file);
}
async function copyDir(src, dst, depth) {
  if (depth > 6) return;
  await fsp.mkdir(dst, { recursive: true });
  for (const e of await fsp.readdir(src, { withFileTypes: true })) {
    if (SKIP.test(e.name)) continue;
    const a = path.join(src, e.name), b = path.join(dst, e.name);
    if (e.isDirectory()) await copyDir(a, b, depth + 1); else if (e.isFile()) await fsp.copyFile(a, b);
  }
}

const H = {
  async info() {
    let ok = true, error = null;
    try { await ensureRoot(); } catch (e) { ok = false; error = e.message; }
    return { root, isDefault: root === defaultRoot(), ok, error };
  },
  async chooseRoot() {
    const r = await ctx.dialog.showOpenDialog(ctx.getWin(), {
      title: 'Wo soll der Ordner „HTML-Quest“ liegen? (z. B. Dokumente, USB-Stick oder Netzlaufwerk)',
      properties: ['openDirectory', 'createDirectory'], defaultPath: path.dirname(root)
    });
    if (r.canceled || !r.filePaths[0]) return null;
    const picked = r.filePaths[0];
    setRoot(path.basename(picked).toLowerCase() === FOLDER.toLowerCase() ? picked : path.join(picked, FOLDER));
    await ensureRoot();
    return root;
  },
  async list() {
    await ensureRoot();
    const out = [];
    for (const e of await fsp.readdir(projectsDir(), { withFileTypes: true })) {
      if (!e.isDirectory() || SKIP.test(e.name)) continue;
      const dir = path.join(projectsDir(), e.name);
      out.push({ name: e.name, mtime: (await newestMtime(dir)) || (await fsp.stat(dir)).mtimeMs });
    }
    return out.sort((a, b) => b.mtime - a.mtime);
  },
  async create(name) {
    await ensureRoot();
    const n = await uniqueName(name);
    await fsp.mkdir(path.join(projectsDir(), n), { recursive: true });
    return n;
  },
  async files(project) { const base = projDir(project); const out = []; await walk(base, base, out, 0); return out; },
  async read(project, rel, asText) {
    const f = inside(projDir(project), rel);
    return asText ? fsp.readFile(f, 'utf8') : new Uint8Array(await fsp.readFile(f));
  },
  async write(project, rel, data) {
    const f = inside(projDir(project), rel);
    await writeAtomic(f, typeof data === 'string' ? data : Buffer.from(data));
    return (await fsp.stat(f)).mtimeMs;
  },
  async stat(project, rel) {
    try { return (await fsp.stat(inside(projDir(project), rel))).mtimeMs; } catch (e) { return 0; }
  },
  async remove(project, rel) {
    const base = projDir(project);
    const f = rel ? inside(base, rel) : base;
    await ctx.shell.trashItem(f);   // in den Papierkorb – nichts geht endgültig verloren
    return true;
  },
  async rename(project, newName) {
    const n = await uniqueName(newName);
    await fsp.rename(projDir(project), path.join(projectsDir(), n));
    return n;
  },
  async openFolder(project) {
    await ensureRoot();
    const dir = project ? projDir(project) : root;
    const err = await ctx.shell.openPath(dir);
    return !err;
  },
  async importFolder() {
    const r = await ctx.dialog.showOpenDialog(ctx.getWin(), { title: 'Website-Ordner auswählen (mit index.html)', properties: ['openDirectory'] });
    if (r.canceled || !r.filePaths[0]) return null;
    const src = r.filePaths[0];
    if (path.resolve(src).startsWith(path.resolve(projectsDir()) + path.sep)) return path.basename(src); // liegt schon in Projekte
    const n = await uniqueName(path.basename(src));
    await copyDir(src, path.join(projectsDir(), n), 0);
    return n;
  },
  async loadState() {
    try { return await fsp.readFile(path.join(root, 'spielstand.json'), 'utf8'); } catch (e) { return null; }
  },
  async saveState(text) {
    await fsp.mkdir(root, { recursive: true });
    await writeAtomic(path.join(root, 'spielstand.json'), String(text));
    return true;
  }
};

function register(ipcMain, c) {
  ctx = c;
  root = loadRoot();
  for (const k of Object.keys(H)) {
    ipcMain.handle('fs:' + k, async (e, ...args) => {
      try { return { ok: true, value: await H[k](...args) }; }
      catch (err) { return { ok: false, error: String(err && err.message || err) }; }
    });
  }
}

module.exports = { register };
