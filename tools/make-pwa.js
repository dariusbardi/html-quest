// Web-App (PWA): erzeugt app/sw.js (Offline-Cache mit Versions-Hash)
// und – ohne "--sw-only" – die App-Icons in app/img/pwa/ (braucht Playwright).
//   node tools/make-pwa.js            -> Icons + sw.js
//   node tools/make-pwa.js --sw-only  -> nur sw.js (z. B. im GitHub-Workflow)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const APP = path.join(__dirname, '../app');

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, f), st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

function makeSw() {
  const skip = new Set(['sw.js', 'icon.png']);
  const files = walk(APP).filter(p => !skip.has(path.relative(APP, p)) && !/(^|\/)\./.test(path.relative(APP, p)) && !/\.txt$/i.test(p));
  const hash = crypto.createHash('sha256');
  const list = files.map(p => { const rel = path.relative(APP, p).split(path.sep).join('/'); hash.update(rel); hash.update(fs.readFileSync(p)); return rel; });
  const version = hash.digest('hex').slice(0, 10);
  const tpl = fs.readFileSync(path.join(__dirname, 'sw-template.js'), 'utf8');
  const out = tpl.replace('__VERSION__', version).replace('__FILES__', JSON.stringify(['./'].concat(list), null, 1));
  fs.writeFileSync(path.join(APP, 'sw.js'), out);
  console.log('sw.js: ' + list.length + ' Dateien, Version ' + version);
}

async function makeIcons() {
  const { chromium } = require('playwright');
  const src = fs.readFileSync(path.join(APP, 'img/app-icon.svg'), 'utf8');
  const inner = src.replace(/^[\s\S]*?<\/title>/, '').replace(/<rect[^>]*\/>/, '').replace(/<\/svg>\s*$/, '');
  const full = (scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#2440C4"/><g transform="translate(32 32) scale(${scale}) translate(-32 -32)">${inner}</g></svg>`;
  const jobs = [
    ['icon-192.png', 192, src, true],
    ['icon-512.png', 512, src, true],
    ['maskable-512.png', 512, full(0.72), false],
    ['apple-touch-icon.png', 180, full(0.86), false]
  ];
  const dir = path.join(APP, 'img/pwa'); fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  for (const [name, s, svg, transparent] of jobs) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg style="width:${s}px;height:${s}px;display:block" `)}</body></html>`);
    fs.writeFileSync(path.join(dir, name), await p.screenshot({ omitBackground: transparent }));
    await p.close();
  }
  await b.close();
  console.log('Icons: ' + jobs.map(j => j[0]).join(', '));
}

(async () => {
  if (!process.argv.includes('--sw-only')) await makeIcons();
  makeSw();
})();
