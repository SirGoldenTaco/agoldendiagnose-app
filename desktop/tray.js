/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* "Minimize to the system tray", "Close to the system tray" and "Start with Windows" (Linux: "Start when I sign in"):
 * three switches, the same in every app, all off until you turn them on. Apps that have their own start switch pass
 * noStart and show only the first two.
 * Start with Windows: one entry in Windows' own list of programs that start when you sign in (the same list as Task
 * Manager → Startup apps); on Linux one small file in ~/.config/autostart. It opens the app hidden (in the tray if
 * one of the tray switches is on, otherwise minimized). Turning it off removes the entry.
 * On: the minimize button / the X hides the window next to the clock instead of the taskbar / instead of quitting.
 * Ask before quitting: the X (when it doesn't close to the tray) and Quit (from the tray icon) ask "Quit <app>?"
 * first. Off at first. Apps with their own question (noAsk) don't show it.
 * The choice is kept in tray.json beside the app's other data. Apps that already have a tray icon reuse it. */
const { app, Tray, Menu, nativeImage, ipcMain } = require("electron");
const fs = require("fs"), path = require("path");
const tr = (s, ...v) => { try { return require("./i18n-main").t(s, ...v); } catch { return s.replace(/\{(\d)\}/g, (m, n) => v[n - 1]); } };

const LNX = process.platform === "linux";
let beforeQuit = null, noStart = false;      // an app can ask "really quit?": return false to stay
let ask = false, askDefault = false, noAsk = false, asked = false;
let on = false, closeOn = false, closeDefault = false, quitting = false, own = null, win = null, appTray = () => null, name = "", appManaged = false;
const file = () => path.join(app.getPath("userData"), "tray.json");
function load() { let j = {}; try { j = JSON.parse(fs.readFileSync(file(), "utf8")) || {}; } catch {} on = !!j.min; closeOn = j.close === undefined ? closeDefault : !!j.close; ask = j.ask === undefined ? askDefault : !!j.ask; }
function save() { try { fs.mkdirSync(path.dirname(file()), { recursive: true }); fs.writeFileSync(file(), JSON.stringify({ min: on, close: closeOn, ask })); } catch {} }
/* "Quit <app>?" when Ask before quitting is on: true to go on. The question is the app's own pop-up (agdialog.js), which
   answers later: the first call says "not yet" (the quit stops) and asks; a Yes then quits for real, and that quit
   doesn't ask again. */
let asking = false;
function okToQuit() {
  if (!ask || noAsk || asked) return true;
  if (asking) return false;
  asking = true;
  const parent = win && !win.isDestroyed() && win.isVisible() ? win : null;
  require("./agdialog").box(parent, { type: "question", title: name, message: tr("Quit {1}?", name), detail: tr("Settings → Ask before quitting turns this question off."), checkboxLabel: tr("Don't ask again"), buttons: [tr("Quit"), tr("Cancel")], defaultId: 0, cancelId: 1 })
    .then((r) => { asking = false; if (r.response === 0) { if (r.checkboxChecked) { ask = false; save(); } asked = true; app.quit(); } }).catch(() => { asking = false; });
  return false;
}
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
      own.setContextMenu(Menu.buildFromTemplate([{ label: tr("Show {1}", name), click: show }, { type: "separator" }, { label: tr("Quit"), click: () => { if (beforeQuit && !beforeQuit("tray")) return; if (!okToQuit()) return; quitting = true; try { own.destroy(); } catch {} own = null; app.quit(); } }]));
    } catch { own = null; }
  }
}

