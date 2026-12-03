// Aufruf: node tools/validate.js levels-01.js [levels-02.js ...]
// Ohne Argumente werden alle Dateien in app/levels geprüft.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  let files = process.argv.slice(2).map((f) => path.basename(f));
  if (!files.length) files = fs.readdirSync(path.join(__dirname, '../app/levels')).filter((f) => f.endsWith('.js')).sort();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  const url = 'file://' + path.join(__dirname, 'validate.html') + '?files=' + files.join(',');
  await page.goto(url);
  await page.waitForFunction(() => window.__result, null, { timeout: 120000 });
  const res = await page.evaluate(() => window.__result);
  await browser.close();
  let bad = 0;
  if (errors.length) { console.log('JS ERRORS while loading:'); errors.forEach((e) => console.log('  ' + e)); bad++; }
  if (res.loadErrors.length) { console.log('Could not load:', res.loadErrors.join(', ')); bad++; }
  const ids = res.levels.map((l) => l.id);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) { console.log('Duplicate ids:', dup.join(', ')); bad++; }
  for (const l of res.levels) {
    if (l.problems.length) { bad++; console.log(`Level ${l.id} "${l.title}":`); l.problems.forEach((p) => console.log('   - ' + p)); }
  }
  console.log(`\n${res.levels.length} levels checked, ${bad ? bad + ' with problems' : 'all OK ✔'}`);
  process.exit(bad ? 1 : 0);
})();
