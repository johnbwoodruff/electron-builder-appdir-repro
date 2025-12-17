import { BrowserWindow } from 'electron';

class WindowService {
  private _mainWindow: BrowserWindow;

  constructor() {}

  public init(win: BrowserWindow) {
    this._mainWindow = win;
  }

  public get window(): BrowserWindow {
    return this._mainWindow;
  }

  public destroyWindow() {
    this._mainWindow = null;
  }
}

export let desktopWindow = new WindowService();
