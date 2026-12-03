// Erzeugt app/icon.png und build/icon.ico aus app/bilder/logo.svg
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const src = fs.existsSync(path.join(__dirname, '../app/img/app-icon.svg')) ? '../app/img/app-icon.svg' : '../app/bilder/logo.svg';
  const svg = fs.readFileSync(path.join(__dirname, src), 'utf8');
  const b = await chromium.launch();
  const sizes = [16, 24, 32, 48, 64, 128, 256];
  const pngs = [];
  for (const s of sizes) {
    const p = await b.newPage({ viewport: { width: s, height: s } });
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg style="width:${s}px;height:${s}px;display:block" `)}</body></html>`);
    pngs.push(await p.screenshot({ omitBackground: true }));
    await p.close();
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, '../app/icon.png'), pngs[pngs.length - 1]);
  fs.mkdirSync(path.join(__dirname, '../build'), { recursive: true });
  fs.writeFileSync(path.join(__dirname, '../build/icon.png'), pngs[pngs.length - 1]);
  // ICO-Datei mit eingebetteten PNGs
  const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length); let offset = 6 + dir.length;
  pngs.forEach((png, i) => {
    const s = sizes[i];
    dir.writeUInt8(s >= 256 ? 0 : s, i * 16); dir.writeUInt8(s >= 256 ? 0 : s, i * 16 + 1);
    dir.writeUInt8(0, i * 16 + 2); dir.writeUInt8(0, i * 16 + 3);
    dir.writeUInt16LE(1, i * 16 + 4); dir.writeUInt16LE(32, i * 16 + 6);
    dir.writeUInt32LE(png.length, i * 16 + 8); dir.writeUInt32LE(offset, i * 16 + 12);
    offset += png.length;
  });
  fs.writeFileSync(path.join(__dirname, '../build/icon.ico'), Buffer.concat([header, dir, ...pngs]));
  console.log('icons ok');
})();