/* ---- starting when you sign in */
const startExe = () => LNX ? require("./self").appimage() : (require("./self").portable() || (app.isPackaged ? process.execPath : ""));
const autoFile = () => { const f = startExe(); return f ? path.join(process.env.XDG_CONFIG_HOME || path.join(require("os").homedir(), ".config"), "autostart", path.basename(f).replace(/\.appimage$/i, "").replace(/[^\w.-]/g, "") + ".desktop") : ""; };
function getStart() {
  try {
    if (!startExe()) return false;
    if (LNX) return fs.existsSync(autoFile());
    return !!app.getLoginItemSettings({ path: startExe(), args: ["--hidden"] }).openAtLogin;
  } catch { return false; }
}
function setStart(want, moved) {
  const exe = moved || startExe(); if (!exe) return;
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
const A1 = "Ask before quitting", A2 = "the X (when it doesn't close to the tray) and Quit ask first";
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1) + ".";
const ROW = {
  toggle: `<label class="toggle"><input type="checkbox" data-k="min"> ${M1} <span class="dim">(${M2})</span></label><label class="toggle"><input type="checkbox" data-k="close"> ${C1} <span class="dim">(${C2})</span></label><label class="toggle" data-ask><input type="checkbox" data-k="ask"> ${A1} <span class="dim">(${A2})</span></label><label class="toggle" data-start><input type="checkbox" data-k="start"> ${S1} <span class="dim">(${S2})</span></label>`,
  card: `<div class="card"><div class="sec" style="margin-top:0">Window</div><label class="toggle"><input type="checkbox" data-k="min"> ${M1} <span class="dim">(${M2})</span></label><label class="toggle"><input type="checkbox" data-k="close"> ${C1} <span class="dim">(${C2})</span></label><label class="toggle" data-ask><input type="checkbox" data-k="ask"> ${A1} <span class="dim">(${A2})</span></label><label class="toggle" data-start><input type="checkbox" data-k="start"> ${S1} <span class="dim">(${S2})</span></label></div>`,
  sw: `<div class="sw"><div class="t">${M1}<small>${cap(M2)}</small></div><label class="tg"><input type="checkbox" data-k="min"><i></i></label></div><div class="sw"><div class="t">${C1}<small>${cap(C2)}</small></div><label class="tg"><input type="checkbox" data-k="close"><i></i></label></div><div class="sw" data-ask><div class="t">${A1}<small>${cap(A2)}</small></div><label class="tg"><input type="checkbox" data-k="ask"><i></i></label></div><div class="sw" data-start><div class="t">${S1}<small>${cap(S2)}</small></div><label class="tg"><input type="checkbox" data-k="start"><i></i></label></div>`,
  swb: `<div class="sw"><div class="t"><b>${M1}</b><small>${cap(M2)}</small></div><label class="tg"><input type="checkbox" data-k="min"><i></i></label></div><div class="sw"><div class="t"><b>${C1}</b><small>${cap(C2)}</small></div><label class="tg"><input type="checkbox" data-k="close"><i></i></label></div><div class="sw" data-ask><div class="t"><b>${A1}</b><small>${cap(A2)}</small></div><label class="tg"><input type="checkbox" data-k="ask"><i></i></label></div><div class="sw" data-start><div class="t"><b>${S1}</b><small>${cap(S2)}</small></div><label class="tg"><input type="checkbox" data-k="start"><i></i></label></div>`,
  row: `<div class="row"><label><input type="checkbox" data-k="min">${M1} (${M2})</label></div><div class="row"><label><input type="checkbox" data-k="close">${C1} (${C2})</label></div><div class="row" data-ask><label><input type="checkbox" data-k="ask">${A1} (${A2})</label></div><div class="row" data-start><label><input type="checkbox" data-k="start">${S1} (${S2})</label></div>`,
  plain: `<label style="display:flex;align-items:center;gap:8px;margin:8px 0 4px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="min" style="accent-color:#e3b341"> ${M1}</label><label style="display:flex;align-items:center;gap:8px;margin:4px 0 8px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="close" style="accent-color:#e3b341"> ${C1}</label><label data-ask style="display:flex;align-items:center;gap:8px;margin:4px 0 8px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="ask" style="accent-color:#e3b341"> ${A1}</label><label data-start style="display:flex;align-items:center;gap:8px;margin:4px 0 8px;font-size:13px;opacity:.85;cursor:pointer"><input type="checkbox" data-k="start" style="accent-color:#e3b341"> ${S1}</label>`,
  /* for an app in English and French: the words come from the page's own language (data-en / data-fr) */
  bilingual: `<label class="check"><input type="checkbox" data-k="min"><span><span data-en="Minimize to the system tray" data-fr="Réduire dans la zone de notification"></span><small><span data-en="The minimize button hides the window next to the clock." data-fr="Le bouton Réduire cache la fenêtre à côté de l'horloge."></span></small></span></label><label class="check"><input type="checkbox" data-k="close"><span><span data-en="Close to the system tray" data-fr="Fermer dans la zone de notification"></span><small><span data-en="The X hides the window instead of quitting; quit from the icon next to the clock." data-fr="Le X cache la fenêtre au lieu de quitter; quittez à partir de l'icône à côté de l'horloge."></span></small></span></label><label class="check" data-ask><input type="checkbox" data-k="ask"><span><span data-en="Ask before quitting" data-fr="Demander avant de quitter"></span><small><span data-en="The X (when it doesn't close to the tray) and Quit ask first." data-fr="Le X (quand il ne ferme pas dans la zone de notification) et Quitter demandent d'abord."></span></small></span></label><label class="check" data-start><input type="checkbox" data-k="start"><span><span data-en="${S1}" data-fr="${LNX ? "Démarrer à l'ouverture de session" : "Démarrer avec Windows"}"></span><small><span data-en="${cap(S2)}" data-fr="S'ouvre caché à l'ouverture de session : dans la zone de notification si un des choix ci-dessus est activé, sinon réduit."></span></small></span></label>`,
};
ROW.tax = ROW.bilingual;      // the name it had before
/* "Where files are saved" (savedir.js), in the same look as the switches above it */
const FOLDER_T = "Where files are saved", FOLDER_BTNS = `<button type="button" class="ghost small" data-f="pick">Change…</button><button type="button" class="ghost small" data-f="open">Open</button><button type="button" class="ghost small" data-f="reset">Use the default</button>`;
const FOLDER = {
  plain: `<div style="margin:8px 0;font-size:13px"><div style="opacity:.85">${FOLDER_T}</div><div data-f="path" style="opacity:.6;word-break:break-all;margin:2px 0 6px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div><div data-f="msg" style="opacity:.75;margin-top:4px"></div></div>`,
  card: `<div class="card"><div class="sec" style="margin-top:0">${FOLDER_T}</div><div data-f="path" class="dim" style="word-break:break-all;margin:4px 0 8px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div><div data-f="msg" class="dim" style="margin-top:6px"></div></div>`,
  sw: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t">${FOLDER_T}<small data-f="path" style="word-break:break-all"></small><small data-f="msg"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div></div>`,
  swb: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t"><b>${FOLDER_T}</b><small data-f="path" style="word-break:break-all"></small><small data-f="msg"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${FOLDER_BTNS}</div></div>`,
};
FOLDER.toggle = FOLDER.row = FOLDER.bilingual = FOLDER.tax = FOLDER.plain;
/* "This app's folder": C:\Users\<you>\aGolden\<app>, where it keeps everything, with Open (built copies on Windows / Linux) */
const APPDIR_T = "This app's folder", APPDIR_BTN = `<button type="button" class="ghost small" data-d="open">Open</button>`;
const APPDIR = {
  plain: `<div style="margin:8px 0;font-size:13px"><div style="opacity:.85">${APPDIR_T}</div><div data-d="path" style="opacity:.6;word-break:break-all;margin:2px 0 6px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPDIR_BTN}</div></div>`,
  card: `<div class="card"><div class="sec" style="margin-top:0">${APPDIR_T}</div><div data-d="path" class="dim" style="word-break:break-all;margin:4px 0 8px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPDIR_BTN}</div></div>`,
  sw: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t">${APPDIR_T}<small data-d="path" style="word-break:break-all"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPDIR_BTN}</div></div>`,
  swb: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t"><b>${APPDIR_T}</b><small data-d="path" style="word-break:break-all"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPDIR_BTN}</div></div>`,
};
APPDIR.toggle = APPDIR.row = APPDIR.bilingual = APPDIR.tax = APPDIR.plain;
/* "Where the app is" (owner, queue Q037): the .exe (AppImage) itself, with Show and Move… (built copies only) */
const APPEXE_T = "Where the app is", APPEXE_BTN = `<button type="button" class="ghost small" data-e="show">Show</button><button type="button" class="ghost small" data-e="move">Move…</button>`;
const APPEXE = {
  plain: `<div style="margin:8px 0;font-size:13px"><div style="opacity:.85">${APPEXE_T}</div><div data-e="path" style="opacity:.6;word-break:break-all;margin:2px 0 6px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPEXE_BTN}</div><div data-e="msg" style="opacity:.75"></div></div>`,
  card: `<div class="card"><div class="sec" style="margin-top:0">${APPEXE_T}</div><div data-e="path" class="dim" style="word-break:break-all;margin:4px 0 8px"></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPEXE_BTN}</div><div data-e="msg" class="dim"></div></div>`,
  sw: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t">${APPEXE_T}<small data-e="path" style="word-break:break-all"></small><small data-e="msg"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPEXE_BTN}</div></div>`,
  swb: `<div class="sw" style="flex-wrap:wrap;gap:8px"><div class="t"><b>${APPEXE_T}</b><small data-e="path" style="word-break:break-all"></small><small data-e="msg"></small></div><div style="display:flex;gap:6px;flex-wrap:wrap">${APPEXE_BTN}</div></div>`,
};
APPEXE.toggle = APPEXE.row = APPEXE.bilingual = APPEXE.tax = APPEXE.plain;
// Runs in the app's page: puts the switch into its settings, and puts it back if the page redraws them.
function pageScript(ui) {
  return "(" + function (html, spots, folderHtml, noStart, noAsk, appdirHtml, appexeHtml) {
    if (!window.trayOpt || window.__trayUi) return; window.__trayUi = 1;
    var state = { min: false, close: false, start: false, ask: false };
    // every copy of the switches on the page shows what's really set (a page that redraws its Settings gets a new copy)
    function paintAll() { var all = document.querySelectorAll("#trayRow input[data-k]"); for (var i = 0; i < all.length; i++) all[i].checked = !!state[all[i].getAttribute("data-k")]; }
    function make() {
      var d = document.createElement("div"); d.id = "trayRow"; d.style.display = "contents"; d.innerHTML = html;
      if (noStart) [].forEach.call(d.querySelectorAll("[data-start]"), function (x) { x.remove(); });
      if (noAsk) [].forEach.call(d.querySelectorAll("[data-ask]"), function (x) { x.remove(); });
      var all = d.querySelectorAll("input");
      var paint = function () { for (var i = 0; i < all.length; i++) all[i].checked = !!state[all[i].getAttribute("data-k")]; };
      for (var i = 0; i < all.length; i++) (function (c) { c.onchange = function () { var k = c.getAttribute("data-k"), p = {}; p[k] = c.checked; state[k] = c.checked; window.trayOpt(p).then(function (v) { state = v; paintAll(); }); }; })(all[i]);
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
      paint(); var spot = document.getElementById("agFolderSpot");      // an app can give it its own place (e.g. under a Saving heading)
      if (spot) spot.appendChild(d); else t.insertAdjacentElement("afterend", d);
    }
    var appdir = "";            // where this app is installed (a built copy), shown under the switches with Open
    function appdirRow() {
      if (!appdir || document.getElementById("agAppDirRow")) return;
      var t = document.getElementById("agFolderRow") || document.getElementById("trayRow"); if (!t) return;
      var d = document.createElement("div"); d.id = "agAppDirRow"; d.style.display = "contents"; d.innerHTML = appdirHtml;
      d.querySelector('[data-d="path"]').textContent = appdir;
      d.querySelector('[data-d="open"]').onclick = function () { window.trayOpt({ __x: "appdir", v: "open" }); };
      t.insertAdjacentElement("afterend", d);
      appexeRow();
    }
    var appexe = "";            // the .exe / AppImage itself, with Show and Move…
    function appexeRow() {
      if (!appexe || document.getElementById("agAppExeRow")) return;
      var t = document.getElementById("agAppDirRow") || document.getElementById("agFolderRow") || document.getElementById("trayRow"); if (!t) return;
      var d = document.createElement("div"); d.id = "agAppExeRow"; d.style.display = "contents"; d.innerHTML = appexeHtml;
      var q = function (k) { return d.querySelector('[data-e="' + k + '"]'); };
      q("path").textContent = appexe;
      q("show").onclick = function () { window.trayOpt({ __x: "appexe", v: "show" }); };
      q("move").onclick = function () { var b = q("move"); b.disabled = true; q("msg").textContent = "";
        window.trayOpt({ __x: "appexe", v: "move" }).then(function (r) { b.disabled = false; if (r && r.msg) q("msg").textContent = r.msg; }, function () { b.disabled = false; }); };
      t.insertAdjacentElement("afterend", d);
    }
    function place() {
      if (document.getElementById("trayRow")) { folderRow(); appdirRow(); return appexeRow(); }
      for (var i = 0; i < spots.length; i++) {
        var a = document.querySelector(spots[i][0]); if (!a) continue;
        var how = spots[i][1], r = make();
        if (how === "append") a.appendChild(r);
        else if (how.indexOf("after:") === 0) { var p = a.closest(how.slice(6)); (p || a).insertAdjacentElement("afterend", r); }
        else a.insertAdjacentElement("afterend", r);
        folderRow(); appdirRow(); return appexeRow();
      }
    }
    window.trayOpt().then(function (v) { state = v; place(); new MutationObserver(place).observe(document.body, { childList: true, subtree: true }); });
    window.trayOpt({ __x: "folder", v: "get" }).then(function (r) { if (r && r.dir) { folder = r; var a = document.getElementById("agAppDirRow"); if (a) a.remove(); folderRow(); appdirRow(); } }, function () {});
    window.trayOpt({ __x: "appdir", v: "get" }).then(function (r) { if (r && r.dir) { appdir = r.dir; appdirRow(); } }, function () {});
    window.trayOpt({ __x: "appexe", v: "get" }).then(function (r) { if (r && r.file) { appexe = r.file; appexeRow(); } }, function () {});
  } + ")(" + JSON.stringify(ROW[ui.row] || ROW.plain) + "," + JSON.stringify(ui.spots) + "," + JSON.stringify(FOLDER[ui.row] || FOLDER.plain) + "," + JSON.stringify(noStart || !startExe()) + "," + JSON.stringify(noAsk) + "," + JSON.stringify(APPDIR[ui.row] || APPDIR.plain) + "," + JSON.stringify(APPEXE[ui.row] || APPEXE.plain) + ")";
}

