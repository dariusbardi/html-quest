// HTML-Quest – Start: lädt die neueste installierte Version.
//
// Updates liegen als "app-<version>.asar" im Ordner "updates" neben HTML-Quest.exe
// (falls dort nicht schreibbar: %APPDATA%\HTML-Quest\updates; Mac: ~/Library/Application Support/HTML-Quest/updates). Neben jeder Datei
// führt status.json Buch: geprüft (Prüfsumme ok), Startversuche, kaputt.
// Startet ein Update zweimal nicht richtig, wird es übersprungen – dann läuft
// automatisch wieder die Version, die mit der .exe geliefert wurde.
const path = require('path');
const fs = require('original-fs');           // ohne asar-Sonderbehandlung
const { app } = require('electron');
const BUILTIN = require('./package.json').version;

function cmp(a, b) {
  const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number);
  for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d > 0 ? 1 : -1; }
  return 0;
}
function updateDirs() {
  const out = [];
  if (process.env.HQ_UPDATE_DIR) out.push(process.env.HQ_UPDATE_DIR);
  if (app.isPackaged && process.platform === 'win32') out.push(path.join(path.dirname(process.execPath), 'updates'));
  out.push(path.join(app.getPath('userData'), 'updates'));
  return out;
}
function readJson(f, d) { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } }
function setStatus(dir, v, patch) {
  const f = path.join(dir, 'status.json'), s = readJson(f, {});
  s[v] = Object.assign(s[v] || {}, patch);
  try { fs.writeFileSync(f, JSON.stringify(s, null, 1)); } catch (e) { /* schreibgeschützt */ }
}
function pick() {
  let best = null;
  for (const dir of updateDirs()) {
    let names = [];
    try { names = fs.readdirSync(dir); } catch (e) { continue; }
    const status = readJson(path.join(dir, 'status.json'), {});
    for (const n of names) {
      const m = /^app-(\d+\.\d+\.\d+)\.asar$/.exec(n);
      if (!m) continue;
      const v = m[1], st = status[v] || {};
      if (!st.verified || st.bad) continue;
      if (st.electron && st.electron.split('.')[0] !== process.versions.electron.split('.')[0]) continue;
      if (cmp(v, BUILTIN) <= 0) continue;
      if (!best || cmp(v, best.version) > 0) best = { version: v, dir: dir, file: path.join(dir, n), starts: st.starts || 0 };
    }
  }
  return best;
}

global.hqBoot = { builtin: BUILTIN, running: BUILTIN, updateDirs: updateDirs, cmp: cmp, setStatus: setStatus, readJson: readJson, started: function () {} };

function start() {
  const u = process.env.HQ_NO_UPDATES ? null : pick();
  if (u) {
    if (u.starts >= 2) {
      setStatus(u.dir, u.version, { bad: true, error: 'startete nicht' });
    } else {
      setStatus(u.dir, u.version, { starts: u.starts + 1 });
      global.hqBoot.running = u.version;
      global.hqBoot.started = function () { setStatus(u.dir, u.version, { starts: 0, ok: true }); };
      try { require(path.join(u.file, 'main.js')); return; }
      catch (e) {
        // Update lässt sich nicht laden: merken und sauber mit der eingebauten Version neu starten
        setStatus(u.dir, u.version, { bad: true, error: String(e && e.message || e) });
        app.relaunch(); app.exit(0); return;
      }
    }
  }
  require('./main.js');
}
start();
