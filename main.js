// HTML-Quest – Electron-Hauptprozess (Fenster ohne Rahmen, mit runden Ecken)
const { app, BrowserWindow, ipcMain, screen, shell, Menu, dialog } = require('electron');
const path = require('path');
const os = require('os');
const fsx = require('./fsbridge');
const updater = require('./updater');

// Windows 11 rundet rahmenlose Fenster selbst (inkl. Einrasten & Schatten).
// Unter Windows 10 nutzen wir ein transparentes Fenster und runden per CSS.
function isWin11() {
  if (process.platform !== 'win32') return false;
  const build = parseInt((os.release().split('.')[2] || '0'), 10);
  return build >= 22000;
}
const NATIVE = process.env.HQ_TRANSPARENT ? false : (isWin11() || process.platform !== 'win32');
const MAC = process.platform === 'darwin';

let win = null;
let fakeMax = false, normalBounds = null, resizeTimer = null;

if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

function createWindow() {
  const wa = screen.getPrimaryDisplay().workAreaSize;
  const width = Math.min(1440, Math.round(wa.width * 0.92));
  const height = Math.min(900, Math.round(wa.height * 0.92));
  win = new BrowserWindow({
    width, height, minWidth: 1000, minHeight: 640,
    frame: MAC,                       // Mac: echtes Fenster, aber Titelleiste unsichtbar (Ampel-Knöpfe bleiben)
    titleBarStyle: MAC ? 'hiddenInset' : 'default',
    trafficLightPosition: MAC ? { x: 18, y: 17 } : undefined,
    transparent: !NATIVE,
    resizable: NATIVE,
    backgroundColor: NATIVE ? '#e8eae3' : '#00000000',
    hasShadow: true,
    roundedCorners: true,
    show: false,
    title: 'HTML-Quest',
    icon: path.join(__dirname, 'app', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false
    }
  });
  // Windows: kein Menü. Mac: kleines Standard-Menü, sonst gehen ⌘C/⌘V/⌘Q nicht.
  Menu.setApplicationMenu(MAC ? Menu.buildFromTemplate([
    { label: 'HTML-Quest', submenu: [
      { role: 'about', label: 'Über HTML-Quest' }, { type: 'separator' },
      { role: 'services', label: 'Dienste' }, { type: 'separator' },
      { role: 'hide', label: 'HTML-Quest ausblenden' }, { role: 'hideOthers', label: 'Andere ausblenden' }, { role: 'unhide', label: 'Alle einblenden' },
      { type: 'separator' }, { role: 'quit', label: 'HTML-Quest beenden' }] },
    { label: 'Bearbeiten', submenu: [
      { role: 'undo', label: 'Widerrufen' }, { role: 'redo', label: 'Wiederholen' }, { type: 'separator' },
      { role: 'cut', label: 'Ausschneiden' }, { role: 'copy', label: 'Kopieren' }, { role: 'paste', label: 'Einsetzen' },
      { role: 'selectAll', label: 'Alles auswählen' }] },
    { label: 'Darstellung', submenu: [
      { role: 'resetZoom', label: 'Originalgröße' }, { role: 'zoomIn', label: 'Vergrößern' }, { role: 'zoomOut', label: 'Verkleinern' },
      { type: 'separator' }, { role: 'togglefullscreen', label: 'Vollbild' }] },
    { label: 'Fenster', submenu: [
      { role: 'minimize', label: 'Im Dock ablegen' }, { role: 'zoom', label: 'Zoomen' }, { type: 'separator' }, { role: 'front', label: 'Alle nach vorne bringen' }] }
  ]) : null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.once('ready-to-show', () => win.show());
  // Start hat geklappt -> dieses Update gilt als gut (siehe boot.js)
  win.webContents.once('did-finish-load', () => { if (global.hqBoot) global.hqBoot.started(); });

  // Links aus der Vorschau im normalen Browser öffnen
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^(https?:|mailto:)/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); if (/^(https?:|mailto:)/i.test(url)) shell.openExternal(url); }
  });

  const sendMax = () => { if (win) win.webContents.send('win:maximized', NATIVE ? win.isMaximized() : fakeMax); };
  win.on('maximize', sendMax);
  win.on('unmaximize', sendMax);
}

function toggleMax() {
  if (!win) return;
  if (NATIVE) { win.isMaximized() ? win.unmaximize() : win.maximize(); return; }
  // Transparente Fenster: eigenes Maximieren auf die Arbeitsfläche
  if (fakeMax) {
    if (normalBounds) win.setBounds(normalBounds);
    fakeMax = false;
  } else {
    normalBounds = win.getBounds();
    const d = screen.getDisplayMatching(normalBounds);
    win.setBounds(d.workArea);
    fakeMax = true;
  }
  win.webContents.send('win:maximized', fakeMax);
}

ipcMain.on('win:info', (e) => { e.returnValue = { nativeFrame: NATIVE, platform: process.platform }; });
ipcMain.on('win:min', () => win && win.minimize());
ipcMain.on('win:toggleMax', toggleMax);
ipcMain.on('win:close', () => win && win.close());
ipcMain.on('open-external', (e, url) => { if (/^(https?:|mailto:)/i.test(String(url))) shell.openExternal(url); });
ipcMain.on('win:resizeStart', () => {
  if (!win || NATIVE || fakeMax) return;
  clearInterval(resizeTimer);
  const start = screen.getCursorScreenPoint();
  const b = win.getBounds();
  resizeTimer = setInterval(() => {
    if (!win) return clearInterval(resizeTimer);
    const p = screen.getCursorScreenPoint();
    win.setBounds({ x: b.x, y: b.y, width: Math.max(1000, b.width + p.x - start.x), height: Math.max(640, b.height + p.y - start.y) });
  }, 16);
});
ipcMain.on('win:resizeStop', () => { clearInterval(resizeTimer); resizeTimer = null; });

app.whenReady().then(() => { fsx.register(ipcMain, { app, dialog, shell, getWin: () => win }); updater.register(ipcMain); createWindow(); });
app.on('window-all-closed', () => app.quit());
