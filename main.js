"use strict";
/* Desktop-Hülle: lädt das Spiel aus dem Programmordner und sperrt jeden Netzzugriff. */
const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');

app.setAppUserModelId('de.rubbellostycoon.spiel');
if (!app.requestSingleInstanceLock()) app.quit();   // nur ein Fenster, sonst überschreiben sich Spielstände

let win = null;
function createWindow() {
  win = new BrowserWindow({
    width: 1366, height: 820, minWidth: 420, minHeight: 640,
    show: false, backgroundColor: '#24150c', title: 'Rubbellos-Tycoon',
    icon: path.join(__dirname, '..', 'app', 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e, url) => { if (url !== win.webContents.getURL()) e.preventDefault(); });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.on('close', () => win.webContents.session.flushStorageData());
  win.on('closed', () => { win = null; });
  win.loadFile(path.join(__dirname, '..', 'app', 'index.html'));
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  session.defaultSession.webRequest.onBeforeRequest(
    { urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] }, (_d, done) => done({ cancel: true }));
  session.defaultSession.setPermissionRequestHandler((_wc, permission, done) =>
    done(permission === 'fullscreen' || permission === 'clipboard-sanitized-write'));
  createWindow();
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