/* Other shared files add their own requests on this same channel (so no app's preload has to change):
 * extend("folder", async (value, sender) => answer) answers window.trayOpt({ __x: "folder", v: value }). */
const EXT = {};
exports.extend = (key, fn) => { EXT[key] = fn; };
EXT.win = (v, sender) => { try { return require("./frame").act(v, sender); } catch { return null; } };      // the app's own window frame (frame.js); an app without it keeps Windows' bar
// "This app's folder": C:\Users\<you>\aGolden\<app> (~/aGolden/<app>), where it keeps everything (Settings, Files, bin),
// wherever its .exe / AppImage sits; none while it isn't built
function appDir() {
  try { if (!app.isPackaged || (process.platform !== "win32" && process.platform !== "linux")) return "";
    const d = require("./home").dir(); fs.mkdirSync(d, { recursive: true }); return d; } catch { return ""; }
}
EXT.appdir = async (v) => {
  const d = appDir(); if (!d) return { dir: "" };
  if (v !== "open" && exeSame(path.dirname(startExe() || path.join(d, "x")), d)) return { dir: "" };      // the program is in this very folder: "Where the app is" shows it already (owner 12-25: "these 2 seem redundant")
  if (v === "open") { try { await require("electron").shell.openPath(d); } catch {} }
  return { dir: d };
};
/* "Where the app is" (owner, queue Q037): Show opens its folder with it selected; Move… asks for a folder, copies the
   .exe (AppImage) there, moves "Start with Windows" and its shortcuts (Desktop, Start menu, taskbar) to the new file,
   and restarts from there; the new copy deletes the old file once it runs. The app's settings and files stay in
   C:\Users\<you>\aGolden\<app>: nothing else moves. */
