/* Shared file: kept the same in every app that uses it (one source, copied out to each).
 * Look check: the build opens the app hidden, goes through every tab at several window
 * sizes and at 100%, 150% and 200% text, and stops the build when a button is cut off, squeezed or pushed out of sight.
 * It also stops when a button's text can't be read on it (12-24): at the first size, every tab and the app's own question
 * pop-up in Dark, Light and AMOLED (less than 3:1 between the text and what's behind it; aGoldenSpecs' was gold on gold).
 *   electron lookcheck.js [report.txt]      (run from the app's desktop folder, after npm install)
 * Since 12-29 it also stops when the page shows through the top row while it scrolls (a card's gold edge over the
 * app's name), when a button in the top row moves the window instead of being pressed, and when a file of ours that the app
 * loads isn't in the build (an app then couldn't start).
 * Since 12-30 also every page and pop-up that covers the whole window (an editor, a viewer), opened as it lies in the page:
 * nothing of it may lie under the window buttons, and its own buttons can be pressed. LOOKCHECK_ONLY=layers checks only those and the next one.
 * And (12-30) every kind of message box is shown once with a sample text: at the bottom of the window it may not lie behind
 * the aGoldenHub bar (kit/hubbar.tpl.html).
 * Nothing shows on screen: every window stays hidden, no tray icon, no hotkeys, no pop-ups, no internet, no notices.
 * The app runs with its own empty home folder (LOOKCHECK_HOME, else a new folder in the temp folder), so it never
 * touches the real app's files or settings and never meets a copy that's already open.
 * A finding that's on purpose can be let through with a line in lookcheck-ok.txt next to this file (the report's text
 * between CUT and the brackets, e.g. "Save | text doesn't fit"). LOOKCHECK_SHOTS=<folder> also saves a picture of every
 * tab at every size. Exit code: 0 all fine, 1 something cut off, 2 couldn't check. */
const path = require("path"), fs = require("fs"), os = require("os"), Module = require("module");
/* lookcheck.json (optional, next to this file), every part optional:
     "storage": {"key": "value"}      put in the page's localStorage before it loads (e.g. a made-up sign-in token, so the
                                      check sees the app and not only its sign-in card; offline, the server calls just fail)
     "file": "lookcheck-sample.svg"   a small made-up sample; the check also opens it and checks the screen it opens, at
     "press": "#open"                 every size: the open dialog hands it over when this button is pressed,
     "input": "#pick"                 or it goes straight into this file box
     "tab": "Editor"                  the tab to be on first */
const DIR = __dirname, CONF = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, "lookcheck.json"), "utf8")); } catch (e) { return {}; } })(),
  OPEN = CONF.file && fs.existsSync(path.resolve(__dirname, CONF.file)) ? Object.assign({}, CONF, { path: path.resolve(__dirname, CONF.file) }) : null, REPORT = process.argv.find((a) => /\.txt$/i.test(a)) || path.join(DIR, "lookcheck-report.txt");
/* the made-up home folder: in the build job's own temp folder (the runner wipes it after the job); Electron keeps files open
   until it has exited, so removing it at the end can fail: leftovers older than 30 minutes go at the next start */
for (const t of new Set([os.tmpdir(), process.env.RUNNER_TEMP].filter(Boolean))) try { for (const n of fs.readdirSync(t)) if (/^aglook-/.test(n)) { const p = path.join(t, n); if (Date.now() - fs.statSync(p).mtimeMs > 30 * 60000) fs.rmSync(p, { recursive: true, force: true }); } } catch (e) { }
const HOME = process.env.LOOKCHECK_HOME || fs.mkdtempSync(path.join(process.env.RUNNER_TEMP || os.tmpdir(), "aglook-"));
const SIZES = [[1400, 900, 1], [1000, 800, 1], [800, 700, 1], [1100, 850, 1.5], [1000, 850, 2]];      // width, height, text size
const T0 = Date.now(), out = [], say = (s) => { try { process.stderr.write(s + "\n"); } catch (e) { } out.push(s); };      /* stderr: shows in the build log */
let done = false;
function finish(code, why) {
  if (done) return; done = true;
  if (why) say(why);
  for (const p of kids) try { if (p.exitCode === null && !p.killed) p.kill(); } catch (e) { }
  try { fs.writeFileSync(REPORT, out.join("\n") + "\n"); } catch (e) { }
  if (!process.env.LOOKCHECK_HOME) try { fs.rmSync(HOME, { recursive: true, force: true }); } catch (e) { }
  try { require("electron").app.exit(code); } catch (e) { process.exit(code); }
}

/* the app's own folders point into the empty home folder, before anything asks for them */
for (const k of ["USERPROFILE", "HOME", "APPDATA", "LOCALAPPDATA", "XDG_CONFIG_HOME"]) process.env[k] = path.join(HOME, k === "APPDATA" ? "AppData/Roaming" : k === "LOCALAPPDATA" ? "AppData/Local" : k === "XDG_CONFIG_HOME" ? ".config" : "");
for (const d of ["AppData/Roaming", "AppData/Local", ".config"]) fs.mkdirSync(path.join(HOME, d), { recursive: true });

/* Electron with nothing that shows or reaches out: hidden windows, no tray, no hotkeys, no dialogs, no notices */
let E = null, CP = null, busy = 0; const real = Module._load, kids = [];      // busy: the page's requests to the app not answered yet
/* nothing that changes Windows itself: no registry writes, scheduled tasks, services, firewall or system settings
   (reading is fine); every program the app starts is noted and stopped at the end */
const WRITES = /(^|[\\/])(reg(\.exe)?$)|schtasks|(^|[\\/])sc(\.exe)?$|netsh|setx|bcdedit|powercfg|icacls|takeown/i;
const blocked = (cmd, args) => { const c = String(cmd || ""), a = (Array.isArray(args) ? args : []).join(" ");
  if (/(^|[\\/])reg(\.exe)?$/i.test(c) || /^reg(\.exe)?\s/i.test(c)) return !/^\s*query\b/i.test(/^reg/i.test(c) && !a ? c.replace(/^reg(\.exe)?/i, "") : a);
  if (/(powershell|pwsh)(\.exe)?$/i.test(c) || /^(powershell|pwsh)/i.test(c)) return /(Set-|New-|Remove-|Register-|Unregister-|Start-Process|Stop-Process|Enable-|Disable-)/i.test(c + " " + a);
  return WRITES.test(c.split(/\s/)[0]); };
