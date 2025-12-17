import { app, BrowserWindow, ipcMain, shell } from 'electron';
import * as path from 'path';
import * as url from 'url';
import { desktopWindow } from './electron/window.js';

const __dirname = import.meta.dirname;

const isDev = !app.isPackaged;

async function createWindow() {
  // Create the browser window.
  const windowOptions: Electron.BrowserWindowConstructorOptions = {
    width: 800,
    height: 400,
    show: false
  };

  desktopWindow.init(new BrowserWindow(windowOptions));

  desktopWindow.window.on('ready-to-show', () => {
    desktopWindow.window.show();
  });

  if (!isDev) {
    desktopWindow.window.loadURL(
      url.format({
        pathname: path.join(__dirname, 'index.html'),
        protocol: 'file:',
        slashes: true
      })
    );
  } else {
    // Local angular server for dev only
    desktopWindow.window.loadURL('http://localhost:4333');
  }

  /* Whenever the render process attempts to open a url in a new window,
   * instead open in default browser.
   */
  desktopWindow.window.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Emitted when the window is closed.
  desktopWindow.window.on('closed', () => {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    desktopWindow.destroyWindow();
  });
}

function setupApp() {
  app.on('second-instance', () => {
    // Bring window back into focus
    if (desktopWindow.window.isMinimizable()) {
      desktopWindow.window.restore();
    }
    desktopWindow.window.focus();
  });

  // This method will be called when Electron has finished
  // initialization and is ready to create browser windows.
  // Some APIs can only be used after this event occurs.
  app.on('ready', createWindow);

  // Quit when all windows are closed.
  app.on('window-all-closed', () => {
    // On macOS it is common for applications and their menu bar
    // to stay active until the user quits explicitly with Cmd + Q
    if (process.platform === 'darwin') {
      app.quit();
    }
  });

  app.on('activate', () => {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (desktopWindow.window === null) {
      createWindow();
    }
  });

  // Emitted before the application starts closing its windows.
  app.on('before-quit', function () {
    // Do any shutdown here needed
  });

  ipcMain.on('window/focus', (event, arg) => {
    if (arg === 'main') {
      desktopWindow.window.focus();
    }
  });
}

const lock = app.requestSingleInstanceLock();

if (!lock) {
  // This isn't the primary instance
  app.quit();
} else {
  // This is the primary instance
  setupApp();
}