const exeSame = (a, b) => path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase();
function shortcutsTo(oldF, newF) {          // Windows: the user's own shortcuts that start the old file now start the new one
  if (LNX) return 0;
  const { shell } = require("electron"), ad = process.env.APPDATA || "", n = { v: 0 };
  const dirs = [path.join(ad, "Microsoft", "Windows", "Start Menu", "Programs"), path.join(ad, "Microsoft", "Internet Explorer", "Quick Launch", "User Pinned", "TaskBar")];
  try { dirs.unshift(app.getPath("desktop")); } catch {}
  const walk = (d, depth) => { let es = []; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    for (const e of es) { const f = path.join(d, e.name);
      if (e.isDirectory()) { if (depth < 2) walk(f, depth + 1); continue; }
      if (!/\.lnk$/i.test(e.name)) continue;
      try { const l = shell.readShortcutLink(f); if (!l.target || !exeSame(l.target, oldF)) continue;
        shell.writeShortcutLink(f, "update", Object.assign({ target: newF }, l.cwd && exeSame(l.cwd, path.dirname(oldF)) ? { cwd: path.dirname(newF) } : {})); n.v++; } catch {} } };
  for (const d of dirs) walk(d, 0);
  return n.v;
}
EXT.appexe = async (v, sender) => {
  const f = app.isPackaged ? startExe() : ""; if (!f) return { file: "" };
  const { shell, dialog, BrowserWindow } = require("electron");
  if (v === "show") { shell.showItemInFolder(f); return { file: f }; }
  if (v !== "move") return { file: f };
  const w = (sender && BrowserWindow.fromWebContents(sender)) || win || undefined;
  const pick = await dialog.showOpenDialog(w, { title: tr("Move {1} to a folder", name), defaultPath: path.dirname(f), properties: ["openDirectory", "createDirectory"] });
  if (pick.canceled || !pick.filePaths[0]) return { file: f };
  const to = path.join(pick.filePaths[0], path.basename(f));
  if (exeSame(to, f)) return { file: f, msg: tr("It's already in that folder.") };
  const box = (o) => require("./agdialog").box(w, Object.assign({ type: "question", title: name, noLink: true, defaultId: 0, cancelId: 1 }, o));
  const r = await box({ message: tr("Move {1} to this folder?", name), detail: tr("From:") + "\n" + f + "\n" + tr("To:") + "\n" + to + "\n\n" + tr("{1} restarts from there. \"Start with Windows\" and its shortcuts follow it, and this copy is deleted once the new one runs. Its settings and files stay where they are.", name) + (fs.existsSync(to) ? "\n\n" + tr("A file with that name is already there: it is replaced.") : ""), buttons: [tr("Move it"), tr("Cancel")] });
  if (r.response !== 0) return { file: f };
  try { await fs.promises.copyFile(f, to + ".agmove"); await fs.promises.rename(to + ".agmove", to); if (LNX) fs.chmodSync(to, 0o755); }
  catch (e) { try { fs.unlinkSync(to + ".agmove"); } catch {} return { file: f, msg: tr("Couldn't copy it there: {1}", e.code === "EPERM" || e.code === "EACCES" ? tr("that folder needs administrator rights, pick one of your own") : e.message) }; }
  if (getStart()) setStart(true, to);         // the sign-in entry now starts the new file (same entry, new path)
  try { shortcutsTo(f, to); } catch {}
  app.relaunch({ execPath: to, args: ["--ag-moved-from=" + f, "--ag-wait-pid=" + process.pid] });
  quitting = true; setTimeout(() => app.exit(0), 300);
  return { file: to, msg: tr("Restarting from the new folder…") };
};
// the new copy, started by Move…: deletes the old file once that copy has closed (a minute at most), only when it's an
// older copy of this same file (same name), never this one
app.whenReady().then(() => {
  const a = process.argv.find((x) => /^--ag-moved-from=/.test(x)); if (!a) return;
  const old = a.slice("--ag-moved-from=".length), me = startExe();
  if (!old || !me || exeSame(old, me) || path.basename(old).toLowerCase() !== path.basename(me).toLowerCase()) return;
  let n = 0; const t = setInterval(() => { try { fs.unlinkSync(old); } catch (e) { if (e.code !== "ENOENT" && ++n < 30) return; } clearInterval(t); }, 2000);
});
/* The start setup's "Bring settings from another aGolden app": each app keeps its look (theme, language, the aGoldenHub
   bar, and its Window switches) in <app>\Settings\look.json; "list" reads the other aGolden apps' ones on this computer.
   Only those folders are read, and nothing leaves the computer. */
