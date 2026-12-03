// Sichere Brücke zwischen Oberfläche und Fenster
const { contextBridge, ipcRenderer } = require('electron');

let info = { nativeFrame: false };
try { info = ipcRenderer.sendSync('win:info') || info; } catch (e) { /* */ }

contextBridge.exposeInMainWorld('questApp', {
  nativeFrame: !!info.nativeFrame,
  platform: info.platform || process.platform,
  minimize: () => ipcRenderer.send('win:min'),
  toggleMaximize: () => ipcRenderer.send('win:toggleMax'),
  close: () => ipcRenderer.send('win:close'),
  resizeStart: () => ipcRenderer.send('win:resizeStart'),
  resizeStop: () => ipcRenderer.send('win:resizeStop'),
  openExternal: (url) => ipcRenderer.send('open-external', url),
  onMaximized: (cb) => ipcRenderer.on('win:maximized', (e, m) => cb(!!m))
});

// Echte Projekt-Ordner (siehe fsbridge.js). Jede Funktion liefert ein Promise.
const call = (name) => (...args) => ipcRenderer.invoke('fs:' + name, ...args).then((r) => {
  if (!r || !r.ok) throw new Error((r && r.error) || 'Fehler beim Zugriff auf den Ordner');
  return r.value;
});
contextBridge.exposeInMainWorld('questFS', {
  info: call('info'), chooseRoot: call('chooseRoot'), list: call('list'), create: call('create'),
  files: call('files'), read: call('read'), write: call('write'), stat: call('stat'), remove: call('remove'),
  rename: call('rename'), openFolder: call('openFolder'), importFolder: call('importFolder'),
  loadState: call('loadState'), saveState: call('saveState')
});

// Updates (siehe updater.js)
const ucall = (name) => (...args) => ipcRenderer.invoke('upd:' + name, ...args).then((r) => {
  if (!r || !r.ok) throw new Error((r && r.error) || 'Update-Fehler');
  return r.value;
});
contextBridge.exposeInMainWorld('questUpdate', {
  info: ucall('info'), setAuto: ucall('setAuto'), check: ucall('check'), download: ucall('download'),
  restart: ucall('restart'), installFull: ucall('installFull'),
  onProgress: (cb) => ipcRenderer.on('upd:progress', (e, p) => cb(p))
});
