/* Settings → Logs (queue Q044, 12-17). The app keeps a short list of its own errors ON THIS COMPUTER only
 * (nothing here sends anything anywhere), and "Export my logs" saves a copy with personal details taken out first: the
 * card says what was taken out (your user name, this computer's name, your home folder, email and internet addresses,
 * keys, the details of web addresses) and shows the copy before you save it.
 * What is kept: errors of the app itself (crashes, unhandled errors, console errors) and of its pages, a page or helper
 * that stopped, and one line per start (version, Windows / Linux version). File: <settings folder>\logs\errors.txt,
 * at most 512 KB, then it becomes errors-old.txt (one older file kept). Reset in the Danger zone empties it too.
 * Wired by tray.js on its own (the window.trayOpt channel, { __x: "logs", v }), like danger.js: copy this file next to
 * tray.js and add it to package.json's files. It starts keeping errors as soon as tray.js loads it. */
"use strict";
const { app, dialog, shell, clipboard, BrowserWindow } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os");
const MAX = 512 * 1024;
const dir = () => path.join(app.getPath("userData"), "logs");
const file = () => path.join(dir(), "errors.txt"), older = () => path.join(dir(), "errors-old.txt");
const stamp = () => { const d = new Date(), z = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds()); };

let last = "", same = 0;
function keep(line) {
  try {
    line = String(line).replace(/\r?\n/g, "\n    ").slice(0, 4000);
    if (line === last && ++same > 3) return;          // the same error over and over: kept 4 times, not thousands
    if (line !== last) { last = line; same = 0; }
    fs.mkdirSync(dir(), { recursive: true });
    try { if (fs.statSync(file()).size > MAX) { try { fs.rmSync(older(), { force: true }); } catch {} fs.renameSync(file(), older()); } } catch {}
    fs.appendFileSync(file(), stamp() + "  " + line + "\n");
  } catch {}
}
exports.keep = keep;

let started = false;
function start() {
  if (started) return; started = true;
  const text = (x) => (x && x.stack) || (x && typeof x === "object" ? (() => { try { return JSON.stringify(x); } catch { return String(x); } })() : String(x));
  process.on("uncaughtException", (e) => keep("[app] Crash: " + text(e)));
  process.on("unhandledRejection", (e) => keep("[app] Unhandled: " + text(e)));
  const ce = console.error.bind(console);
  console.error = (...a) => { try { keep("[app] " + a.map(text).join(" ")); } catch {} ce(...a); };
  // the pages' own errors (what they print as errors, uncaught ones included)
  const watch = (wc) => {
    if (!wc || wc.__agLogs) return; wc.__agLogs = true;
    wc.on("console-message", (ev, level, message, line, source) => {
      // only the app's own pages: a website it shows (an app that shows a music site, say) has errors of its own
      try { if (!/^(file|app|devtools):/i.test(wc.getURL()) && !/^https?:\/\/(127\.0\.0\.1|localhost)[:/]/i.test(wc.getURL())) return; } catch {}
      const lv = ev && ev.level !== undefined ? ev.level : level;
      if (!(lv === "error" || lv === 3)) return;
      const msg = ev && ev.message !== undefined ? ev.message : message, src = ev && ev.sourceId !== undefined ? ev.sourceId : source, ln = ev && ev.lineNumber !== undefined ? ev.lineNumber : line;
      // not an error: the browser's note that a layout watcher (ResizeObserver) waits for the next frame; a window being
      // resized or a page drawing itself prints it, and it counted as "5 errors" in a fresh app (12-18)
      if (/^ResizeObserver loop (completed with undelivered notifications|limit exceeded)/.test(String(msg))) return;
      keep("[page] " + msg + (src ? " (" + String(src).split(/[\\/]/).pop() + ":" + ln + ")" : ""));
    });
  };
  // the pages open already (tray.js loads this once the main window exists) and every one opened later
  try { require("electron").webContents.getAllWebContents().forEach(watch); } catch {}
  app.on("web-contents-created", (_e, wc) => watch(wc));
  app.on("render-process-gone", (_e, _w, d) => keep("[app] A page stopped: " + (d && d.reason) + " (code " + (d && d.exitCode) + ")"));
  app.on("child-process-gone", (_e, d) => { if (d && d.reason !== "clean-exit") keep("[app] A helper stopped: " + d.type + " " + d.reason + " (code " + d.exitCode + ")"); });
  const ver = (() => { try { return app.getVersion(); } catch { return "?"; } })();
  keep("[start] version " + ver + ", " + (process.platform === "win32" ? "Windows " : process.platform + " ") + os.release() + (app.isPackaged ? "" : " (run from source)"));
}