EXT.look = async (v) => {
  let H; try { H = require("./home"); } catch { return v === "list" ? [] : null; }
  let base = "", me = ""; try { base = H.base(); me = path.basename(H.dir()); } catch { return v === "list" ? [] : null; }
  if (v === "list") {
    const out = []; let all = []; try { all = fs.readdirSync(base); } catch {}
    for (const d of all) { if (d === me) continue; try { const j = JSON.parse(fs.readFileSync(path.join(base, d, "Settings", "look.json"), "utf8")); if (j && j.at) out.push(Object.assign({}, j, { app: d })); } catch {} }
    return out.sort((a, b) => b.at - a.at).slice(0, 12);
  }
  if (!v || typeof v !== "object") return null;
  const j = { name: String(v.name || me).slice(0, 60), theme: ["light", "dark", "amoled"].includes(v.theme) ? v.theme : undefined,
    lang: typeof v.lang === "string" && /^[A-Za-z-]{2,10}$/.test(v.lang) ? v.lang : undefined, hubbar: typeof v.hubbar === "boolean" ? v.hubbar : undefined,
    win: { min: on, close: closeOn, ask: ask && !noAsk } };
  const f = path.join(base, me, "Settings", "look.json");
  try { const old = JSON.parse(fs.readFileSync(f, "utf8")); delete old.at; if (JSON.stringify(old) === JSON.stringify(JSON.parse(JSON.stringify(j)))) return true; } catch {}
  try { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(Object.assign({}, j, { at: Date.now() }))); } catch { return false; }
  return true;
};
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
   tray icon by the program's path; the portable .exe unpacks to the same folder for every version (ag-afterpack.js), and any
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
  o = o || {}; placement(w); win = w; if (o.noStart) noStart = true; name = o.name || app.getName(); if (o.tray) { appTray = o.tray; appManaged = true; } if (o.closeDefault) closeDefault = true; if (o.beforeQuit) beforeQuit = o.beforeQuit; if (o.noAsk) noAsk = true; if (o.askDefault) askDefault = true;
  if (!wired) {
    wired = true; load();
    try { require("./danger").wire(exports); } catch {}
    try { require("./locallog").wire(exports); } catch {}      // Settings → Logs (when locallog.js sits next to this file)
    // the page's language (kit i18n.html): the tray menu and the app's own pop-ups follow it
    try { const L = require("./i18n-main"); exports.extend("lang", (v) => { let dir = ""; try { const u = new URL(win.webContents.getURL()); if (u.protocol === "file:") dir = path.dirname(decodeURIComponent(u.pathname.replace(/^\/([A-Za-z]:)/, "$1"))); } catch {} L.set(v, dir); if (own) { try { own.destroy(); } catch {} own = null; } try { sync(); } catch {} return { ok: true }; }); } catch {}      // Settings → Danger zone (when danger.js sits next to this file)
    [8000, 60000].forEach((ms) => setTimeout(() => { try { keepIconShown(); } catch {} }, ms));     // once its icon exists
    ipcMain.handle("tray-opt", (_e, v) => {
      if (v && typeof v === "object" && v.__x) return EXT[v.__x] ? EXT[v.__x](v.v, _e.sender) : null;
      if (v && typeof v === "object") { if (typeof v.min === "boolean") on = v.min; if (typeof v.close === "boolean") closeOn = v.close; if (typeof v.ask === "boolean") ask = v.ask; if (typeof v.start === "boolean" && !noStart) setStart(v.start); save(); sync(); }
      return { min: on, close: closeOn, ask: ask && !noAsk, start: !noStart && getStart() };
    });
    app.on("before-quit", () => { asked = true; quitting = true; if (own) { try { own.destroy(); } catch {} own = null; } });
  }
  sync();
  // started by "Start with Windows": open hidden (in the tray if there is one to bring it back from, else minimized)
  if (!noStart && process.argv.includes("--hidden")) {
    const tuck = () => { try { sync(true); if ((on || closeOn) && (appTray() || own)) w.hide(); else w.minimize(); } catch {} };
    if (w.isVisible()) setTimeout(tuck, 50); else w.once("show", () => setTimeout(tuck, 50));
  }
  if (appManaged) [1500, 5000, 15000].forEach((ms) => setTimeout(() => { try { sync(); } catch {} }, ms));      // and remove ours if theirs has appeared since
  w.on("minimize", () => { if (!on) return; sync(true); if (appTray() || own) w.hide(); });
  w.on("session-end", () => { asked = true; });       // Windows is shutting down or signing out: never ask
  // apps with their own rule for the X (ownClose) ask exports.close() and exports.okToQuit() themselves
  if (!o.ownClose) w.on("close", (e) => { if (quitting) return; if (!closeOn) { if (beforeQuit && !beforeQuit("window")) e.preventDefault(); else if (!okToQuit()) e.preventDefault(); return; } sync(true); if (appTray() || own) { e.preventDefault(); w.hide(); } });
  if (o.ui) w.webContents.on("did-finish-load", () => { w.webContents.executeJavaScript(pageScript(o.ui)).catch(() => {}); });
};
exports.appName = () => name || app.getName();
exports.tip = (t) => { try { const tr0 = own || appTray(); if (tr0 && !tr0.isDestroyed()) tr0.setToolTip(t ? String(t).slice(0, 120) : (name || app.getName())); } catch {} };      // the tray icon's tooltip (a timer app shows the time left there)
exports.unstart = () => { if (!noStart) { try { setStart(false); } catch {} } };      // the Danger zone: before a reset or uninstall
exports.on = () => on;
exports.okToQuit = okToQuit;      // apps with their own X rule or their own tray menu: ask before they quit (true: go on)
exports.close = () => { if (closeOn) sync(true); return closeOn && !!(appTray() || own); };
exports.placement = placement;      // for an app's other windows: placement(win, "editor.json")
