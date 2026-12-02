/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* "Where files are saved": the folder an app saves its files in, chosen in Settings, and the files already saved
 * moved along with it when it changes. The choice is kept in savedir.json beside the app's other data.
 *   const saveDir = require("./savedir").setup(() => path.join(app.getPath("downloads"), APP));
 *   saveDir()   -> the folder now in use (yours, or the default when none was chosen or it's gone)
 * The default and every copy: the Windows account's own folder, C:\Users\<you>\aGolden\
 * <the app's own name>\Files, next to the app itself when aGoldenHub installed it there (C:\Users\<you>\aGolden\<app>\
 * <app>.exe), so an app and its files sit together, and each account on a shared PC has its own (only that account can
 * open it, like the rest of its user folder). An app that sits in a folder of its own name you chose keeps its files
 * beside it. Linux: ~/aGolden/<app>/Files. If that folder can't be made: Documents\aGolden\<app>\Files.
 * Where files went before stays in use while it has files and you never chose a folder (an update never moves your files
 * by itself): the folder the app passes (older versions: Downloads\<app>), C:\aGolden\<app>\Files and
 * Documents\aGolden\<app>\Files (earlier defaults) and Documents\<app>.
 * Settings → Change… or Use the default (which offers to move them).
 * Its row shows up in Settings under the tray switches (tray.js puts it there). An app that already has its own
 * folder setting uses only moveFiles(from, to, win) when that setting changes. */
const { app, dialog, shell, BrowserWindow } = require("electron");
const fs = require("fs"), path = require("path");

/* The aGolden folder: C:\Users\<you>\aGolden (this Windows account's own; made when files first go in it), or
   Documents\aGolden if it can't be. Linux: ~/aGolden.
   ownName: the app's plain name, the same for every copy (settings are in <app>\Settings, see home.js). */
let baseDir = "";
function base(make) {          // make: create it now if it isn't there (only when files are about to go in it)
  if (baseDir) return baseDir;
  const c = path.join(require("os").homedir(), "aGolden");
  if (process.platform !== "win32") return (baseDir = c);
  try { if (fs.statSync(c).isDirectory()) { fs.accessSync(c, fs.constants.W_OK); return (baseDir = c); } } catch (e) { if (e.code !== "ENOENT") return (baseDir = path.join(app.getPath("documents"), "aGolden")); }
  if (!make) return c;
  try { fs.mkdirSync(c); fs.accessSync(c, fs.constants.W_OK); return (baseDir = c); } catch {}
  return (baseDir = path.join(app.getPath("documents"), "aGolden"));
}
// the app's plain name (the same for every copy of it; a test copy keeps "Test"): where the .exe sits plays no part
const ownName = (given) => String(given || app.getName()).replace(/ ?Private$/, "");
// C:\Users\<you>\aGolden\<app>\Files (~/aGolden/<app>/Files on Linux), wherever the .exe or .AppImage is
function place(name) { return path.join(base(), ownName(name), "Files"); }
/* Before, a copy of your own kept its files in a folder named after its file (<app>Private\Files in the aGolden folder,
   beside the app when it was put there): that folder becomes the app's own Files folder, once (a rename on the same
   drive, nothing copied), when the new one is empty or missing. */
function adopt(name) {
  try {
    const now = place(name), plain = ownName(name), olds = [plain + "Private", plain + " Private"].map((n) => path.join(base(), n, "Files"));
    for (const old of olds) {
      if (!fs.existsSync(old) || !fs.readdirSync(old).length) continue;
      let empty = true; try { empty = !fs.readdirSync(now).length; } catch {}
      if (!empty) return;
      fs.mkdirSync(path.dirname(now), { recursive: true });
      try { fs.rmdirSync(now); } catch {}
      fs.renameSync(old, now);
      try { if (!fs.readdirSync(path.dirname(old)).length) fs.rmdirSync(path.dirname(old)); } catch {}
      return;
    }
  } catch {}
}
let def = () => place(app.getName()), chosen = "";
const file = () => path.join(app.getPath("userData"), "savedir.json");
function load() { try { const j = JSON.parse(fs.readFileSync(file(), "utf8")); chosen = typeof j.dir === "string" ? j.dir : ""; } catch { chosen = ""; } }
function save() { try { fs.mkdirSync(path.dirname(file()), { recursive: true }); fs.writeFileSync(file(), JSON.stringify({ dir: chosen })); } catch {} }
const usable = (d) => { try { return !!d && path.isAbsolute(d) && fs.statSync(d).isDirectory(); } catch { return false; } };
function dir() { if (chosen && usable(chosen)) return chosen; base(true); return def(); }

/* What's in a folder, counted (files only, in its sub-folders too). */
function count(d) {
  let n = 0, bytes = 0;
  const walk = (p) => { let list = []; try { list = fs.readdirSync(p, { withFileTypes: true }); } catch { return; }
    for (const e of list) { const q = path.join(p, e.name); if (e.isDirectory()) walk(q); else if (e.isFile()) { n++; try { bytes += fs.statSync(q).size; } catch {} } } };
  walk(d); return { n, bytes };
}
const free = (target) => { if (!fs.existsSync(target)) return target; const ext = path.extname(target), base = target.slice(0, target.length - ext.length); for (let i = 2; ; i++) { const t = `${base} (${i})${ext}`; if (!fs.existsSync(t)) return t; } };
function moveOne(from, to) {
  try { fs.renameSync(from, to); return; } catch (e) { if (e.code !== "EXDEV") throw e; }      // another drive: copy, then remove
  fs.cpSync(from, to, { recursive: true, errorOnExist: true, force: false, preserveTimestamps: true });
  fs.rmSync(from, { recursive: true, force: true });
}
/* Moves everything inside `from` into `to` (a name already taken there gets " (2)"). The old folder is removed if it
 * ends up empty. Returns { moved, failed: [names] }. */
function moveFiles(from, to) {
  const out = { moved: 0, failed: [], map: {} };       // map: each moved item's old path -> new path
  if (!from || !to || path.resolve(from).toLowerCase() === path.resolve(to).toLowerCase()) return out;
  if (path.resolve(to).toLowerCase().startsWith(path.resolve(from).toLowerCase() + path.sep)) { out.failed.push("(the new folder is inside the old one)"); return out; }
  let list = []; try { list = fs.readdirSync(from); } catch { return out; }
  fs.mkdirSync(to, { recursive: true });
  for (const name of list) {
    try { const dest = free(path.join(to, name)); moveOne(path.join(from, name), dest); out.map[path.join(from, name)] = dest; out.moved++; }
    catch (e) { out.failed.push(name); }
  }
  try { if (!fs.readdirSync(from).length) fs.rmdirSync(from); } catch {}
  return out;
}
/* Moves the given files (full paths inside `from`) into `to`, each keeping its place below `from` (2026-11\a.png stays
 * in 2026-11). A name already taken gets " (2)". Folders they leave empty are removed. Returns { moved, failed, map }. */
function moveSome(from, to, files) {
  const out = { moved: 0, failed: [], map: {} };
  const f = path.resolve(from), lf = f.toLowerCase() + path.sep;
  for (const file of files) {
    const p = path.resolve(file); if (!p.toLowerCase().startsWith(lf)) continue;
    const rel = p.slice(f.length + 1);
    try { const dest = free(path.join(to, rel)); fs.mkdirSync(path.dirname(dest), { recursive: true }); moveOne(p, dest); out.map[p] = dest; out.moved++;
      for (let d = path.dirname(p); d.toLowerCase().startsWith(lf) || d.toLowerCase() === f.toLowerCase(); d = path.dirname(d)) { try { if (fs.readdirSync(d).length) break; fs.rmdirSync(d); } catch { break; } if (d.toLowerCase() === f.toLowerCase()) break; } }
    catch (e) { out.failed.push(path.basename(p)); }
  }
  return out;
}
/* Is this one of the app's own folders (where it saved by default), so everything in it is the app's? A folder you
   picked yourself may hold other files: from there only the files the app knows it saved can move. */
function ownFolder(d) {
  const r = path.resolve(d).toLowerCase(), under = (x) => { const b = path.resolve(x).toLowerCase(); return r === b || r.startsWith(b + path.sep); };
  // only THIS app's Files folder in each aGolden folder (never another app's folder, never <root>\<app> itself: its program
  // files are there, never a root itself), its current default, and its earlier per-app defaults
  const roots = [base(), path.join((process.env.SystemDrive || "C:") + "\\", "aGolden"), path.join(app.getPath("documents"), "aGolden")];
  const names = [...new Set([ownName(app.getName()), app.getName()].filter(Boolean))];
  for (const root of roots) for (const n of names) if (under(path.join(root, n, "Files"))) return true;
  try { if (under(def())) return true; } catch {}
  return olds(app.getName(), "").some((o) => path.resolve(o).toLowerCase() === r);
}
/* Asks whether the files in the old folder come along, then moves them.
 * opts.only: the files the app itself saved there (from its own list): only those can move, and only they are counted.
 * Without it, everything moves only from one of the app's own folders; from a folder you picked nothing is moved
 * (other files may be there) and nothing is asked. */
const tr = (s, ...v) => { try { return require("./i18n-main").t(s, ...v); } catch { return s.replace(/\{(\d)\}/g, (m, n) => v[n - 1]); } };
async function offerMove(from, to, win, opts) {
  opts = opts || {};
  if (!from || path.resolve(from).toLowerCase() === path.resolve(to).toLowerCase()) return { moved: 0, failed: [] };
  let files = null, c;
  if (Array.isArray(opts.only)) {
    const lf = path.resolve(from).toLowerCase() + path.sep;
    files = opts.only.filter((x) => { try { return path.resolve(x).toLowerCase().startsWith(lf) && fs.statSync(x).isFile(); } catch { return false; } });
    c = { n: files.length, bytes: files.reduce((a, x) => { try { return a + fs.statSync(x).size; } catch { return a; } }, 0) };
  } else if (ownFolder(from)) c = count(from);
  else return { moved: 0, failed: [], picked: true };          // a folder you picked: what's in it stays there
  if (!c.n) return { moved: 0, failed: [] };
  const mb = c.bytes >= 1048576 ? " (" + (c.bytes / 1048576).toFixed(c.bytes >= 104857600 ? 0 : 1) + " MB)" : "";
  const r = await require("./agdialog").box(win, { type: "question", noLink: true, defaultId: 0, cancelId: 1, title: tr("Move the files too?"),
    message: c.n > 1 ? tr("Move the {1} files already saved{2} to the new folder?", c.n, mb) : tr("Move the file already saved{1} to the new folder?", mb),
    detail: tr("From: {1}", from) + "\n" + tr("To: {1}", to) + "\n\n" + (files ? tr("Only the files this app saved there move; anything else in that folder stays.") + "\n" : "") +
      tr("Not moving them leaves them where they are; only new files go to the new folder."),
    buttons: c.n > 1 ? [tr("Move them"), tr("Leave them where they are")] : [tr("Move it"), tr("Leave it where it is")] });
  if (r.response !== 0) return { moved: 0, failed: [], left: c.n };
  return files ? moveSome(from, to, files) : moveFiles(from, to);
}

// where an app's files went by default before: the folder it passes, C:\aGolden\<app>\Files, Documents\aGolden\<app>\Files,
// then Documents\<app>
const olds = (name, passed) => [passed,
  process.platform === "win32" ? path.join((process.env.SystemDrive || "C:") + "\\", "aGolden", name, "Files") : "",
  process.platform === "win32" ? path.join(app.getPath("documents"), "aGolden", name, "Files") : "",
  path.join(app.getPath("documents"), name)].filter(Boolean);
/* For apps with their own folder setting: the default folder for files of `name` (C:\Users\<you>\aGolden\<app>\Files),
   or an older default that still has files (see olds), so nothing moves by itself. */
exports.home = (name, passed) => {
  base(true); adopt(name); const d = place(name);
  for (const old of olds(name, passed)) { try { if (path.resolve(old).toLowerCase() !== path.resolve(d).toLowerCase() && fs.readdirSync(old).length) return old; } catch {} }
  return d;
};
exports.base = base;
exports.setup = function (defaultDir) {
  const before = typeof defaultDir === "function" ? defaultDir : null;
  if (before) def = () => place(path.basename(before()));
  load();
  base(true); adopt(before ? path.basename(before()) : app.getName());
  // updating from a version that saved into another folder by default: that folder stays in use while it has files
  // (older ones: the folder the app passes, Downloads\<app>; until now: Documents\<app>)
  if (!chosen) for (const old of olds(before ? path.basename(before()) : app.getName(), before ? before() : "")) {
    try { if (path.resolve(old).toLowerCase() === path.resolve(def()).toLowerCase() || !usable(old)) continue;
      if (count(old).n) { chosen = old; save(); break; } else { try { fs.rmdirSync(old); } catch {} } } catch {}      // an empty one goes away
  }
  // the row in Settings talks to this through the tray switches' channel (see tray.js)
  require("./tray").extend("folder", async (v, sender) => {
    const win = BrowserWindow.fromWebContents(sender) || null, now = dir();
    if (v === "pick") {
      const r = await dialog.showOpenDialog(win, { title: tr("Where should files be saved?"), defaultPath: now, buttonLabel: tr("Save files here"), properties: ["openDirectory", "createDirectory"] });
      if (r.canceled || !r.filePaths[0]) return { dir: now, custom: !!chosen };
      const to = r.filePaths[0], m = await offerMove(now, to, win);
      chosen = path.resolve(to).toLowerCase() === path.resolve(def()).toLowerCase() ? "" : to; save();
      return { dir: dir(), custom: !!chosen, moved: m.moved, failed: m.failed };
    }
    if (v === "reset") {
      if (!chosen) return { dir: now, custom: false };
      const m = await offerMove(now, def(), win);
      chosen = ""; save();
      return { dir: dir(), custom: false, moved: m.moved, failed: m.failed };
    }
    if (v === "open") { fs.mkdirSync(now, { recursive: true }); await shell.openPath(now); }
    return { dir: now, custom: !!chosen };
  });
  return dir;
};
/* After a move: the app's own list of saved files (history, downloads) points at the new place.
 * remap(items, "path", from, to, moved) changes item.path for each file now found under `to` (moved: what
 * offerMove / moveFiles answered, so a file that was renamed on the way, "x (2).png", is followed too). */
function remap(items, key, from, to, moved) {
  if (!Array.isArray(items) || !from || !to) return 0;
  const f = path.resolve(from), lf = f.toLowerCase() + path.sep; let n = 0;
  for (const it of items) {
    const p = it && typeof it[key] === "string" ? path.resolve(it[key]) : "";
    if (!p || !p.toLowerCase().startsWith(lf)) continue;
    const rel = p.slice(f.length + 1), top = rel.split(path.sep)[0], rest = rel.slice(top.length + 1);
    const nt = (moved && moved.map && moved.map[path.join(f, top)]) || path.join(to, top), q = rest ? path.join(nt, rest) : nt;
    if (fs.existsSync(q)) { it[key] = q; n++; }
  }
  return n;
}
exports.dir = dir;
exports.remap = remap;
exports.moveFiles = moveFiles;
exports.offerMove = offerMove;