function guardCP(m) {
  const no = (name) => { const e = new Error("look check: " + name + " not run"); e.code = "ENOENT"; return e; };
  const keep = (p) => { if (p && p.pid) kids.push(p); return p; };
  const fake = () => { const { EventEmitter } = require("events"), p = new EventEmitter(); p.stdout = new EventEmitter(); p.stderr = new EventEmitter(); p.stdin = { write() { }, end() { } }; p.kill = () => true; p.pid = undefined; p.exitCode = 1; setTimeout(() => { if (p.listenerCount("error")) p.emit("error", no("program")); p.emit("exit", 1, null); p.emit("close", 1, null); }, 0); return p; };
  return Object.assign(Object.create(m), {
    spawn: (...x) => blocked(x[0], x[1]) ? fake() : keep(m.spawn(...x)),
    execFile: (...x) => { const [c, a, o, cb] = x; const f = [a, o, cb].find((x) => typeof x === "function"); if (blocked(c, a)) { if (f) setTimeout(() => f(no(c), "", ""), 0); return fake(); } return keep(m.execFile(...x)); },
    exec: (...x) => { const [c, o, cb] = x; const f = [o, cb].find((x) => typeof x === "function"); if (blocked(c, [])) { if (f) setTimeout(() => f(no(c), "", ""), 0); return fake(); } return keep(m.exec(...x)); },
    spawnSync: (...x) => blocked(x[0], x[1]) ? { status: 1, stdout: "", stderr: "", error: no(x[0]) } : m.spawnSync(...x),
    execFileSync: (...x) => { if (blocked(x[0], x[1])) throw no(x[0]); return m.execFileSync(...x); },
    execSync: (...x) => { if (blocked(x[0], [])) throw no(x[0]); return m.execSync(...x); },
    fork: (...x) => keep(m.fork(...x)),
  });
}
Module._load = function (req, parent) {
  if (/(^|[\\/])single(\.js)?$/.test(req) && parent && path.dirname(parent.filename) === DIR) return { claim: () => true, release() { } };
  const m = real.apply(this, arguments);
  if (req === "child_process" || req === "node:child_process") return CP || (CP = guardCP(m));
  if (req !== "electron" || !m.BrowserWindow) return m;
  if (E) return E;
  const BW = function (o) {
    const w = new m.BrowserWindow(Object.assign({}, o, { show: false, paintWhenInitiallyHidden: true, skipTaskbar: true }));
    for (const k of ["show", "showInactive", "focus", "maximize", "setFullScreen", "flashFrame", "moveTop"]) w[k] = () => { };
    return w;
  };
  Object.setPrototypeOf(BW, m.BrowserWindow); BW.prototype = m.BrowserWindow.prototype;
  for (const k of ["getAllWindows", "fromWebContents", "getFocusedWindow", "fromId", "fromBrowserView"]) if (m.BrowserWindow[k]) BW[k] = m.BrowserWindow[k].bind(m.BrowserWindow);
  const dialog = { showMessageBox: async () => ({ response: 1, checkboxChecked: false }), showMessageBoxSync: () => 1, showErrorBox: (t, c) => say("! the app showed an error: " + t + " " + c), showOpenDialog: async (...x) => { const o = x.find((v) => v && v.properties) || x[x.length - 1] || {}; return OPEN && !(o.properties || []).includes("openDirectory") ? { canceled: false, filePaths: [OPEN.path] } : { canceled: true, filePaths: [] }; }, showOpenDialogSync: (...x) => { const o = x.find((v) => v && v.properties) || x[x.length - 1] || {}; return OPEN && !(o.properties || []).includes("openDirectory") ? [OPEN.path] : undefined; }, showSaveDialog: async () => ({ canceled: true }), showSaveDialogSync: () => undefined };
  const Tray = function () { return new Proxy({}, { get: (t, k) => k === "isDestroyed" ? () => false : () => { } }); };
  const globalShortcut = { register: () => true, registerAll: () => true, unregister() { }, unregisterAll() { }, isRegistered: () => false };
  const Notification = function () { return { show() { }, on() { }, close() { } }; }; Notification.isSupported = () => false;
  const shell = Object.assign(Object.create(m.shell), { openExternal: async () => { }, openPath: async () => "", showItemInFolder() { }, beep() { } });
  const APP = new Proxy(m.app, { get: (t, k) => {      // no start-up entry, link handler, jump list or relaunch
    if (["setLoginItemSettings", "setAsDefaultProtocolClient", "removeAsDefaultProtocolClient", "setUserTasks", "setJumpList", "relaunch", "setAppUserModelId", "moveToApplicationsFolder"].includes(k)) return () => false;
    const v = t[k]; return typeof v === "function" ? v.bind(t) : v; } });
  const ipcMain = new Proxy(m.ipcMain, { get: (t, k) => (k === "handle" || k === "handleOnce") ? (ch, fn) => t[k](ch, async (...a) => { busy++; try { return await fn(...a); } finally { busy--; } })
    : typeof t[k] === "function" ? t[k].bind(t) : t[k] });
  E = new Proxy(m, { get: (t, k) => ({ BrowserWindow: BW, dialog, Tray, globalShortcut, Notification, shell, app: APP, ipcMain })[k] || t[k] });
  return E;
};
const { app, protocol, session } = require("electron");
process.on("uncaughtException", (e) => finish(2, "! the app stopped with an error: " + (e && e.stack || e)));
process.on("unhandledRejection", () => { });
setTimeout(() => finish(2, "! took too long (5 minutes)"), 300000);
try { app.disableHardwareAcceleration(); app.commandLine.appendSwitch("force-prefers-no-reduced-motion"); } catch (e) { }      // a builder with Windows' animations off would never see what they draw
for (const k of ["downloads", "documents", "desktop", "pictures", "videos", "music"]) try { app.setPath(k, path.join(HOME, k)); } catch (e) { }
app.whenReady().then(() => setTimeout(() => {      // after the app's own handlers (an app that serves its pages at http://localhost keeps doing so)
  const off = () => new Response("offline (look check)", { status: 503 });
  for (const s of ["https", "http", "ws", "wss"]) try { if (!protocol.isProtocolHandled(s)) protocol.handle(s, off); } catch (e) { }
  try { session.defaultSession.setPermissionRequestHandler((w, p, cb) => cb(false)); } catch (e) { }
}, 0));

