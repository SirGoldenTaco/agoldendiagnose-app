/* the Danger zone at the bottom of Settings (above Updates): "Reset the app", "Uninstall" and "Uninstall
 * and delete its settings", so an app can be removed without anything else installed.
 * Wired by tray.js on its own (the same window.trayOpt channel, no preload change): copy this file next to tray.js.
 * Each one is pressed 3 times on the page, then THIS file asks once more in a Windows/Linux pop-up, so nothing on the page
 * can do it by itself. What it can, the app removes itself; what only works once it has closed (its own .exe, its
 * settings folder in use) is done by one plain, visible command window after it quits. Uninstall deletes only the app's
 * own .exe (wherever it is) and its own install folder (%LOCALAPPDATA%\Programs\aGolden…), never any other folder.
 * An unzipped copy (a folder with the .exe and its files side by side): only the files on its own list
 * (resources\app-files.json, written at build time by ag-afterpack.js) that still have the same name, size and SHA-256 are deleted,
 * then its folders and the folder itself only if nothing else is left in them. Never a pattern. Files you saved with the app (Documents\<app> or the folder you picked) are never deleted here.
 *   require("./danger").addData(dir)   an extra folder the app keeps its own data in (reset / delete settings take it too) */
"use strict";
const { app, dialog, BrowserWindow } = require("electron");
const fs = require("fs"), path = require("path"), cp = require("child_process"), crypto = require("crypto");
const LNX = process.platform === "linux";
const extra = [];
exports.addData = (d) => { if (d && !extra.includes(d)) extra.push(d); };
// an app can say what else its settings folder holds (shown in the Uninstall pop-up, which keeps that folder)
const notes = []; exports.note = (t) => { if (t && !notes.includes(t)) notes.push(String(t)); };
// an app can undo what it changed outside its own folders (e.g. a Windows setting) before Reset or Uninstall goes ahead
const gone = []; exports.onGone = (fn) => { if (typeof fn === "function") gone.push(fn); };

const self = require("./self");          // this app's own file, checked (never one inherited from the app that opened it)
const exe = () => (LNX ? self.appimage() : self.portable() || (app.isPackaged ? process.execPath : ""));
const dataDirs = () => [app.getPath("userData")].concat(extra).filter((d) => { try { return fs.statSync(d).isDirectory(); } catch { return false; } });
const sh = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";      // a shell string

const t = (s, ...v) => { try { return require("./i18n-main").t(s, ...v); } catch { return s.replace(/\{(\d)\}/g, (m, n) => v[n - 1]); } };
function texts(name) {
  const W = !LNX, data = dataDirs().join("\n"), z = unzipped(exe()), file = exe() + zText(z);
  const gone = W ? t("It's also taken out of the Start menu and out of starting with Windows.") : t("It's also taken out of the app menu and out of starting when you sign in.");
  return {
    reset: { q: t("Reset {1}?", name), d: t("Every setting goes back to how it was on the first start, and what it keeps in its settings folder (sign-ins, lists, history) is deleted:") + "\n" + data + "\n\n" + t("Files you saved with it (in its Files folder, or the folder you picked) stay.") + " " + t("{1} closes and opens again.", name), y: t("Yes, reset it") },
    uninstall: { q: t("Uninstall {1}?", name), d: (W ? t("{1} closes and is deleted from this PC:", name) : t("{1} closes and is deleted from this computer:", name)) + "\n" + file + "\n\n" + gone + " " + t("Its settings stay in case you install it again.") + (notes.length ? " " + notes.join(" ") : "") + " " + t("Files you saved with it (in its Files folder, or the folder you picked) stay."), y: t("Yes, uninstall it") },
    uninstallAll: { q: t("Uninstall {1} and delete its settings?", name), d: (W ? t("{1} closes and is deleted from this PC:", name) : t("{1} closes and is deleted from this computer:", name)) + "\n" + file + "\n\n" + t("Its settings folder is deleted too:") + "\n" + data + "\n\n" + gone + " " + t("Files you saved with it (in its Files folder, or the folder you picked) stay."), y: t("Yes, uninstall and delete") },
  };
}

