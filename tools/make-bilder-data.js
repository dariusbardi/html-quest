// Erzeugt app/js/bilder-data.js: alle mitgelieferten Bilder als data-URLs,
// damit "Speichern als HTML/ZIP" sie überall (auch offline, file://) einbetten kann.
// Nach Änderungen in app/bilder neu ausführen: node tools/make-bilder-data.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '../app/bilder');
const mime = { svg: 'image/svg+xml', gif: 'image/gif', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp' };
const data = {};
for (const f of fs.readdirSync(dir).sort()) {
  const ext = f.split('.').pop().toLowerCase();
  if (!mime[ext]) continue;
  data['bilder/' + f] = 'data:' + mime[ext] + ';base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
}
fs.writeFileSync(path.join(__dirname, '../app/js/bilder-data.js'),
  '/* automatisch erzeugt von tools/make-bilder-data.js */\nwindow.BILDER_DATA = ' + JSON.stringify(data) + ';\n');
console.log(Object.keys(data).length + ' Bilder eingebettet');