/* what the page checks, in the app's own window */
const MEASURE = `(() => {
  const vis = (x) => { const r = x.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return false;
    for (let p = x; p && p.nodeType === 1; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0) return false; }
    const d = x.closest("dialog"); if (d && !d.open) return false;
    const f = x.closest("details"); if (f && !f.open && !x.closest("summary")) return false;      /* inside a folded section */
    for (let p = x; p && p.nodeType === 1; p = p.parentElement) if (getComputedStyle(p).contentVisibility === "hidden") return false;
    return true; };
  const name = (b) => (b.getAttribute("aria-label") || b.title || b.innerText || b.value || b.id || b.className || "?").replace(/\\s+/g, " ").trim().slice(0, 40);
  const found = []; const W = innerWidth;
  if (document.documentElement.scrollWidth > W + 2 && getComputedStyle(document.body).overflowX !== "hidden") { const who = (e) => { const p = !e.id && e.parentElement && e.parentElement.closest("[id]"); return e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\\s+/).slice(0, 2).join(".") : "") + (p ? " in #" + p.id : ""); };
    const wide = [...document.body.querySelectorAll("*")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > W + 2 && !(e.parentElement && e.parentElement.getBoundingClientRect().right > W + 2); });
    found.push(["(page)", "page is wider than the window (" + (document.documentElement.scrollWidth - W) + " px, by " + (wide.slice(0, 3).map(who).join(", ") || [...document.body.querySelectorAll("*")].filter((e) => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX === "visible" && e.clientWidth > 0).slice(-3).map(who).join(", ") || "?") + ")"]); }
  for (const b of document.querySelectorAll("button, input[type=button], input[type=submit], select, a.btn, .btn, [role=button]")) {
    if (!vis(b) || b.closest("#ag-hb")) continue;
    const r = b.getBoundingClientRect(), n = name(b);
    let scrolls = false, cut = "";
    for (let p = b.parentElement; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 2) { scrolls = true; break; }
      if (/(hidden|clip)/.test(s.overflowX)) { const q = p.getBoundingClientRect(); if (r.right > q.right + 2 || r.left < q.left - 2) { cut = "cut off at the side of its box"; break; } }
    }
    if (scrolls) continue;
    if (!cut && (r.right > W + 2 || r.left < -2)) cut = "goes past the window's edge";
    if (!cut && b.tagName !== "SELECT" && b.scrollWidth > b.clientWidth + 3 && b.clientWidth > 0) cut = "text doesn't fit (" + b.scrollWidth + " > " + b.clientWidth + " px)";
    if (!cut && r.width < 30 && (b.innerText || "").trim().length > 3) cut = "squeezed to " + Math.round(r.width) + " px";
    if (!cut && r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= W && r.width > 8 && r.height > 8) {      // something else lies over it (bars that stay put while scrolling don't count)
      let away = false;      // scrolled out of a box that scrolls: reachable, not covered
      for (let p = b.parentElement; p && p !== document.body; p = p.parentElement) { const ps = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(ps.overflowY + ps.overflowX)) { const q = p.getBoundingClientRect(); if (r.top < q.top - 1 || r.bottom > q.bottom + 1 || r.left < q.left - 1 || r.right > q.right + 1) { away = /(auto|scroll)/.test(ps.overflowY + ps.overflowX) || p.scrollHeight > p.clientHeight + 2 || p.scrollWidth > p.clientWidth + 2; if (!away) cut = "cut off by its box"; break; } } }      /* a box that holds more than it shows is scrolled by the app (timeline row names follow the rows) */
      if (!away && !cut) for (const [fx, fy] of [[.5, .5], [.2, .5], [.8, .5]]) {
        const h = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy);
        if (!h || h === b || b.contains(h) || h.contains(b)) continue;
        let pinned = false; for (let p = h; p && p.nodeType === 1; p = p.parentElement) { const ps = getComputedStyle(p).position, pr = p.getBoundingClientRect(); if (ps === "fixed" || ps === "sticky" || (ps === "absolute" && pr.width * pr.height > W * innerHeight * 0.25)) { pinned = true; break; }      /* a big screen laid over the page (a start screen) counts as a pop-up */ }
        if (!pinned) { cut = "covered by " + (h.tagName.toLowerCase() + (h.id ? "#" + h.id : "") + (typeof h.className === "string" && h.className.trim() ? "." + h.className.trim().split(/\\s+/)[0] : "")); break; }
      }
    }
    if (cut) found.push([n, cut]);
  }
  return found;
})()`;
/* buttons whose text is too close in colour to what lies behind it, in the theme that's on now. Left out: switched-off
   buttons, text without a letter or digit (icons), and what can't be worked out (a picture behind it, a filter over it) */