/* ---------------------------------------------------------------- personal details out */
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// every spelling of a folder in a log: C:\Users\<you>, C:/Users/<you>, doubled backslashes (JSON), file:///C:/Users/<you>, %20 for spaces
function spellings(p) {
  if (!p) return [];
  const b = p.replace(/[\\/]+$/, ""), f = b.replace(/\\/g, "/");
  return [...new Set([b, f, b.replace(/\\/g, "\\\\"), f.replace(/ /g, "%20")])].filter((x) => x.length > 3).sort((a, c) => c.length - a.length);
}
function scrub(text) {
  const kinds = []; let s = String(text);
  const swap = (re, to, what) => { let n = 0; s = s.replace(re, (...m) => { n++; return typeof to === "function" ? to(...m) : to; }); if (n) kinds.push({ what, n }); };
  const home = os.homedir(), user = (() => { try { return os.userInfo().username; } catch { return process.env.USERNAME || process.env.USER || ""; } })();
  const pc = os.hostname() || process.env.COMPUTERNAME || "";
  const homes = spellings(home);
  // your home folder becomes the sample one, "C:" + "Users" + "You" (Linux: home/You), with the same slashes as in the log
  const homeAs = (m) => { const sep = m.includes("/") ? "/" : m.includes("\\\\") ? "\\\\" : "\\"; return process.platform === "win32" ? ["C:", "Users", "You"].join(sep) : ["", "home", "You"].join("/"); };
  if (homes.length) swap(new RegExp(homes.map(esc).join("|"), "gi"), homeAs, "your home folder");
  // anyone else's home folder in a path (another account on this computer)
  swap(/([A-Za-z]:(?:\\\\|\\|\/)Users(?:\\\\|\\|\/))(?!You\b|Public\b|Default\b)([^\\/"'\s:*?<>|]+)/g, (_m, a) => a + "Someone", "other account names in folder paths");
  if (process.platform !== "win32") swap(/(\/home\/)(?!You\b)([^/"'\s]+)/g, (_m, a) => a + "Someone", "other account names in folder paths");
  if (user && user.length > 1) swap(new RegExp("(?<![\\p{L}\\p{N}_])" + esc(user) + "(?![\\p{L}\\p{N}_])", "giu"), "You", "your user name");
  if (pc && pc.length > 1) swap(new RegExp("(?<![\\p{L}\\p{N}_-])" + esc(pc) + "(?![\\p{L}\\p{N}_-])", "giu"), "PC", "this computer's name");
  swap(/\b(?:https?|wss?|ftp):\/\/[^\s"'<>\/@]+:[^\s"'<>\/@]+@/gi, (m) => m.replace(/\/\/[^@]+@/, "//"), "sign-ins written into web addresses");
  swap(/[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}/gu, "[email]", "email addresses");
  swap(/\b(?:https?|wss?|ftp):\/\/[^\s"'<>]*?\?[^\s"'<>#]+/gi, (m) => m.slice(0, m.indexOf("?")) + "?[removed]", "the details after ? in web addresses");
  swap(/\b(?!127\.0\.0\.1\b)(?!0\.0\.0\.0\b)(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}\b/g, "[internet address]", "internet addresses");
  swap(/\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b/g, "[network card id]", "network card ids");
  swap(/\bS-1-5-21(?:-\d+){3,4}\b/g, "[account id]", "Windows account ids");
  swap(/\b(?:Bearer|token|key|apikey|api_key|password|passwd|secret|auth)(\s*[=:]\s*|\s+)["']?[^\s"',;&]{6,}/gi, (m, sep) => m.slice(0, m.indexOf(sep) + sep.length) + "[removed]", "keys and passwords");
  swap(/(?<![\p{L}\p{N}_\/\\.-])(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{32,}(?![\p{L}\p{N}_\/\\.-])/gu, "[long code]", "long codes that could be keys");
  return { text: s, removed: kinds };
}
exports.scrub = scrub;

/* ---------------------------------------------------------------- the card (Settings → Logs) */
const read = () => { let t = ""; for (const f of [older(), file()]) try { t += fs.readFileSync(f, "utf8"); } catch {} return t; };
function info() {
  const t = read(), lines = t ? t.split("\n").filter((l) => /^\d{4}-/.test(l)) : [];
  const errs = lines.filter((l) => !/  \[start\] /.test(l));
  let size = 0; for (const f of [older(), file()]) try { size += fs.statSync(f).size; } catch {}
  return { ok: true, lines: lines.length, errors: errs.length, last: errs.length ? errs[errs.length - 1].slice(0, 19) : "", size, since: lines.length ? lines[0].slice(0, 10) : "" };
}
function header() {
  let v = "?"; try { v = app.getVersion(); } catch {}
  return app.getName() + " " + v + " — " + (process.platform === "win32" ? "Windows " : process.platform + " ") + os.release() + " " + process.arch + ", Electron " + process.versions.electron + "\nExported " + stamp() + ". Personal details were taken out before this copy was made.\n\n";
}
async function exportIt(sender) {
  const out = scrub(header() + read());
  const w = (sender && BrowserWindow.fromWebContents(sender)) || BrowserWindow.getFocusedWindow() || undefined;
  const d = new Date(), z = (n) => String(n).padStart(2, "0");
  const name = app.getName().replace(/[\\/:*?"<>|]/g, "") + " logs " + d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + ".txt";
  let where = os.homedir(); try { where = app.getPath("downloads"); } catch {}      // no Downloads folder known: the home folder
  const r = await dialog.showSaveDialog(w, { defaultPath: path.join(where, name), filters: [{ name: "Text", extensions: ["txt"] }] });
  if (r.canceled || !r.filePath) return { ok: false, cancelled: true };
  fs.writeFileSync(r.filePath, out.text.replace(/\n/g, process.platform === "win32" ? "\r\n" : "\n"), "utf8");
  return { ok: true, file: r.filePath, removed: out.removed };
}
function handle(v, sender) {
  const what = v && typeof v === "object" ? v.do : v;
  if (what === "info") return info();
  if (what === "preview") { const o = scrub(header() + read()); return { ok: true, text: o.text, removed: o.removed }; }
  if (what === "export") return exportIt(sender);
  if (what === "copy") { const o = scrub(header() + read()); clipboard.writeText(o.text); return { ok: true, removed: o.removed }; }
  if (what === "show") { const f = v && v.file; if (f && fs.existsSync(f)) shell.showItemInFolder(f); return { ok: true }; }
  if (what === "clear") { for (const f of [older(), file()]) try { fs.rmSync(f, { force: true }); } catch {} last = ""; return info(); }
  return null;
}
let wired = false;
exports.wire = (tray) => { start(); if (wired) return; wired = true; tray.extend("logs", (v, sender) => handle(v, sender)); };
exports.start = start;
