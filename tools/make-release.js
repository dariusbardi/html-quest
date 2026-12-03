// Baut die Dateien für ein Update-Release aus dist/win-unpacked (vorher: electron-builder --win dir --x64)
//
//   release/app-<v>.asar          nur die App (klein) – für normale Updates
//   release/HTML-Quest-<v>.zip    das komplette Programm (Ordner HTML-Quest/)
//   release/HTML-Quest-Mac-<arch>.zip  Mac-Version (falls dist/mac-arm64 bzw. dist/mac gebaut wurde)
//   release/update.json           Versionsinfo + Prüfsummen, die die App beim Start abfragt
//
// "Was ist neu" kommt aus build/NEU.md (Abschnitt "## <version>").
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const ROOT = path.join(__dirname, '..');
const pkg = require(path.join(ROOT, 'package.json'));
const V = pkg.version;
const SRC = path.join(ROOT, 'dist', 'win-unpacked');
const OUT = path.join(ROOT, 'release');
const electron = require(path.join(ROOT, 'node_modules', 'electron', 'package.json')).version;

if (!fs.existsSync(path.join(SRC, 'resources', 'app.asar'))) { console.error('dist/win-unpacked fehlt – zuerst: npx electron-builder --win dir --x64'); process.exit(1); }
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

function sha(file) { return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'); }
function notes() {
  try {
    const t = fs.readFileSync(path.join(ROOT, 'build', 'NEU.md'), 'utf8');
    const sec = t.split(/^## /m).find((s) => s.startsWith(V + '\n') || s.startsWith(V + '\r'));
    return sec ? sec.split(/\r?\n/).slice(1).filter((l) => /^\s*-\s+/.test(l)).map((l) => l.replace(/^\s*-\s+/, '').trim()) : [];
  } catch (e) { return []; }
}

// 1) App-Update
const asar = path.join(OUT, 'app-' + V + '.asar');
fs.copyFileSync(path.join(SRC, 'resources', 'app.asar'), asar);

// 2) Komplett-ZIP (Ordner HTML-Quest/ mit LIES-MICH.txt)
const stage = path.join(OUT, '_stage', 'HTML-Quest');
fs.mkdirSync(path.dirname(stage), { recursive: true });
fs.cpSync(SRC, stage, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'build', 'LIES-MICH.txt'), path.join(stage, 'LIES-MICH.txt'));
const zip = path.join(OUT, 'HTML-Quest-' + V + '.zip');
cp.execFileSync('zip', ['-qr', '-9', zip, 'HTML-Quest'], { cwd: path.dirname(stage) });
fs.rmSync(path.join(OUT, '_stage'), { recursive: true, force: true });

// 2b) Mac (Ordner mit HTML-Quest.app + Anleitung). zip -y behält die Symlinks im .app-Paket.
const macs = {};
for (const [arch, dir] of [['arm64', 'mac-arm64'], ['x64', 'mac']]) {
  const appDir = path.join(ROOT, 'dist', dir, 'HTML-Quest.app');
  if (!fs.existsSync(appDir)) continue;
  const st = path.join(OUT, '_mac', 'HTML-Quest');
  fs.rmSync(path.join(OUT, '_mac'), { recursive: true, force: true });
  fs.mkdirSync(st, { recursive: true });
  cp.execFileSync('cp', ['-a', appDir, st + '/']);
  fs.copyFileSync(path.join(ROOT, 'build', 'LIES-MICH-MAC.txt'), path.join(st, 'LIES-MICH.txt'));
  const z = path.join(OUT, 'HTML-Quest-Mac-' + arch + '-' + V + '.zip');
  cp.execFileSync('zip', ['-qry', '-9', z, 'HTML-Quest'], { cwd: path.dirname(st) });
  fs.rmSync(path.join(OUT, '_mac'), { recursive: true, force: true });
  fs.copyFileSync(z, path.join(OUT, 'HTML-Quest-Mac-' + arch + '.zip'));
  macs['full_mac_' + arch] = { url: path.basename(z), sha256: sha(z), size: fs.statSync(z).size };
}

// 3) update.json
const info = {
  version: V,
  date: new Date().toISOString().slice(0, 10),
  electron: electron,
  notes: notes(),
  app: { url: path.basename(asar), sha256: sha(asar), size: fs.statSync(asar).size },
  full: { url: path.basename(zip), sha256: sha(zip), size: fs.statSync(zip).size }
};
Object.assign(info, macs);
fs.writeFileSync(path.join(OUT, 'update.json'), JSON.stringify(info, null, 2));
// gleiche ZIP auch unter festem Namen – für einen festen Download-Link auf der Website
fs.copyFileSync(zip, path.join(OUT, 'HTML-Quest.zip'));
console.log('Release ' + V + ' (Electron ' + electron + '):');
for (const f of fs.readdirSync(OUT)) console.log('  ' + f + '  ' + (fs.statSync(path.join(OUT, f)).size / 1048576).toFixed(1) + ' MB');