const READ = `(() => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx = cv.getContext("2d", { willReadFrequently: true }), memo = {};
  const col = (t) => { if (memo[t]) return memo[t]; cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = t; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return memo[t] = [d[0], d[1], d[2], d[3] / 255]; };
  const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
  const lum = (k) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(k[0]) + .7152 * f(k[1]) + .0722 * f(k[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const pp = document.createElement("div"); pp.style.cssText = "position:absolute;width:0;height:0;background-color:Canvas"; document.body.appendChild(pp); const paper = col(getComputedStyle(pp).backgroundColor); pp.remove();      /* a page without a colour of its own: the browser's (dark when the page says it's dark) */
  const behind = (e) => {      /* what can be behind it: one colour, or every colour of a gradient; null = can't tell */
    const lay = []; let base = [paper];
    for (let p = e; p && p.nodeType === 1; p = p.parentElement) { const s = getComputedStyle(p);
      if (s.filter !== "none" || s.mixBlendMode !== "normal" || /text/.test(s.webkitBackgroundClip || s.backgroundClip)) return null;
      if (s.backgroundImage !== "none") { if (/url\\(|image\\(/.test(s.backgroundImage)) return null; const g = (s.backgroundImage.match(/(rgba?|color|oklab|oklch|hsla?)\\([^()]*\\)|#[0-9a-f]{3,8}/gi) || []).map(col); if (!g.length) return null; lay.push(g); if (g.every((k) => k[3] > .99)) break; }
      const k = col(s.backgroundColor); if (k[3] > 0) lay.push([k]); if (k[3] > .99) break; }
    for (const g of lay.reverse()) base = g.flatMap((k) => base.map((b) => over(k, b))).slice(0, 64);
    return base; };
  const found = [], pop = document.getElementById("agpop");
  for (const b of (pop || document).querySelectorAll("button, input[type=button], input[type=submit], a.btn, .btn, [role=button]")) {
    if (b.disabled || b.getAttribute("aria-disabled") === "true" || b.closest("[inert], #ag-hb") || !b.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) continue;
    const r = b.getBoundingClientRect(); if (r.width < 8 || r.height < 8) continue;
    let fade = 1; for (let p = b; p && p.nodeType === 1; p = p.parentElement) fade *= +getComputedStyle(p).opacity; if (fade < .75) continue;      /* greyed out on purpose */
    const parts = []; if (b.tagName === "INPUT") parts.push([b, b.value]); else { const w = document.createTreeWalker(b, 4); let n; while ((n = w.nextNode())) if (n.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true })) parts.push([n.parentElement, n.data]); }
    let worst = 99, txt = "";
    for (const [e, t] of parts) { if (!/[\\p{L}\\p{N}]/u.test(t || "") || e.closest("svg, select, option")) continue; const s = getComputedStyle(e); if (parseFloat(s.fontSize) < 2) continue;
      const bg = behind(e); if (!bg) continue; const f = col(s.webkitTextFillColor || s.color); const q = Math.max(...bg.map((k) => ratio(over(f, k), k))); if (q < worst) { worst = q; txt = t; } }
    if (worst < 3) found.push([(txt.replace(/\\s+/g, " ").trim() || "?").slice(0, 40), worst.toFixed(1)]);
  }
  return found;
})()`;
/* the top row (kit/frame.html). GRAB: Windows moves the window wherever a "drag" part lies on top, in the page's own order; a
   button there can't be pressed (the open tab, 12-29). SPOTS: how far to scroll, and which button then lies half under the
   row with the mouse on it */
const GRAB = `(() => { const bar = document.getElementById("agname"); if (!bar || !document.documentElement.classList.contains("ag-fr")) return [];
  const L = []; for (const e of document.querySelectorAll("*")) { const s = getComputedStyle(e), m = s.getPropertyValue("app-region") || s.getPropertyValue("-webkit-app-region"); if (m !== "drag" && m !== "no-drag" || s.display === "none" || s.visibility === "hidden") continue; const r = e.getBoundingClientRect(); if (r.width && r.height) L.push([m === "drag", r]); }
  return [...document.querySelectorAll("#agname :is(button,a,input,select,[role=button]),#agwb button")].filter((b) => b.checkVisibility({ visibilityProperty: true })).map((b) => { const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; let d = false; for (const [k, q] of L) if (x >= q.left && x < q.right && y >= q.top && y < q.bottom) d = k;
    return d && r.width > 4 ? (b.getAttribute("aria-label") || b.title || b.innerText || b.id || "?").replace(/\\s+/g, " ").trim().slice(0, 40) : ""; }).filter(Boolean); })()`;
const SPOTS = `(() => { const e = document.scrollingElement, max = e.scrollHeight - e.clientHeight, h = window.agFrame && agFrame.h; if (!h || max < 30 || !document.documentElement.classList.contains("ag-fr") || document.querySelector("dialog:modal")) return null;
  const y0 = e.scrollTop, B = [...document.querySelectorAll("body button")].filter((b) => !b.disabled && !b.closest("#agname,#ag-hb") && b.checkVisibility({ visibilityProperty: true })).map((b) => { const r = b.getBoundingClientRect(); return { r, y: r.top + y0 - h + r.height * .35 }; }).filter((x) => x.r.height >= 24 && x.r.height <= 180 && x.r.width >= 8 && x.r.width < innerWidth * .7 && x.y > 1 && x.y <= max).sort((a, b) => b.r.height - a.r.height)[0];
  return { h: Math.floor(h) - 3, at: [Math.round(max / 2), max], on: B ? [Math.round(B.y), Math.round(B.r.left + B.r.width / 2), Math.round(h + B.r.height * .4)] : null }; })()`;
/* LAYERS: the pages and pop-ups over the whole window that lie closed in the page; OPENUP shows one (made up: nothing is
   loaded in it), PUTBACK closes it again. UNDER: what of the page lies under the window buttons, or moves the window when pressed */
const LAYERS = `(() => { const N = [...document.querySelectorAll("body *")].filter((e) => { if (/^(SCRIPT|STYLE|DIALOG)$/.test(e.tagName) || e.closest("#agname,#ag-hb,#ag-setup-o,#agus,#agcp")) return false; const c = getComputedStyle(e); return c.position === "fixed" && c.pointerEvents !== "none" && !(e.parentElement && e.parentElement.closest("[data-aglay]")) && (c.display === "none" || !e.checkVisibility({ visibilityProperty: true })) && (e.setAttribute("data-aglay", ""), true); });
  window.__agl = N; return N.map((e) => (e.id ? "#" + e.id : "." + String(e.className).trim().split(/\\s+/)[0]) || e.tagName); })()`;
