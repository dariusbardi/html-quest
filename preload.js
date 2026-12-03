// Sichere Brücke zwischen Oberfläche und Fenster
const { contextBridge, ipcRenderer } = require('electron');

let info = { nativeFrame: false };
try { info = ipcRenderer.sendSync('win:info') || info; } catch (e) { /* */ }

contextBridge.exposeInMainWorld('questApp', {
  nativeFrame: !!info.nativeFrame,
  minimize: () => ipcRenderer.send('win:min'),
  toggleMaximize: () => ipcRenderer.send('win:toggleMax'),
  close: () => ipcRenderer.send('win:close'),
  resizeStart: () => ipcRenderer.send('win:resizeStart'),
  resizeStop: () => ipcRenderer.send('win:resizeStop'),
  openExternal: (url) => ipcRenderer.send('open-external', url),
  onMaximized: (cb) => ipcRenderer.on('win:maximized', (e, m) => cb(!!m))
});