const ownFolder = (file) => {          // its own install folder (%LOCALAPPDATA%\Programs\aGolden…) — never Downloads, Desktop or any other folder
  if (LNX || !file) return "";
  const dir = path.dirname(file), progs = path.join(process.env.LOCALAPPDATA || "", "Programs");
  return path.dirname(dir).toLowerCase() === progs.toLowerCase() && /^agolden/i.test(path.basename(dir)) ? dir : "";
};
// An app in the shared aGolden folder (C:\aGolden\<app>\<app>.exe, put there by aGoldenHub): its folder also holds
// what you saved with it (Files), so it's never deleted with everything in it: after the exe goes, it's removed only if
// it's empty (plain rmdir).
const softFolder = (file) => { if (LNX || !file) return ""; const dir = path.dirname(file); return /^agolden$/i.test(path.basename(path.dirname(dir))) && /^agolden/i.test(path.basename(dir)) ? dir : ""; };
// An unzipped copy (Windows): the folder its .exe sits in, when it isn't a single-file (portable) or an installed copy.
// What it deletes comes ONLY from resources\app-files.json, written at build time by ag-afterpack.js: each file there is
// deleted only if it still has the same name, the same size AND the same SHA-256; anything else (a file that changed, a file not on the
// list, a list that's missing) stays and is named in the pop-up. Nothing is ever matched by a pattern.
const LIST = path.join("resources", "app-files.json");
const safeRel = (r) => typeof r === "string" && r && !path.isAbsolute(r) && !/^[a-z]:/i.test(r) && !r.split(/[\\/]+/).some((x) => x === ".." || x === ".");
function unzipped(file) {
  if (LNX || !file || self.portable() || !app.isPackaged || ownFolder(file)) return null;
  const dir = path.dirname(file), me = path.basename(file).toLowerCase();
  let m = null; try { m = JSON.parse(fs.readFileSync(path.join(dir, LIST), "utf8")); } catch {}
  if (!m || !Array.isArray(m.files) || String(m.exe || "").toLowerCase() !== me) {
    // no list of its own (or not this .exe's): only the .exe goes, as before; the rest of the folder stays
    let asar = false; try { asar = fs.statSync(path.join(dir, "resources", "app.asar")).isFile(); } catch {}
    return asar ? { dir, files: [], dirs: [], kept: [], noList: true } : null;
  }
  const files = [], kept = [];
  for (const e of m.files) {
    if (!Array.isArray(e) || !safeRel(e[0]) || !Number.isFinite(e[1])) continue;
    if (e[0].toLowerCase() === me) continue;                      // the .exe itself: deleted by its own path
    const f = path.join(dir, e[0]); let st = null; try { st = fs.statSync(f); } catch { continue; }   // already gone
    let same = st.isFile() && st.size === e[1];
    if (same && typeof e[2] === "string") { try { same = crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex") === e[2]; } catch { same = false; } }
    (same ? files : kept).push(f);
  }
  const dirs = (Array.isArray(m.dirs) ? m.dirs : []).filter(safeRel).map((d) => path.join(dir, d))
    .sort((x, y) => y.split(/[\\/]/).length - x.split(/[\\/]/).length);          // deepest first, each only if empty
  // the folder itself: only if empty, and never a person's own folder (Downloads, Desktop, Documents, home, a drive)
  const mine = ["downloads", "desktop", "documents", "home"].map((k) => { try { return path.resolve(app.getPath(k)).toLowerCase(); } catch { return ""; } });
  const res = path.resolve(dir), root = path.parse(res).root;
  const top = mine.includes(res.toLowerCase()) || res.toLowerCase() === root.toLowerCase() || res.toLowerCase() + path.sep === root.toLowerCase() ? "" : dir;
  return { dir, top, files, dirs, kept, list: path.join(dir, LIST) };
}
function zText(z) {
  if (!z) return "";
  if (z.noList) return "\n\n" + t("This copy has no list of the files it came with, so only its .exe is deleted; the rest of its folder stays:") + "\n" + z.dir;
  let s = "\n\n" + t("{1} files the app came with, in:", z.files.length + 2) + "\n" + z.dir + "\n" + t("Only files exactly as they were when it was built (same name, size and SHA-256) are deleted. Folders are removed only if nothing else is left in them.");
  if (z.kept.length) s += "\n\n" + t("These stay (changed since it was built):") + "\n" + z.kept.slice(0, 8).join("\n") + (z.kept.length > 8 ? "\n… +" + (z.kept.length - 8) : "");
  return s;
}

// What the app can do itself while it still runs: its Start menu / desktop shortcuts and its "start with Windows" entry
// (Windows), or its app menu / autostart entries and the AppImage itself (Linux: a running file can be deleted).
function cleanupNow(file) {
  try { require("./tray").unstart(); } catch {}
  if (LNX) {
    const home = require("os").homedir();
    for (const d of [path.join(home, ".local/share/applications"), path.join(home, ".config/autostart")]) {
      let list = []; try { list = fs.readdirSync(d).filter((n) => n.endsWith(".desktop")); } catch {}
      for (const n of list) { try { const f = path.join(d, n); if (fs.readFileSync(f, "utf8").includes(file)) fs.unlinkSync(f); } catch {} }
    }
    try { fs.unlinkSync(file); } catch {}
    return;
  }
  const { shell } = require("electron");
  for (const d of [path.join(app.getPath("appData"), "Microsoft", "Windows", "Start Menu", "Programs"), app.getPath("desktop")]) {
    let list = []; try { list = fs.readdirSync(d).filter((n) => /\.lnk$/i.test(n)); } catch {}
    for (const n of list) { try { const f = path.join(d, n); if (path.resolve(shell.readShortcutLink(f).target).toLowerCase() === path.resolve(file).toLowerCase()) fs.unlinkSync(f); } catch {} }
  }
}
// What only works once it has closed (its own .exe, its settings folder while in use): ONE plain, visible command
// window ("Removing aGoldenDiagnose…") that waits a moment, deletes those, and closes. No script file, nothing hidden.
function afterQuit(title, delFile, dirs, restart, done, z, soft) {
  if (LNX) {
    const s = "while kill -0 " + process.pid + " 2>/dev/null; do sleep 0.4; done; sleep 0.5; " + dirs.map((d) => "rm -rf " + sh(d)).join("; ") + (restart ? "; nohup " + sh(restart) + " >/dev/null 2>&1 &" : "");
    if (dirs.length || restart) cp.spawn("/bin/sh", ["-c", s], { detached: true, stdio: "ignore" }).unref();
    if (done) { try { cp.spawn("notify-send", [done], { detached: true, stdio: "ignore" }).unref(); } catch {} }
    return;
  }
  const q = (x) => '"' + x + '"', wait = "timeout /t 3 /nobreak >nul";
  const twice = (cmd, x) => cmd + " & if exist " + q(x) + " (" + wait + " & " + cmd + ")";
  const parts = ["chcp 65001 >nul", "title " + title, "echo " + title, wait];      // 65001: accents show right in any language
  if (delFile) parts.push(twice("del /f /q " + q(delFile), delFile));
  if (soft && !(z && !z.noList)) parts.push("rmdir " + q(soft) + " 2>nul");      // only if empty (its Files folder stays)
  for (const d of dirs) parts.push(twice("rmdir /s /q " + q(d), d));
  if (z && !z.noList) {                     // an unzipped copy: what's left of its listed files (exact paths), its list,
    const one = (f) => "del /f /q " + q(f);                    // then its folders and the folder itself, each only if empty
    for (const f of z.files) parts.push(z.files.length > 25 ? one(f) : twice(one(f), f));
    parts.push(one(z.list));
    for (const d of z.dirs) parts.push("rmdir " + q(d) + " 2>nul");
    if (z.top) parts.push("rmdir " + q(z.top) + " 2>nul");
  }
  if (restart) parts.push("start \"\" " + q(restart));
  if (done) parts.push("echo.", "echo " + done, "timeout /t 4 >nul");
  cp.spawn(process.env.ComSpec || "cmd.exe", ["/c", parts.join(" & ")], { detached: true, stdio: "ignore", windowsHide: false, windowsVerbatimArguments: true }).unref();
}

async function handle(v) {
  let name = app.getName(); try { name = require("./tray").appName() || name; } catch {}
  if (v === "info") return { ok: true, can: { reset: true, uninstall: !!exe(), uninstallAll: !!exe() }, exe: exe(), data: dataDirs() };
  const T = texts(name)[v]; if (!T) return { ok: false };
  if ((v === "uninstall" || v === "uninstallAll") && !exe()) return { ok: false, note: t("This copy wasn't started from an installed file, so there's nothing to uninstall.") };
  const w = BrowserWindow.getFocusedWindow() || BrowserWindow.getAllWindows()[0];
  const r = await dialog.showMessageBox(w, { type: "warning", title: T.q, message: T.q, detail: T.d, buttons: [T.y, t("No")], defaultId: 1, cancelId: 1, noLink: true });
  if (r.response !== 0) return { ok: false, cancelled: true };
  for (const f of gone) { try { await f(v); } catch {} }
  const file = exe();
  if (v === "reset") {
    try { require("./tray").unstart(); } catch {}
    afterQuit(t("Resetting {1}...", name), "", dataDirs(), file || process.execPath, "");
  } else {
    const own = ownFolder(file), z = unzipped(file);
    if (z && !z.noList) z.files = z.files.filter((f) => { try { fs.unlinkSync(f); return false; } catch { return true; } });   // what isn't in use goes now; the rest after it closes
    cleanupNow(file);
    afterQuit(t("Removing {1}...", name), LNX ? "" : file, (own ? [own] : []).concat(v === "uninstallAll" ? dataDirs() : []),
      "", v === "uninstallAll" ? t("{1} is uninstalled, with its settings.", name) : t("{1} is uninstalled. Its settings are kept in case you install it again.", name), z, own ? "" : softFolder(file));
  }
  setTimeout(() => app.exit(0), 150);      // straight out: no "close to the tray", no "ask before quitting"
  return { ok: true };
}

let wired = false;
exports.wire = (tray) => { if (wired) return; wired = true; tray.extend("danger", (v) => handle(v)); };