const OPENUP = (i) => `(async () => { const e = __agl[${i}]; if (!e || !e.isConnected) return false; const up = []; for (let n = e; n && n !== document.body; n = n.parentElement) { up.push([n, n.getAttribute("style"), n.getAttribute("hidden")]); n.removeAttribute("hidden"); if (getComputedStyle(n).display === "none") n.style.setProperty("display", n === e ? "flex" : "block", "important"); if (getComputedStyle(n).visibility === "hidden") n.style.setProperty("visibility", "visible", "important"); if (getComputedStyle(n).opacity === "0") n.style.setProperty("opacity", "1", "important"); }
  window.__agu = up; const r = e.getBoundingClientRect(); if (!(r.top < 5 && r.width > innerWidth * .6 && r.height > 20 && e.querySelector("button,a,input,select"))) return false; for (let k = 0; k < 3; k++) { if (window.agFrame && agFrame.room) agFrame.room(); await new Promise((q) => setTimeout(q, 120)); } return e.checkVisibility({ visibilityProperty: true }); })()`;
const PUTBACK = `(() => { for (const [n, s, h] of window.__agu || []) { if (s == null) n.removeAttribute("style"); else n.setAttribute("style", s); if (h != null) n.setAttribute("hidden", h); } window.__agu = []; if (window.agFrame && agFrame.room) agFrame.room(); })()`;
const UNDER = `(() => { const W = [...document.querySelectorAll("#agwb button")]; if (!W.length || !document.documentElement.classList.contains("ag-fr") || document.querySelector("dialog:modal")) return []; const out = [], name = (b) => (b.getAttribute("aria-label") || b.title || b.innerText || b.placeholder || b.id || "?").replace(/\\s+/g, " ").trim().slice(0, 40);
  for (const b of document.querySelectorAll("button,a[href],input,select,textarea,[role=button]")) { if (b.closest("#agwb,#agname") || !b.checkVisibility({ visibilityProperty: true })) continue; const r = b.getBoundingClientRect(); if (r.width < 3 || r.height < 3) continue;
    for (const w of W) { const q = w.getBoundingClientRect(), x1 = Math.max(r.left, q.left), x2 = Math.min(r.right, q.right), y1 = Math.max(r.top, q.top), y2 = Math.min(r.bottom, q.bottom); if (x2 - x1 < 2 || y2 - y1 < 2) continue; const E = document.elementsFromPoint((x1 + x2) / 2, (y1 + y2) / 2).filter((e) => !e.closest("#agwb,#agfr,#agfrbg")); if (E[0] && (b === E[0] || b.contains(E[0]))) { out.push([name(b), "lies under the window buttons"]); break; } } }
  const o = document.querySelector("[data-agov]"); if (o) { const L = []; for (const e of document.querySelectorAll("*")) { const s = getComputedStyle(e), m = s.getPropertyValue("app-region") || s.getPropertyValue("-webkit-app-region"); if (m !== "drag" && m !== "no-drag" || s.display === "none" || s.visibility === "hidden") continue; const r = e.getBoundingClientRect(); if (r.width && r.height) L.push([m === "drag", r]); }
    for (const b of o.querySelectorAll("button,a[href],input,select,[role=button]")) { const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (r.width < 4 || !b.checkVisibility({ visibilityProperty: true })) continue; let d = false; for (const [k, q] of L) if (x >= q.left && x < q.right && y >= q.top && y < q.bottom) d = k; if (d) out.push([name(b), "can't be pressed: it moves the window"]); } }
  return out; })()`;
/* BEHIND: the messages at the bottom that would lie behind the aGoldenHub bar (its class is put on the page for a moment; a page
   without the bar has no room for it at the bottom: nothing to check). Same as in public-editions/rule1.js */
const BEHIND = `(() => { const D = document.documentElement, had = D.classList.contains("ag-hb-on"), bad = []; D.classList.add("ag-hb-on");
  try { if (parseFloat(getComputedStyle(document.body).paddingBottom) < 44) return [];
    for (const [id, cls] of [["toast", ""], ["aiToast", ""], ["", "toast"], ["", "agts-toast"]]) {
      const there = id && document.getElementById(id), e = there || document.createElement("div"), was = e.getAttribute("style"), html = e.innerHTML;
      if (!there) { if (id) e.id = id; else e.className = cls; document.body.appendChild(e); }
      try { e.textContent = "Sample message"; for (const [k, v] of [["display", "block"], ["transform", "none"], ["transition", "none"], ["animation", "none"], ["visibility", "visible"]]) e.style.setProperty(k, v, "important");
        const r = e.getBoundingClientRect(); if (getComputedStyle(e).position === "fixed" && r.height && r.top > innerHeight / 2 && r.bottom > innerHeight - 43.5) bad.push(["message " + (id ? "#" + id : "." + cls), "lies behind the aGoldenHub bar (" + Math.round(innerHeight - r.bottom) + " px from the bottom, the bar is 44)"]);
      } finally { if (!there) e.remove(); else { if (was == null) e.removeAttribute("style"); else e.setAttribute("style", was); e.innerHTML = html; } }
    }
    return bad; } finally { if (!had) D.classList.remove("ag-hb-on"); } })()`;
