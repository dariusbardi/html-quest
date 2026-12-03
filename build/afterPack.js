// Setzt Icon und Versionsinfos in die .exe – ohne Wine (reines JavaScript via resedit)
const fs = require('fs'), path = require('path');
exports.default = async function (context) {
  if (context.electronPlatformName !== 'win32') return;
  const ResEdit = require('resedit');
  const exe = path.join(context.appOutDir, context.packager.appInfo.productFilename + '.exe');
  const data = fs.readFileSync(exe);
  const ntExe = ResEdit.NtExecutable.from(data, { ignoreCert: true });
  const r = ResEdit.NtExecutableResource.from(ntExe);
  const ico = ResEdit.Data.IconFile.from(fs.readFileSync(path.join(__dirname, 'icon.ico')));
  const groups = ResEdit.Resource.IconGroupEntry.fromEntries(r.entries);
  const groupId = groups.length ? groups[0].id : 1;
  const lang = groups.length ? groups[0].lang : 1033;
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(r.entries, groupId, lang, ico.icons.map((i) => i.data));
  const vi = ResEdit.Resource.VersionInfo.fromEntries(r.entries)[0];
  if (vi) {
    vi.setStringValues({ lang: 1033, codepage: 1200 }, {
      FileDescription: 'HTML-Quest', ProductName: 'HTML-Quest', CompanyName: 'HTML-Quest',
      LegalCopyright: 'MIT', OriginalFilename: 'HTML-Quest.exe', InternalName: 'HTML-Quest'
    });
    const v = String(context.packager.appInfo.version).split('.').map(Number);
    vi.setFileVersion(v[0] || 0, v[1] || 0, v[2] || 0, 0); vi.setProductVersion(v[0] || 0, v[1] || 0, v[2] || 0, 0);
    vi.outputToResourceEntries(r.entries);
  }
  r.outputResource(ntExe);
  fs.writeFileSync(exe, Buffer.from(ntExe.generate()));
  console.log('  • HTML-Quest: Icon & Versionsinfo gesetzt');
};
