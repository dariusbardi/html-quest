// HTML-Quest – Updates suchen, laden, prüfen, installieren (nur Windows-App)
//
// Die Update-Info ist eine kleine Datei update.json (liegt bei jedem GitHub-Release):
// {
//   "version": "1.2.0", "date": "2026-12-10", "electron": "33.2.1",
//   "notes": ["Neu: …", "Behoben: …"],
//   "app":  { "url": "app-1.2.0.asar",           "sha256": "…", "size": 3000000 },   // nur die App (klein)
//   "full": { "url": "HTML-Quest-1.2.0.zip",     "sha256": "…", "size": 115000000 }, // komplett, Windows
//   "full_mac_arm64": { … }, "full_mac_x64": { … }                                        // komplett, Mac
// }
// Relative Adressen gelten relativ zu update.json.
const { app, net, shell } = require('electron');
const fs = require('original-fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const cp = require('child_process');
const pkg = require('./package.json');

const VERSION = pkg.version;
const BOOT = global.hqBoot || { builtin: VERSION, running: VERSION, updateDirs: () => [path.join(app.getPath('userData'), 'updates')], cmp: cmp, readJson: readJson, setStatus: () => {} };
const UPDATE_URL = process.env.HQ_UPDATE_URL || (pkg.htmlQuest && pkg.htmlQuest.updateUrl) || '';

function cmp(a, b) {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0 ? 1 : -1; }
  return 0;
}
function readJson(f, d) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } }
function settingsFile() { return path.join(app.getPath('userData'), 'updates.json'); }
function settings() { return Object.assign({ auto: true, lastCheck: 0 }, readJson(settingsFile(), {})); }
function saveSettings(patch) {
  const s = Object.assign(settings(), patch);
  try { fs.mkdirSync(path.dirname(settingsFile()), { recursive: true }); fs.writeFileSync(settingsFile(), JSON.stringify(s)); } catch (e) { /* */ }
  return s;
}
function canWrite(dir) {
  try { fs.mkdirSync(dir, { recursive: true }); const t = path.join(dir, '.schreibtest'); fs.writeFileSync(t, 'x'); fs.unlinkSync(t); return true; } catch (e) { return false; }
}
function writableUpdateDir() { for (const d of BOOT.updateDirs()) { if (canWrite(d)) return d; } return null; }

let latest = null;      // Ergebnis der letzten Suche
let ready = null;       // fertig geladenes Update

async function check() {
  if (!UPDATE_URL) throw new Error('Für diese Version ist keine Update-Adresse eingestellt.');
  let r;
  try { r = await net.fetch(UPDATE_URL, { cache: 'no-store', headers: { 'Cache-Control': 'no-cache' } }); }
  catch (e) { throw new Error('Keine Verbindung zum Update-Server. Bist du online?'); }
  if (r.status === 404) throw new Error('Es wurde noch keine Version veröffentlicht.');
  if (!r.ok) throw new Error('Update-Server antwortet nicht (HTTP ' + r.status + ').');
  const u = await r.json();
  const abs = (x) => (x ? new URL(x, r.url || UPDATE_URL).href : null);
  const newer = !!u.version && cmp(u.version, VERSION) > 0;
  const sameRuntime = !u.electron || String(u.electron).split('.')[0] === process.versions.electron.split('.')[0];
  const full = process.platform === 'darwin' ? u['full_mac_' + process.arch] : u.full;
  const kind = !newer ? null : (u.app && sameRuntime ? 'app' : (full ? 'full' : null));
  latest = {
    version: u.version, date: u.date || '', notes: Array.isArray(u.notes) ? u.notes.slice(0, 30).map(String) : [], kind: kind,
    app: u.app ? Object.assign({}, u.app, { url: abs(u.app.url) }) : null,
    full: full ? Object.assign({}, full, { url: abs(full.url) }) : null
  };
  saveSettings({ lastCheck: Date.now() });
  if (ready && ready.version !== latest.version) ready = null;
  return { current: VERSION, available: !!kind, version: latest.version, date: latest.date, notes: latest.notes, kind: kind, size: kind ? (latest[kind].size || 0) : 0, ready: !!ready };
}

async function download(onProgress) {
  if (!latest || !latest.kind) throw new Error('Es gibt gerade kein Update.');
  const kind = latest.kind, item = latest[kind], version = latest.version;
  if (!item || !item.url) throw new Error('Update-Info unvollständig.');
  let dir;
  if (kind === 'app') { dir = writableUpdateDir(); if (!dir) throw new Error('Kein Ordner zum Speichern des Updates gefunden.'); }
  else { dir = path.join(os.tmpdir(), 'html-quest-update'); fs.mkdirSync(dir, { recursive: true }); }
  const file = path.join(dir, kind === 'app' ? 'app-' + version + '.asar' : 'HTML-Quest-' + version + '.zip');
  const tmp = file + '.download';

  let r;
  try { r = await net.fetch(item.url, { cache: 'no-store' }); } catch (e) { throw new Error('Download fehlgeschlagen. Bist du online?'); }
  if (!r.ok || !r.body) throw new Error('Download fehlgeschlagen (HTTP ' + r.status + ').');
  const total = item.size || Number(r.headers.get('content-length')) || 0;
  const hash = crypto.createHash('sha256');
  const out = fs.openSync(tmp, 'w');
  let got = 0, last = 0;
  try {
    const reader = r.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      const b = Buffer.from(value);
      hash.update(b); fs.writeSync(out, b); got += b.length;
      const now = Date.now(); if (now - last > 120) { last = now; onProgress({ got: got, total: total }); }
    }
  } finally { fs.closeSync(out); }
  onProgress({ got: got, total: total || got });
  const sha = hash.digest('hex');
  if (item.sha256 && sha !== String(item.sha256).toLowerCase()) {
    try { fs.unlinkSync(tmp); } catch (e) { /* */ }
    throw new Error('Die geladene Datei ist beschädigt (Prüfsumme stimmt nicht). Bitte nochmal versuchen.');
  }
  fs.renameSync(tmp, file);
  if (kind === 'app') {
    BOOT.setStatus(dir, version, { verified: true, sha256: sha, electron: process.versions.electron, bad: false, starts: 0, ok: false });
    cleanup(dir, version);
  }
  ready = { kind: kind, version: version, file: file };
  return { kind: kind, version: version };
}