/* every file of ours that a packed file loads by its name is packed too */
function leftOut() {
  const b = (() => { try { return JSON.parse(fs.readFileSync(path.join(DIR, "package.json"), "utf8")).build; } catch (e) { return null; } })(); if (!b || !Array.isArray(b.files)) return [];
  const pats = [b.files, (b.win || {}).files, (b.linux || {}).files].flat().filter((x) => typeof x === "string")      /* a file only one system gets is in that system's own list */
    .map((x) => new RegExp("^" + x.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\/$/, "/**").replace(/\*\*\/\*|\*\*/g, "\0").replace(/\*/g, "[^/]*").replace(/\0/g, ".*") + "$")), packed = (f) => pats.some((r) => r.test(f)), miss = new Set();
  for (const f of fs.readdirSync(DIR)) { if (!/\.js$/.test(f) || !packed(f)) continue;
    for (const m of fs.readFileSync(path.join(DIR, f), "utf8").matchAll(/(?:require\(\s*["']\.\/|__dirname,\s*["'])([\w./-]+)["']/g)) { const c = [m[1], m[1] + ".js", m[1] + "/index.js"].find((x) => { try { return fs.statSync(path.join(DIR, x)).isFile(); } catch (e) { return false; } }); if (c && !/^lookcheck/.test(c) && !packed(c)) miss.add(c + " (loaded by " + f + ")"); } }
  return [...miss];
}
const TABS = (kind) => `(() => {      // "top": every tab-like button on the start page; "sub": ones that appeared inside the open page (Settings groups and the like)
  const vis = (x) => { const r = x.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(x).visibility !== "hidden" && !x.disabled; };
  const row = (b) => { const p = b.parentElement; return !!p && (p.tagName === "NAV" || /tab|nav/i.test(p.id + " " + p.className) || p.getAttribute("role") === "tablist"); };
  const top = window.__aglookTop || [];
  const all = [...document.querySelectorAll("#tabs button, #agTabs button, [role=tab], .ag-settab, button[data-tab], button[data-t], nav#nav > button, nav button")]
    .filter((b, i, a) => a.indexOf(b) === i && vis(b) && !b.closest("#ag-hb, #ag-bk, dialog") && (b.classList.contains("ag-settab") || b.getAttribute("role") === "tab" || row(b)))
    .filter((b) => "${kind}" === "top" || top.indexOf(b) < 0);
  window["${kind}" === "top" ? "__aglookTop" : "__aglookSub"] = all;
  return all.map((b) => (b.getAttribute("aria-label") || b.title || b.innerText || b.dataset.tab || b.dataset.t || "?").replace(/\\s+/g, " ").trim().slice(0, 30));
})()`;
const PRESS = (kind, i) => `(() => { if ("${kind}" === "top") for (let k = 0; k < 4; k++) { try { if (!(window.agBack && window.agBack())) break; } catch (e) { break; } }      // close what's open (Settings, an inner screen) first, like Esc
  const b = (window.${kind === "top" ? "__aglookTop" : "__aglookSub"} || [])[${i}]; if (b && b.isConnected) b.click(); })()`;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
/* wait until the page stops changing (nothing added, removed or rewritten for 500 ms), at most cap ms: what an app reads at
   start or when a tab opens (settings, lists from Windows) is drawn before the check measures */
const SETTLE = (cap) => `new Promise((res) => { let t, done = false; const end = () => { if (done) return; done = true; o.disconnect(); clearTimeout(t); clearTimeout(c); res(); };
  const o = new MutationObserver(() => { clearTimeout(t); t = setTimeout(end, 500); }); o.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  t = setTimeout(end, 500); const c = setTimeout(end, ${cap}); })`;
async function mainWindow() {
  for (let i = 0; i < 120; i++) {      // up to 60 s for the app's main window and its page
    const ws = require("electron").BrowserWindow.getAllWindows().filter((w) => !w.isDestroyed() && /^(file|app|agolden|http:\/\/(127\.0\.0\.1|localhost))/i.test(w.webContents.getURL()));
    ws.sort((a, b) => { const p = a.getBounds(), q = b.getBounds(); return q.width * q.height - p.width * p.height; });
    if (ws[0] && !ws[0].webContents.isLoading()) return ws[0];
    await wait(500);
  }
  return null;
}
async function load(w) { try { await new Promise((res) => { const t = setTimeout(res, 15000); w.webContents.once("did-finish-load", () => { clearTimeout(t); res(); }); w.webContents.reload(); }); } catch (e) { } await settle(w, 6000); }
/* the page has stopped changing and every request it made to the app is answered (Windows settings read with reg.exe, a
   helper that takes 3 s), at most cap ms */
async function settle(w, cap) { const end = Date.now() + cap; await wait(200);
  for (let i = 0; i < 3 && Date.now() < end; i++) { await w.webContents.executeJavaScript(SETTLE(Math.max(500, Math.min(1500, end - Date.now()))), true).catch(() => wait(700));      /* a page that never stops (an animation) waits 1.5 s, not the whole cap */
    if (!busy) break; while (busy && Date.now() < end) await wait(100); } }

async function check() {
  for (const c of [MEASURE, READ, TABS("top"), TABS("sub"), PRESS("top", 0), GRAB, SPOTS, LAYERS, OPENUP(0), PUTBACK, UNDER, BEHIND]) try { new Function(c); } catch (e) { return finish(2, "! the look check's own code doesn't parse: " + e.message); }      // never pass an app because the check itself broke
  const ok = new Set(); try { fs.readFileSync(path.join(DIR, "lookcheck-ok.txt"), "utf8").split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith("#")).forEach((s) => ok.add(s)); } catch (e) { }
  const w = await mainWindow(); if (!w) return finish(2, "! the app's window never opened");
  const errs = new Set(); w.webContents.on("console-message", (e) => { if (e && e.level === "error") errs.add(String(e.message).slice(0, 200)); });
  const SHOTS = process.env.LOOKCHECK_SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  try { w.setMinimumSize(300, 300); } catch (e) { }
  const js = (s) => w.webContents.executeJavaScript(s, true);
  await js(`try { localStorage.setItem("ag-setup-done", "1"); localStorage.setItem("agolden-motion", "off"); const s = ${JSON.stringify(CONF.storage || {})}; for (const k in s) localStorage.setItem(k, s[k]); } catch (e) {}`);
  await load(w); if (!(await js(`document.querySelectorAll("button, a, input").length`).catch(() => 0))) return finish(2, "! the page came up empty (no buttons at all): nothing to check");
  const lost = leftOut(); for (const f of lost) say("LEFT OUT of the build: " + f + ". Add it to \"files\" in desktop/package.json"); if (lost.length) return finish(1, "The built app couldn't load " + (lost.length > 1 ? "these files." : "this file."));
  const seen = new Map(), once = new Set(), layersSeen = new Set(); let tabsSeen = 0, subsSeen = 0, broken = "";
  for (const [W, H, T] of SIZES) {
    w.setContentSize(W, H); await js(`try { localStorage.setItem("agolden-textsize", "${T}"); } catch (e) {}`); await load(w);
    const at = W + "x" + H + (T === 1 ? "" : " at " + T * 100 + "% text");
    /* (12-20) a hit is measured a second time after the page settles again: only what is cut both times counts (Diagnose
       went red on 12-20 with five Games buttons "covered" once, fine on a rerun, and its update was held up 6 h) */
    const measure = async () => (await js(MEASURE).catch((e) => { broken = String(e && e.message || e); return []; })).map(([n, why]) => [n, why, n + " | " + why.replace(/ \(.*\)$/, "")]).filter((x) => !ok.has(x[2]));
    const look = async (tab) => { const first = await measure(); if (!first.length) return;
      await settle(w, 3000); await wait(300); const again = new Set((await measure()).map((x) => x[2]));
      for (const [n, why, key] of first) { if (!again.has(key)) { once.add(key + "   (on " + tab + " · at " + at + ")"); continue; }
        if (!seen.has(key)) seen.set(key, { tabs: new Set(), ats: new Set(), why }); seen.get(key).tabs.add(tab); seen.get(key).ats.add(at); } };
    /* the text on every button, in each theme (the first size only: colours don't change with the window) */
    const read = async (tab) => { if (W !== SIZES[0][0] || T !== 1) return;
      /* a hidden window doesn't play fades, so a colour could stay halfway between two themes: no fades here */
      await js(`(() => { if (document.getElementById("aglook-still")) return; const s = document.createElement("style"); s.id = "aglook-still"; s.textContent = "*,*::before,*::after{transition:none!important;animation:none!important}"; document.head.appendChild(s); })()`).catch(() => { });
      const was = await js(`window.agTheme ? agTheme.get() : ""`).catch(() => "");
      for (const th of was ? ["dark", "light", "amoled"] : [""]) {
        if (th) await js(`agTheme.set("${th}")`).catch(() => { }); await wait(60);
        const weak = async () => js(READ).catch((e) => { broken = String(e && e.message || e); return []; });
        const name = { dark: "Dark", light: "Light", amoled: "AMOLED" }[th] || "its colours", first = await weak(); if (!first.length) continue;
        await wait(700); const again = new Set((await weak()).map((x) => x[0]));      /* a colour still fading in isn't one */
        if (first.some((x) => again.has(x[0]) && !ok.has(x[0] + " | can't be read in " + name))) await shot("unreadable-" + th + "-" + tab);
        for (const [n, q] of first) { const key = n + " | can't be read in " + name; if (!again.has(n) || ok.has(key)) continue;
          if (!seen.has(key)) seen.set(key, { tabs: new Set(), ats: new Set(), why: "can't be read in " + name + " (" + q + ":1)" }); seen.get(key).tabs.add(tab); seen.get(key).ats.add(at); } }
      if (was) await js(`agTheme.set("${was}")`).catch(() => { }); await js(`(() => { const s = document.getElementById("aglook-still"); if (s) s.remove(); })()`).catch(() => { }); };
    const shot = async (name) => { if (SHOTS) try { fs.writeFileSync(path.join(SHOTS, (W + "x" + H + "-" + T * 100 + "-" + name).replace(/[^\w.-]+/g, "_").slice(0, 90) + ".png"), (await w.webContents.capturePage()).toPNG()); } catch (e) { } };
    /* the top row while the page scrolls (the first and the third size): its pixels stay the same */
    const topRow = async (tab) => { if (T !== 1 || W === SIZES[1][0]) return;
      const add = (key, why) => { if (ok.has(key)) return; if (!seen.has(key)) seen.set(key, { tabs: new Set(), ats: new Set(), why }); seen.get(key).tabs.add(tab); seen.get(key).ats.add(at); };
      const calm = (on) => js(on ? `(() => { const s = document.createElement("style"); s.id = "aglook-top"; s.textContent = "#agname,#agname *{pointer-events:none!important;animation:none!important;transition:none!important}#agsb{display:none!important}"; document.head.appendChild(s); window.__agm = window.agMotion && agMotion.get(); if (window.agMotion) agMotion.set("full"); })()`
        : `(() => { document.getElementById("aglook-top")?.remove(); if (window.agMotion) agMotion.set("off"); scrollTo({ top: 0, behavior: "instant" }); dispatchEvent(new Event("blur")); })()`).catch(() => { });
      const to = async (y, x, my) => { await js(`scrollTo({ top: ${y}, behavior: "instant" }); dispatchEvent(new PointerEvent("pointermove", { clientX: ${x}, clientY: ${my}, pointerType: "mouse" })); new Promise((r) => { setTimeout(r, 400); requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 60))); })`).catch(() => { }); };
      w.setContentSize(W, 430); await calm(true); await to(0, -500, -500); await wait(150);      /* low, so that there is something to scroll */
      for (const n of await js(GRAB).catch((e) => { broken = String(e && e.message || e); return []; })) add(n + " | can't be pressed: it moves the window", "can't be pressed: it moves the window");
      const S = await js(SPOTS).catch((e) => { broken = String(e && e.message || e); return null; }); if (!S) { await calm(false); w.setContentSize(W, H); return; }
      const strip = async () => (await w.webContents.capturePage({ x: 0, y: 0, width: W - 14, height: S.h })).toBitmap();
      let base = await strip(), worst = 0;
      const same = (a, b) => { let n = 0; for (let i = 0; i + 2 < a.length && i + 2 < b.length; i += 4) if (Math.abs(a[i] - b[i]) > 24 || Math.abs(a[i + 1] - b[i + 1]) > 24 || Math.abs(a[i + 2] - b[i + 2]) > 24) n++; return n; };
      for (const [y, x, my] of [...S.at.map((y) => [y, -500, -500]), ...(S.on ? [S.on] : [])]) { await to(y, x, my); let n = same(base, await strip());
        /* the row itself may still have been settling in the first picture (a busy build PC, 12-29): a new one, up to three times; what really shows through is there every time */
        for (let k = 0; k < 3 && n > 12; k++) { await to(0, -500, -500); await wait(400 * (k + 1)); base = await strip(); await to(y, x, my); await wait(200); n = same(base, await strip()); }
        if (n > 12) await shot("top-" + tab + "-" + y); worst = Math.max(worst, n > 12 ? n : 0); }
      await calm(false); w.setContentSize(W, H); await wait(60); if (worst) add("(top row) | the page shows through while it scrolls", "the page shows through while it scrolls (" + worst + " dots)"); };
    /* the window buttons over a page that covers the whole window */
    const under = async (tab) => { for (const [n, why] of await js(UNDER).catch((e) => { broken = String(e && e.message || e); return []; })) { const key = n + " | " + why; if (ok.has(key)) continue; if (!seen.has(key)) seen.set(key, { tabs: new Set(), ats: new Set(), why }); seen.get(key).tabs.add(tab); seen.get(key).ats.add(at); } };
    const behind = async () => { for (const [n, why] of await js(BEHIND).catch((e) => { broken = String(e && e.message || e); return []; })) { const key = n + " | " + why.replace(/ \(.*\)$/, ""); if (ok.has(key)) continue; if (!seen.has(key)) seen.set(key, { tabs: new Set(["any tab"]), ats: new Set(), why }); seen.get(key).ats.add(at); } };
    const layers = async () => { await behind(); const L = await js(LAYERS).catch((e) => { broken = String(e && e.message || e); return []; }); for (let i = 0; i < L.length; i++) { if (await js(OPENUP(i)).catch(() => false)) { layersSeen.add(L[i]); await under(L[i]); await shot("layer-" + L[i]); } await js(PUTBACK).catch(() => { }); } };
    if (process.env.LOOKCHECK_ONLY === "layers") { await layers(); continue; }
    const subDone = new Set();      /* an inner tab that shows under every tab (Settings groups) is checked once per size */
    const tabs = await js(TABS("top")).catch(() => []); tabsSeen = Math.max(tabsSeen, tabs.length);
    if (!tabs.length) { await look("(start)"); await read("(start)"); await shot("start"); await topRow("(start)"); }
    for (let i = 0; i < tabs.length; i++) {
      await js(PRESS("top", i)).catch(() => { }); await settle(w, 5000); await look(tabs[i]); await read(tabs[i]); await shot(i + "-" + tabs[i]); await topRow(tabs[i]);
      const subs = await js(TABS("sub")).catch(() => []); subsSeen += subs.length;
      for (let j = 0; j < subs.length; j++) { if (subDone.has(subs[j])) continue; subDone.add(subs[j]); await js(PRESS("sub", j)).catch(() => { }); await wait(400); await look(tabs[i] + " > " + subs[j]); await read(tabs[i] + " > " + subs[j]); await shot(i + "-" + j + "-" + tabs[i] + "-" + subs[j]); }
    }
    if (W === SIZES[0][0] && T === 1 && await js(`!!window.agConfirm && !document.getElementById("agpop") && (agConfirm("Look check", "Yes", "Cancel"), true)`).catch(() => false)) {
      await wait(200); await read("(question pop-up)"); await js(`(() => { const b = document.querySelector("#agpop .ghost") || document.querySelector("#agpop button"); if (b) b.click(); })()`).catch(() => { }); await wait(100); }
    await layers();
    if (OPEN) {      /* the screen a file opens (an editor with a video or drawing in it) */
      await load(w); const t = tabs.indexOf(OPEN.tab); if (t >= 0) { await js(PRESS("top", t)).catch(() => { }); await wait(700); }
      if (OPEN.input) await js(`(() => { const i = document.querySelector(${JSON.stringify(OPEN.input)}); if (!i) return; const b = Uint8Array.from(atob(${JSON.stringify(fs.readFileSync(OPEN.path).toString("base64"))}), (c) => c.charCodeAt(0)); const d = new DataTransfer(); d.items.add(new File([b], ${JSON.stringify(path.basename(OPEN.path))})); i.files = d.files; i.dispatchEvent(new Event("change", { bubbles: true })); })()`).catch(() => { });
      if (OPEN.press) await js(`(() => { const b = document.querySelector(${JSON.stringify(OPEN.press)}); if (b) b.click(); })()`).catch(() => { });
      await wait(3000); await look("(" + path.basename(OPEN.path) + " open)"); await under("(" + path.basename(OPEN.path) + " open)"); await read("(" + path.basename(OPEN.path) + " open)"); await shot("open-" + path.basename(OPEN.path));
    }
  }
  subsSeen = Math.round(subsSeen / SIZES.length);
  say("Look check: " + tabsSeen + " tabs and " + subsSeen + " inner tabs, " + SIZES.length + " sizes (" + SIZES.map(([W, H, T]) => W + "x" + H + (T === 1 ? "" : "@" + T * 100 + "%")).join(", ") + "), " + Math.round((Date.now() - T0) / 1000) + " s" + (OPEN ? ", with " + path.basename(OPEN.path) + " open" : "") + (layersSeen.size ? ", full pages: " + [...layersSeen].join(" ") : ""));
  for (const [key, v] of seen) { const d = (v.why.match(/ \((.*)\)$/) || [])[1];
    say("CUT  " + key + "   (" + (d ? d + " · " : "") + "on " + [...v.tabs].slice(0, 4).join(", ") + (v.tabs.size > 4 ? " +" + (v.tabs.size - 4) : "") + " · at " + [...v.ats].join(", ") + ")"); }
  for (const k of once) say("note cut once, fine on a second look (not counted): " + k);
  for (const m of errs) say("note page error: " + m);
  if (broken) return finish(2, "! the look check's own measuring failed: " + broken);
  finish(seen.size ? 1 : 0, seen.size ? seen.size + " cut off or unreadable. One that's on purpose: put its text between CUT and the brackets on a line of lookcheck-ok.txt" : "All buttons fit and can be read.");
}

/* start the app as it is, then check it */
app.whenReady().then(() => setTimeout(() => check().catch((e) => finish(2, "! " + (e && e.stack || e))), 3000));
try { require(path.join(DIR, "main.js")); } catch (e) { finish(2, "! main.js didn't start: " + (e && e.stack || e)); }
