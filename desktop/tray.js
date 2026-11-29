/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* "Minimize to the system tray", "Close to the system tray" and "Start with Windows" (Linux: "Start when I sign in"):
 * three switches, the same in every app, all off until you turn them on. Apps that have their own start switch pass
 * noStart and show only the first two.
 * Start with Windows: one entry in Windows' own list of programs that start when you sign in (the same list as Task
 * Manager → Startup apps); on Linux one small file in ~/.config/autostart. It opens the app hidden (in the tray if
 * one of the tray switches is on, otherwise minimized). Turning it off removes the entry.
 * On: the minimize button / the X hides the window next to the clock instead of the taskbar / instead of quitting.
 * The choice is kept in tray.json beside the app's other data. Apps that already have a tray icon reuse it. */
const { app, Tray, Menu, nativeImage, ipcMain } = require("electron");
const fs = require("fs"), path = require("path");

const LNX = process.platform === "linux";
let beforeQuit = null, noStart = false;      // an app can ask "really quit?": return false to stay
let on = false, closeOn = false, closeDefault = false, quitting = false, own = null, win = null, appTray = () => null, name = "", appManaged = false;
const file = () => path.join(app.getPath("userData"), "tray.json");
function load() { let j = {}; try { j = JSON.parse(fs.readFileSync(file(), "utf8")) || {}; } catch {} on = !!j.min; closeOn = j.close === undefined ? closeDefault : !!j.close; }
function save() { try { fs.mkdirSync(path.dirname(file()), { recursive: true }); fs.writeFileSync(file(), JSON.stringify({ min: on, close: closeOn })); } catch {} }
function show() { if (!win || win.isDestroyed()) return; if (win.isMinimized()) win.restore(); win.show(); win.focus(); }
// An app that has its own tray icon makes it a moment after its window: this one must never be added beside it.
// For those apps an icon is only made here as a last resort, at the moment the window is about to be hidden with no icon to bring it back.
function sync(lastResort) {
  const theirs = appTray();
  const want = on || closeOn;
  if (own && (theirs || !want)) { try { own.destroy(); } catch {} own = null; }
  if (want && !theirs && !own && (!appManaged || lastResort)) {
    try {
      own = new Tray(nativeImage.createFromPath(path.join(__dirname, "icon.png")).resize({ width: 16, height: 16 }));
      own.setToolTip(name);
      own.on("click", show);
      own.setContextMenu(Menu.buildFromTemplate([{ label: "Show " + name, click: show }, { type: "separator" }, { label: "Quit", click: () => { if (beforeQuit && !beforeQuit("tray")) return; quitting = true; try { own.destroy(); } catch {} own = null; app.quit(); } }]));
    } catch { own = null; }
  }
}

