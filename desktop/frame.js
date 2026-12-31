/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* The app's own window frame (owner 12-29, mock-up "New window, menu and motion", pick A: the notch). Windows' title bar
 * is left out; the page draws the frame, the name, the menu and the three window buttons (kit/frame.html). Moving,
 * resizing, snapping to the screen's edges, the shadow and the round corners stay Windows' own.
 *   new BrowserWindow({ ...require("./frame").opts(), width: … })
 * The page asks through trayOpt({ __x: "win", v: "state" | "min" | "max" | "close" }) (tray.js); a page without the
 * frame part never asks, and a window made without opts() answers nothing, so the page then draws no frame. */
const { app, BrowserWindow } = require("electron");
const mine = new WeakSet(); let next = false;      // only the windows made with opts(): an app's other windows keep their own
app.on("browser-window-created", (e, w) => { if (next) { next = false; mine.add(w); } });
const winOf = (wc) => BrowserWindow.fromWebContents(wc) || BrowserWindow.getAllWindows().find((w) => !w.isDestroyed() && w.contentView && w.contentView.children.some((v) => v.webContents === wc)) || null;      // a tab that is a page of its own lies in the window as a view
module.exports = {
  opts() { next = true; return { titleBarStyle: "hidden" }; },
  act(v, sender) {
    const w = winOf(sender); if (!w || w.isDestroyed() || !mine.has(w)) return null;
    if (v === "min") w.minimize();
    else if (v === "max") { if (w.isFullScreen()) w.setFullScreen(false); else if (w.isMaximized()) w.unmaximize(); else w.maximize(); }
    else if (v === "close") { w.close(); return null; }
    return { frame: true, max: w.isMaximized(), full: w.isFullScreen(), canMax: w.isMaximizable(), canMin: w.isMinimizable() };
  },
};