// alte Update-Dateien aufräumen (nur eigene app-*.asar im Update-Ordner)
function cleanup(dir, keep) {
  let names = [];
  try { names = fs.readdirSync(dir); } catch (e) { return; }
  for (const n of names) {
    const m = /^app-(\d+\.\d+\.\d+)\.asar$/.exec(n);
    if (m && m[1] !== keep && m[1] !== BOOT.running) { try { fs.unlinkSync(path.join(dir, n)); } catch (e) { /* noch in Benutzung */ } }
  }
}

function restart() { app.relaunch(); app.exit(0); }

// Komplett-Update: nach dem Beenden die ZIP über den Programmordner entpacken und neu starten.
const PS1 = [
  'param([string]$Zip, [string]$Target, [int]$ProcId, [string]$Exe)',
  "$ErrorActionPreference = 'Stop'",
  'try { Wait-Process -Id $ProcId -Timeout 60 -ErrorAction SilentlyContinue } catch {}',
  'Start-Sleep -Milliseconds 800',
  "$tmp = Join-Path $env:TEMP ('html-quest-neu-' + [guid]::NewGuid().ToString('N'))",
  'try {',
  '  Expand-Archive -LiteralPath $Zip -DestinationPath $tmp -Force',
  '  $src = Get-ChildItem -LiteralPath $tmp -Directory | Select-Object -First 1',
  "  if (-not $src -or -not (Test-Path (Join-Path $src.FullName 'HTML-Quest.exe'))) { $src = Get-Item -LiteralPath $tmp }",
  "  Copy-Item -Path (Join-Path $src.FullName '*') -Destination $Target -Recurse -Force",
  '  Start-Process -FilePath $Exe',
  '} catch {',
  '  Add-Type -AssemblyName PresentationFramework',
  "  [System.Windows.MessageBox]::Show(('Das Update konnte nicht installiert werden:' + [Environment]::NewLine + $_.Exception.Message + [Environment]::NewLine + [Environment]::NewLine + 'Die neue Version liegt hier: ' + $Zip), 'HTML-Quest Update') | Out-Null",
  '  Start-Process -FilePath $Exe',
  '}'
].join('\r\n');

function installFull() {
  if (!ready || ready.kind !== 'full') throw new Error('Kein Komplett-Update geladen.');
  const exe = process.execPath, target = path.dirname(exe);
  if (process.platform !== 'win32' || !app.isPackaged || !canWrite(target)) {
    // z. B. Programm liegt auf einem schreibgeschützten Laufwerk: ZIP zeigen, Nutzer entpackt selbst
    shell.showItemInFolder(ready.file);
    return { manual: true, file: ready.file, mac: process.platform === 'darwin' };
  }
  const ps1 = path.join(os.tmpdir(), 'html-quest-update.ps1');
  fs.writeFileSync(ps1, PS1, 'utf8');
  cp.spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', ps1,
    '-Zip', ready.file, '-Target', target, '-ProcId', String(process.pid), '-Exe', exe], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  setTimeout(() => app.exit(0), 400);
  return { manual: false };
}

function info() {
  const s = settings();
  return { version: VERSION, builtin: BOOT.builtin, electron: process.versions.electron, packaged: app.isPackaged, configured: !!UPDATE_URL, auto: s.auto, lastCheck: s.lastCheck, ready: ready ? { kind: ready.kind, version: ready.version } : null };
}

function register(ipcMain) {
  const wrap = (fn) => async (e, ...a) => { try { return { ok: true, value: await fn(e, ...a) } } catch (err) { return { ok: false, error: String(err && err.message || err) }; } };
  ipcMain.handle('upd:info', wrap(() => info()));
  ipcMain.handle('upd:setAuto', wrap((e, on) => saveSettings({ auto: !!on }).auto));
  ipcMain.handle('upd:check', wrap(() => check()));
  ipcMain.handle('upd:download', wrap((e) => download((p) => { if (!e.sender.isDestroyed()) e.sender.send('upd:progress', p); })));
  ipcMain.handle('upd:restart', wrap(() => restart()));
  ipcMain.handle('upd:installFull', wrap(() => installFull()));
}

module.exports = { register: register, VERSION: VERSION };