/* ---- starting when you sign in */
const startExe = () => LNX ? (process.env.APPIMAGE || "") : (process.env.PORTABLE_EXECUTABLE_FILE || (app.isPackaged ? process.execPath : ""));
const autoFile = () => { const f = startExe(); return f ? path.join(process.env.XDG_CONFIG_HOME || path.join(require("os").homedir(), ".config"), "autostart", path.basename(f).replace(/\.appimage$/i, "").replace(/[^\w.-]/g, "") + ".desktop") : ""; };
function getStart() {
  try {
    if (!startExe()) return false;
    if (LNX) return fs.existsSync(autoFile());
    return !!app.getLoginItemSettings({ path: startExe(), args: ["--hidden"] }).openAtLogin;
  } catch { return false; }
}
function setStart(want) {
  const exe = startExe(); if (!exe) return;
  try {
    if (LNX) {
      const f = autoFile();
      if (!want) { try { fs.unlinkSync(f); } catch {} return; }
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, ["[Desktop Entry]", "Type=Application", "Name=" + name, 'Exec="' + exe.replace(/(["`$\\])/g, "\\$1") + '" --hidden', "Terminal=false", "X-GNOME-Autostart-enabled=true", ""].join("\n"));
    } else app.setLoginItemSettings({ openAtLogin: !!want, path: exe, args: ["--hidden"] });
  } catch {}
}
const S1 = LNX ? "Start when I sign in" : "Start with Windows", S2 = "opens hidden when you sign in: in the tray if one of the tray switches is on, otherwise minimized";
const M1 = "Minimize to the system tray", M2 = "the minimize button hides the window next to the clock", C1 = "Close to the system tray", C2 = "the X hides the window instead of quitting; quit from the icon next to the clock";
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1) + ".";
const ROW = {
  toggle: `<label class="toggle"><input type="checkbox" data-k="min"> ${M1} <span class="dim">(${M2})</span></label><label class="toggle"><input type="checkbox" data-k="close"> ${C1} <span class="dim">(${C2})</span></label><label class="toggle" data-start><input type="checkbox" data-k="start"> ${S1} <span class="dim">(${S2})</span></label>`,
  card: `<div class="card"><b>Window</b><label class="toggle"><input type="checkbox" data-k="min"> ${M1} <span class="dim">(${M2})</span></label><label class="toggle"><input type="checkbox" data-k="close"> ${C1} <span class="dim">(${C2})</span></label><label class="toggle" data-start><input type="checkbox" data-k="start"> ${S1} <span class="dim">(${S2})</span></label></div>`,
  sw: `<div class="sw"><div class="t">${M1}<small>${cap(M2)}</small></div><label class="tg"><input type="checkbox" data-k="min"><i></i></label></div><div class="sw"><div class="t">${C1}<small>${cap(C2)}</small></div><label class="tg"><input type="checkbox" data-k="close"><i></i></label></div><div class="sw" data-start><div class="t">${S1}<small>${cap(S2)}</small></div><label class="tg"><input type="checkbox" data-k="start"><i></i></label></div>`,
  swb: `<div class="sw"><div class="t"><b>${M1}</b><small>${cap(M2)}</small></div><label class="tg"><input type="checkbox" data-k="min"><i></i></label></div><div class="sw"><div class="t"><b>${C1}</b><small>${cap(C2)}</small></div><label class="tg"><input type="checkbox" data-k="close"><i></i></label></div><div class="sw" data-start><div class="t"><b>${S1}</b><small>${cap(S2)}</small></div><label class="tg"><input type="checkbox" data-k="start"><i></i></label></div>`,
  row: `<div class="row"><label><input type="checkbox" data-k="min">${M1} (${M2})</label></div><div class="row"><label><input type="checkbox" data-k="close">${C1} (${C2})</label></div><div class="row" data-start><label><input type="checkbox" data-k="start">${S1} (${S2})</label></div>`,
  plain: `<label style="display:flex;align-items:center;gap:8px;margin:8px 0 4px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="min" style="accent-color:#e3b341"> ${M1}</label><label style="display:flex;align-items:center;gap:8px;margin:4px 0 8px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="close" style="accent-color:#e3b341"> ${C1}</label><label data-start style="display:flex;align-items:center;gap:8px;margin:4px 0 8px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="start" style="accent-color:#e3b341"> ${S1}</label>`,
  /* for an app in English and French: the words come from the page's own language (data-en / data-fr) */
  bilingual: `<label class="check"><input type="checkbox" data-k="min"><span><span data-en="Minimize to the system tray" data-fr="Réduire dans la zone de notification"></span><small><span data-en="The minimize button hides the window next to the clock." data-fr="Le bouton Réduire cache la fenêtre à côté de l'horloge."></span></small></span></label><label class="check"><input type="checkbox" data-k="close"><span><span data-en="Close to the system tray" data-fr="Fermer dans la zone de notification"></span><small><span data-en="The X hides the window instead of quitting; quit from the icon next to the clock." data-fr="Le X cache la fenêtre au lieu de quitter; quittez à partir de l'icône à côté de l'horloge."></span></small></span></label><label class="check" data-start><input type="checkbox" data-k="start"><span><span data-en="${S1}" data-fr="${LNX ? "Démarrer à l'ouverture de session" : "Démarrer avec Windows"}"></span><small><span data-en="${cap(S2)}" data-fr="S'ouvre caché à l'ouverture de session : dans la zone de notification si un des choix ci-dessus est activé, sinon réduit."></span></small></span></label>`,
};
ROW.tax = ROW.bilingual;      // the name it had before
/* "Where files are saved" (savedir.js), in the same look as the switches above it */
const FOLDER_T = "Where files are saved", FOLDER_BTNS = `<button type="button" class="ghost small" data-f="pick">Change…</button><button type="button" class="ghost small" data-f="open">Open</button><button type="button" class="ghost small" data-f="reset">Use the default</button>`;
const FOLDER = {
  plain: `<div style="margin:8px 0;font-size:13px"><div style="opacity:.85">${FOLDER_T}</div><div data-f="path" style="opacity:.6;word-break:break-all;margin:2px 0 6px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div><div data-f="msg" style="opacity:.75;margin-top:4px"></div></div>`,
  card: `<div class="card"><b>${FOLDER_T}</b><div data-f="path" class="dim" style="word-break:break-all;margin:4px 0 8px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div><div data-f="msg" class="dim" style="margin-top:6px"></div></div>`,
  sw: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t">${FOLDER_T}<small data-f="path" style="word-break:break-all"></small><small data-f="msg"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div></div>`,
  swb: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t"><b>${FOLDER_T}</b><small data-f="path" style="word-break:break-all"></small><small data-f="msg"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div></div>`,
};
FOLDER.toggle = FOLDER.row = FOLDER.bilingual = FOLDER.tax = FOLDER.plain;
// Runs in the app's page: puts the switch into its settings, and puts it back if the page redraws them.
function pageScript(ui) {
  return "(" + function (html, spots, folderHtml, noStart) {
    if (!window.trayOpt || window.__trayUi) return; window.__trayUi = 1;
    var state = { min: false, close: false, start: false };
    function make() {
      var d = document.createElement("div"); d.id = "trayRow"; d.style.display = "contents"; d.innerHTML = html;
      if (noStart) [].forEach.call(d.querySelectorAll("[data-start]"), function (x) { x.remove(); });
      var all = d.querySelectorAll("input");
      var paint = function () { for (var i = 0; i < all.length; i++) all[i].checked = !!state[all[i].getAttribute("data-k")]; };
      for (var i = 0; i < all.length; i++) (function (c) { c.onchange = function () { var p = {}; p[c.getAttribute("data-k")] = c.checked; window.trayOpt(p).then(function (v) { state = v; paint(); }); }; })(all[i]);
      paint(); return d;
    }
    var folder = null;          // { dir, custom } when this app keeps its files in a folder you can choose
    function folderRow() {
      if (!folder || document.getElementById("agFolderRow")) return;
      var t = document.getElementById("trayRow"); if (!t) return;
      var d = document.createElement("div"); d.id = "agFolderRow"; d.style.display = "contents"; d.innerHTML = folderHtml;
      var q = function (k) { return d.querySelector('[data-f="' + k + '"]'); };
      var paint = function (m) { q("path").textContent = folder.dir + (folder.custom ? "" : " (default)"); q("reset").hidden = !folder.custom; q("msg").textContent = m || ""; };
      [].forEach.call(d.querySelectorAll("button[data-f]"), function (b) {
        b.onclick = function () {
          b.disabled = true;
          window.trayOpt({ __x: "folder", v: b.getAttribute("data-f") }).then(function (r) {
            b.disabled = false; if (!r) return; folder = r;
            var m = r.moved ? "Moved " + r.moved + " item" + (r.moved > 1 ? "s" : "") + " to the new folder." : "";
            if (r.failed && r.failed.length) m += (m ? " " : "") + "Couldn't move: " + r.failed.slice(0, 5).join(", ") + (r.failed.length > 5 ? "…" : "") + " (open or in use?)";
            paint(m);
          }, function () { b.disabled = false; });
        };
      });
      paint(); t.insertAdjacentElement("afterend", d);
    }
    function place() {
      if (document.getElementById("trayRow")) return folderRow();
      for (var i = 0; i < spots.length; i++) {
        var a = document.querySelector(spots[i][0]); if (!a) continue;
        var how = spots[i][1], r = make();
        if (how === "append") a.appendChild(r);
        else if (how.indexOf("after:") === 0) { var p = a.closest(how.slice(6)); (p || a).insertAdjacentElement("afterend", r); }
        else a.insertAdjacentElement("afterend", r);
        return folderRow();
      }
    }
    window.trayOpt().then(function (v) { state = v; place(); new MutationObserver(place).observe(document.body, { childList: true, subtree: true }); });
    window.trayOpt({ __x: "folder", v: "get" }).then(function (r) { if (r && r.dir) { folder = r; folderRow(); } }, function () {});
  } + ")(" + JSON.stringify(ROW[ui.row] || ROW.plain) + "," + JSON.stringify(ui.spots) + "," + JSON.stringify(FOLDER[ui.row] || FOLDER.plain) + "," + JSON.stringify(noStart || !startExe()) + ")";
}

/* Other shared files add their own requests on this same channel (so no app's preload has to change):
 * extend("folder", async (value, sender) => answer) answers window.trayOpt({ __x: "folder", v: value }). */
const EXT = {};
exports.extend = (key, fn) => { EXT[key] = fn; };
let wired = false;
/* attach(window, { name, tray: () => the app's own tray icon or null, ui: { row, spots: [[selector, "append" | "after" | "after:<closest>"]] } }) */
/* Where the window was: reopening the app puts it back on the same monitor, at the same place and size (and maximized
   if it was). If that monitor isn't connected any more, the window opens where it normally would. Kept in window.json. */
const placed = new WeakSet();
function placement(w, fileName) {
  if (!w || placed.has(w)) return; placed.add(w);
  const { screen } = require("electron"), file = path.join(app.getPath("userData"), fileName || "window.json");
  let saved = null; try { saved = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { }
  try {
    if (saved && saved.b) {
      const ds = screen.getAllDisplays(), db = saved.db || {};
      const d = ds.find((x) => String(x.id) === String(saved.display) && (!db.width || (x.bounds.width === db.width && x.bounds.height === db.height)))
        || ds.find((x) => x.bounds.x === db.x && x.bounds.y === db.y && x.bounds.width === db.width && x.bounds.height === db.height);
      if (d) {
        const wa = d.workArea, b = saved.b, [mw, mh] = w.getMinimumSize();
        const width = Math.max(mw || 0, Math.min(b.width, wa.width)), height = Math.max(mh || 0, Math.min(b.height, wa.height));
        const x = Math.max(wa.x, Math.min(b.x, wa.x + wa.width - width)), y = Math.max(wa.y, Math.min(b.y, wa.y + wa.height - height));
        w.setBounds({ x, y, width, height });
        if (saved.max) { if (w.isVisible()) w.maximize(); else w.once("show", () => { try { w.maximize(); } catch (e) { } }); }
      }
    }
  } catch (e) { }
  let t = 0;
  const write = () => {
    try {
      if (w.isDestroyed() || w.isMinimized() || w.isFullScreen()) return;
      const max = w.isMaximized(), b = max ? w.getNormalBounds() : w.getBounds(), d = screen.getDisplayMatching(max ? w.getBounds() : b);
      fs.writeFileSync(file, JSON.stringify({ b, max, display: String(d.id), db: d.bounds }));
    } catch (e) { }
  };
  const later = () => { clearTimeout(t); t = setTimeout(write, 500); };
  for (const ev of ["move", "resize", "maximize", "unmaximize"]) w.on(ev, later);
  w.on("close", () => { clearTimeout(t); write(); });
}

/* Keeps this app's icon next to the clock instead of hidden under the ^ after an update. Windows remembers each
   tray icon by the program's path; the portable .exe now always unpacks to the same folder (unpackDirName), and any
   entry Windows still made for this program is set to "shown" (HKCU\Control Panel\NotifyIconSettings, IsPromoted). */
function keepIconShown() {
  if (process.platform !== "win32") return;
  const { execFile } = require("child_process");
  const tail = (path.basename(path.dirname(process.execPath)) + "\\" + path.basename(process.execPath)).toLowerCase();
  const root = "HKCU\\Control Panel\\NotifyIconSettings";
  execFile("reg.exe", ["query", root, "/s"], { windowsHide: true, maxBuffer: 8 * 1024 * 1024 }, (err, out) => {
    if (err || !out) return;
    let key = null, exe = "", promoted = null;
    const done = () => {
      if (key && exe.toLowerCase().endsWith(tail) && promoted !== 1)
        execFile("reg.exe", ["add", key, "/v", "IsPromoted", "/t", "REG_DWORD", "/d", "1", "/f"], { windowsHide: true }, () => {});
    };
    for (const line of String(out).split(/\r?\n/)) {
      if (/^HKEY_/i.test(line)) { done(); key = line.trim(); exe = ""; promoted = null; continue; }
      const m = /^\s+(\S+)\s+REG_\w+\s+(.*)$/.exec(line);
      if (!m) continue;
      if (m[1] === "ExecutablePath") exe = m[2].trim();
      if (m[1] === "IsPromoted") promoted = parseInt(m[2], 16);
    }
    done();
  });
}

exports.attach = function (w, o) {
  o = o || {}; placement(w); win = w; if (o.noStart) noStart = true; name = o.name || app.getName(); if (o.tray) { appTray = o.tray; appManaged = true; } if (o.closeDefault) closeDefault = true; if (o.beforeQuit) beforeQuit = o.beforeQuit;
  if (!wired) {
    wired = true; load();
    [8000, 60000].forEach((ms) => setTimeout(() => { try { keepIconShown(); } catch {} }, ms));     // once its icon exists
    ipcMain.handle("tray-opt", (_e, v) => {
      if (v && typeof v === "object" && v.__x) return EXT[v.__x] ? EXT[v.__x](v.v, _e.sender) : null;
      if (v && typeof v === "object") { if (typeof v.min === "boolean") on = v.min; if (typeof v.close === "boolean") closeOn = v.close; if (typeof v.start === "boolean" && !noStart) setStart(v.start); save(); sync(); }
      return { min: on, close: closeOn, start: !noStart && getStart() };
    });
    app.on("before-quit", () => { quitting = true; if (own) { try { own.destroy(); } catch {} own = null; } });
  }
  sync();
  // started by "Start with Windows": open hidden (in the tray if there is one to bring it back from, else minimized)
  if (!noStart && process.argv.includes("--hidden")) {
    const tuck = () => { try { sync(true); if ((on || closeOn) && (appTray() || own)) w.hide(); else w.minimize(); } catch {} };
    if (w.isVisible()) setTimeout(tuck, 50); else w.once("show", () => setTimeout(tuck, 50));
  }
  if (appManaged) [1500, 5000, 15000].forEach((ms) => setTimeout(() => { try { sync(); } catch {} }, ms));      // and remove ours if theirs has appeared since
  w.on("minimize", () => { if (!on) return; sync(true); if (appTray() || own) w.hide(); });
  // apps with their own rule for the X (ownClose) ask exports.close() themselves
  if (!o.ownClose) w.on("close", (e) => { if (quitting) return; if (!closeOn) { if (beforeQuit && !beforeQuit("window")) e.preventDefault(); return; } sync(true); if (appTray() || own) { e.preventDefault(); w.hide(); } });
  if (o.ui) w.webContents.on("did-finish-load", () => { w.webContents.executeJavaScript(pageScript(o.ui)).catch(() => {}); });
};
exports.on = () => on;
exports.close = () => { if (closeOn) sync(true); return closeOn && !!(appTray() || own); };
exports.placement = placement;      // for an app's other windows: placement(win, "editor.json")
