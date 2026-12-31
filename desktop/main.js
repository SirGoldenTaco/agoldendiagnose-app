// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const tt = (s) => { try { return require("./i18n-main").t(s); } catch { return s; } };      // the app's language (kit i18n-main.js)
const { app, BrowserWindow, ipcMain, shell, clipboard } = require("electron");
app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google
/* Settings → AI/Internet → Internet off (owner 12-08): every address outside this PC is refused, except this app's own
   update check and download (they have their own switches under Updates). The page marks it in the app's vault. */
{
  const fs = require("fs"), path = require("path"), _fetch = global.fetch;
  const off = () => { try { const v = JSON.parse(fs.readFileSync(path.join(app.getPath("userData"), "vault.json"), "utf8")); return !!(v && v["agnet.off"]); } catch { return false; } };
  const ok = (u) => /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?(\/|$)/i.test(u) || /^https:\/\/api\.github\.com\/repos\/SirGoldenTaco\/[^/]+\/releases/i.test(u) || /^https:\/\/(objects|release-assets)\.githubusercontent\.com\//i.test(u);
  if (_fetch) global.fetch = (u, o) => { const s = String((u && u.url) || u); return off() && !ok(s) ? Promise.reject(new Error("Internet is off in this app (Settings → AI/Internet).")) : _fetch(u, o); };
  global.agNetOff = off;
}
/* The folder edition's update, second half (the first half is installZip below). This copy was unpacked into
   <app folder>\_update\new\<name>\ and started from there: it waits for the old copy to close, copies itself over the
   app's folder (the settings folder is elsewhere and isn't touched), starts it, and leaves. It only does this for the
   folder it was unpacked under, and only when that folder already holds this app. */
{
  const i = process.argv.indexOf("--finish-update");
  if (process.platform === "win32" && i > 0) {
    const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
    // the single .exe runs from Temp: its own file (self.js) is what's being put in place
    const own = require("./self").portable() || process.execPath;
    const target = String(process.argv[i + 1] || ""), pid = Number(process.argv[i + 2]) || 0, me = path.dirname(own), exe = path.basename(own);
    try { app.setPath("userData", path.join(me, "..", "..", "data")); } catch {}            // never the app's own settings folder
    const rel = path.relative(path.join(target, "_update"), me);
    const ok = path.isAbsolute(target) && fs.existsSync(path.join(target, exe)) && rel && !rel.startsWith("..") && !path.isAbsolute(rel);
    const gone = () => { try { process.kill(pid, 0); return false; } catch { return true; } };
    const start = (dir) => { try { spawn(path.join(dir, exe), [], { cwd: dir, detached: true, stdio: "ignore" }).unref(); } catch {} };
    if (!ok) { process.exit(1); }
    else (async () => {
      for (let t = 0; t < 120 && pid && !gone(); t++) await new Promise((r) => setTimeout(r, 500));
      await new Promise((r) => setTimeout(r, 1500));                 // its helper closes right after it
      let done = false;
      for (let t = 0; t < 10 && !done; t++) {
        try { fs.cpSync(me, target, { recursive: true, force: true }); done = true; } catch { await new Promise((r) => setTimeout(r, 1000)); }
      }
      start(target);                                                  // the new version, or the old one again if it couldn't be copied
      process.exit(done ? 0 : 1);
    })();
    return;
  }
}
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
if (process.platform === "win32") app.setAppUserModelId("app.agolden.diagnose");      // its own Windows app ID (notifications, start with Windows)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (the page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const APP = "aGoldenDiagnose";
const RELEASES = "https://api.github.com/repos/SirGoldenTaco/agoldendiagnose-app/releases/latest";
const EXE_NAME = process.platform === "linux" ? APP + ".AppImage" : APP + ".exe";          // the file to download from a release

let exeAssetUrl = null, exeAssetSha = "";
let win = null;
const startHidden = process.argv.includes("--hidden");          // started with Windows: straight to the tray

/* "Check this game": aGoldenDiagnose.exe --check "C:\...\game.exe" (the start menu app's right-click entry, or any other program).
   The page adds the game to the watched ones and shows it (your own copy also scans its folder). While the app is open,
   a second start with --check only hands the path over and closes quietly. */
const argCheck = (argv) => { const i = (argv || []).indexOf("--check"), p = i < 0 ? "" : String(argv[i + 1] || ""); return p && !p.startsWith("--") && path.isAbsolute(p) ? p : ""; };
let checkPath = argCheck(process.argv);
if (!require("./single").claim(app, "aGoldenDiagnose", { quiet: !!checkPath })) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", (_e, argv) => { const c = argCheck(argv); if (c) checkPath = c; if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } giveCheck(); });      // also brings it back from the tray
function giveCheck() {
  if (!checkPath || !win || win.isDestroyed() || win.webContents.isLoading()) return;
  const p = checkPath; win.webContents.executeJavaScript("window.diagCheck ? window.diagCheck(" + JSON.stringify(p) + ") : false").then((ok) => { if (ok && checkPath === p) checkPath = ""; }, () => {});
}
setInterval(giveCheck, 1000);      // also after the first start, once the page is ready (does nothing when no game was given)

function createWindow() {
  win = new BrowserWindow({ ...require("./frame").opts(),
    width: 1280, height: 960, minWidth: 380, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"), show: !startHidden,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  // The app never leaves its own page: a dropped file or a link must not replace it
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  // the page crashing or freezing must not leave a dead window: it is loaded again (the watching itself runs outside the page)
  win.webContents.on("render-process-gone", (_e, d) => { if (d && d.reason === "clean-exit") return; setTimeout(() => { try { if (win && !win.isDestroyed()) win.reload(); } catch {} }, 800); });
  win.on("unresponsive", () => { setTimeout(() => { try { if (win && !win.isDestroyed() && !win.webContents.isLoading()) win.reload(); } catch {} }, 15000); });
  // closing the window keeps the app watching from the tray (Settings can turn that off)
  require("./tray").attach(win, { noStart: true, noAsk: true, name: "aGoldenDiagnose", closeDefault: false, beforeQuit: (from) => require("./pc").beforeQuit(from), ui: {"row": "sw", "spots": [["#tab-set .card", "append"]]} });
  if (startHidden && !require("./tray").close()) win.show();          // no tray icon to bring it back: don't start hidden
}

ipcMain.handle("app-version", () => app.getVersion());

ipcMain.handle("open-url", (_e, u) => { if (/^https:\/\//.test(String(u))) shell.openExternal(String(u)); });
ipcMain.handle("copy-text", (_e, t) => { try { clipboard.writeText(String(t)); return true; } catch { return false; } });

/* ---- updates from the GitHub release */
// Linux: the app is one AppImage file. The new one is downloaded next to it, then put in its place, and started.
async function installLinux(e) {
  const target = require("./self").appimage();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  const tmp = path.join(path.dirname(target), "." + APP + "-update.AppImage");
  try {
    let res = await fetch(exeAssetUrl, { headers: ghHeaders("application/octet-stream"), redirect: "manual" });
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0, out = fs.createWriteStream(tmp), reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) { const { done: end, value } = await reader.read(); if (end) break; out.write(Buffer.from(value)); done += value.length; if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } } }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    fs.chmodSync(tmp, 0o755); fs.renameSync(tmp, target);
    spawn(target, [], { detached: true, stdio: "ignore" }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { try { fs.unlinkSync(tmp); } catch {} return { ok: false, error: "network" }; }
}
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
// The copy given to other people gets its updates from a public page, which needs no key (the build flips this to true).
const PUBLIC_UPDATES = true;
const ghHeaders = (accept) => Object.assign({ Accept: accept, "User-Agent": APP + (process.platform === "linux" ? "-Linux" : "-Windows"), "X-GitHub-Api-Version": "2022-11-28" });
/* The public copy (PUBLIC_UPDATES, no key) when GitHub's hourly limit for this network is reached (60 API asks an hour,
   shared by every app and browser there): the newest version is read from where the release page's own address points,
   and the file comes from its plain download link. Neither is counted. That way gives no release notes and no SHA-256,
   so the update screen says so (the folder edition, which is never used without a SHA-256, then sends you to the page). */
async function plainLatest(current) {
  const page = RELEASES.replace("https://api.github.com/repos/", "https://github.com/");
  try {
    const r = await fetch(page, { redirect: "manual", headers: { "User-Agent": APP } });
    const loc = r.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc); if (!v) return null;
    const latest = v[1], tag = page.replace(/\/latest$/, "/tag/v" + latest);
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME); exeAssetSha = "";
    const notes = "GitHub's hourly limit on update checks from this network is reached, so this version's notes couldn't be read here: open the release page below to see them. The file comes from the release's plain download link, without a SHA-256 to check it against this time.";
    return { ok: true, current, latest, available: newer(latest, current), info: { notes, page: tag, date: "", size: 0, sha256: "", file: EXE_NAME } };
  } catch { return null; }
}
ipcMain.handle("update-check", async () => {
  const current = app.getVersion();
  try {
    const res = await fetch(RELEASES, { headers: ghHeaders("application/vnd.github+json") });
    // why GitHub said no, in words the person can act on: its hourly limit for this network (copies without a key share
    // 60 checks an hour per network), no release right now (one being published), or a refused key
    if (!res.ok) {
      const limited = (res.status === 403 || res.status === 429) && res.headers.get("x-ratelimit-remaining") === "0";
      if (limited && PUBLIC_UPDATES) { const p = await plainLatest(current); if (p) return p; }          // the public copy (no key); queue Q062
      return { ok: false, error: limited ? "rate-limit" : "http-" + res.status, reset: Number(res.headers.get("x-ratelimit-reset")) || 0, current };
    }
    const rel = await res.json();
    const latest = String(rel.tag_name || "").replace(/^v/, "");
    const asset = (rel.assets || []).find((a) => a.name === EXE_NAME);
    exeAssetUrl = asset ? asset.url : null; exeAssetSha = asset && asset.digest ? String(asset.digest).replace(/^sha256:/, "").toLowerCase() : "";
    // what the release page says about it, for the "update?" screen (shown before anything is downloaded)
    const info = { notes: String(rel.body || "").slice(0, 30000), page: rel.html_url || "", date: rel.published_at || "", size: asset ? asset.size || 0 : 0, sha256: asset && asset.digest ? String(asset.digest).replace(/^sha256:/, "") : "", file: EXE_NAME };
    return { ok: true, current, latest, available: !!asset && newer(latest, current), info };
  } catch { return { ok: false, error: "network", current }; }
});
/* The folder edition (Windows zip): the update is downloaded into the app's own folder (_update), checked against the
   SHA-256 GitHub lists for it, and unpacked there by Windows' own tar.exe. The new copy then replaces this one as soon as
   this one has closed (the top of this file). Nothing goes to Temp; no batch file, no PowerShell. */
const ZIP = /\.zip$/i.test(EXE_NAME), APPDIR = path.dirname(process.execPath), UPD = path.join(APPDIR, "_update");
async function installZip(e) {
  if (!app.isPackaged) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  if (!exeAssetSha) return { ok: false, error: "checksum" };            // never used without a SHA-256 to check it against
  const zip = path.join(UPD, EXE_NAME), dest = path.join(UPD, "new");
  try { fs.rmSync(UPD, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true }); } catch { return { ok: false, error: "folder" }; }
  try {
    let res = await fetch(exeAssetUrl, { headers: ghHeaders("application/octet-stream"), redirect: "manual" });
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0, out = fs.createWriteStream(zip), reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read(); if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
  } catch { return { ok: false, error: "network" }; }
  const got = await new Promise((r) => { const h = require("crypto").createHash("sha256"); fs.createReadStream(zip).on("data", (d) => h.update(d)).on("end", () => r(h.digest("hex"))).on("error", () => r("")); });
  if (got !== exeAssetSha) { try { fs.rmSync(UPD, { recursive: true, force: true }); } catch {} return { ok: false, error: "checksum" }; }
  const tar = path.join(process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", "System32", "tar.exe");
  const unz = await new Promise((r) => require("child_process").execFile(tar, ["-xf", zip, "-C", dest], { windowsHide: true, timeout: 180000 }, (err) => r(!err)));
  const exe = path.join(dest, APP, path.basename(process.execPath));
  if (!unz || !fs.existsSync(exe) || !fs.existsSync(path.join(dest, APP, "agd-helper.exe"))) { try { fs.rmSync(UPD, { recursive: true, force: true }); } catch {} return { ok: false, error: "unpack" }; }
  try { fs.unlinkSync(zip); } catch {}
  spawn(exe, ["--finish-update", APPDIR, String(process.pid)], { cwd: path.dirname(exe), detached: true, stdio: "ignore" }).unref();
  setTimeout(() => app.quit(), 300);
  return { ok: true };
}
/* Back to one aGoldenDiagnose.exe: a copy of the folder edition (1.78 to 1.118) updated itself to this single .exe, which
   now sits in that folder next to what the folder edition was made of. Those files go: only the ones on the folder
   edition's own list (resources\app-files.json, written when it was built) that are still exactly as built (same size
   and SHA-256), its helper beside it (the helper now runs from C:\Users\<you>\aGolden\aGoldenDiagnose\bin), its
   _update folder, resources\elevate.exe (a helper the packaging tool adds to every folder build after the list is
   written, so it is never on it; this app doesn't use it), then its sub-folders only if they're empty. Never this
   .exe, never anything else in the folder.
   The files are read with "original-fs": the app's own fs sees an .asar file as a folder, so resources\app.asar (the
   old version's code) was never recognised as a file and stayed behind. */
function cleanFolderEdition() {
  const own = require("./self").portable(); if (!own) return;
  const dir = path.dirname(own), list = path.join(dir, "resources", "app-files.json");
  let m = null; try { m = JSON.parse(fs.readFileSync(list, "utf8")); } catch { return; }
  if (!m || !Array.isArray(m.files)) return;
  const crypto = require("crypto"), me = path.basename(own).toLowerCase(), ofs = require("original-fs");
  const safe = (r) => typeof r === "string" && r && !path.isAbsolute(r) && !/^[a-z]:/i.test(r) && !r.split(/[\\/]+/).some((x) => x === ".." || x === ".");
  let left = 0;
  for (const e of m.files) {
    if (!Array.isArray(e) || !safe(e[0]) || e[0].toLowerCase() === me) continue;
    const f = path.join(dir, e[0]);
    try {
      const st = ofs.statSync(f); if (!st.isFile()) continue;
      const same = e[0].toLowerCase() === "agd-helper.exe" || (st.size === e[1] && (typeof e[2] !== "string" || crypto.createHash("sha256").update(ofs.readFileSync(f)).digest("hex") === e[2]));
      if (same) ofs.unlinkSync(f); else left++;
    } catch {}
  }
  try { fs.rmSync(path.join(dir, "_update"), { recursive: true, force: true }); } catch {}
  for (const d of (Array.isArray(m.dirs) ? m.dirs : []).filter(safe).sort((a, b) => b.split(/[\\/]/).length - a.split(/[\\/]/).length)) { try { fs.rmdirSync(path.join(dir, d)); } catch {} }
  // only the packaging tool's own file: its size and SHA-256 (the same in every folder edition, 1.78 to 1.118); a file of yours by that name stays
  try { const el = path.join(dir, "resources", "elevate.exe"); if (ofs.statSync(el).isFile() && ofs.statSync(el).size === 107520 && crypto.createHash("sha256").update(ofs.readFileSync(el)).digest("hex") === "9b1fbf0c11c520ae714af8aa9af12cfd48503eedecd7398d8992ee94d1b4dc37") ofs.unlinkSync(el); } catch {}
  if (!left) { try { fs.unlinkSync(list); } catch {} try { fs.rmdirSync(path.join(dir, "resources")); } catch {} }
}
if (process.platform === "win32" && app.isPackaged) setTimeout(() => { try { cleanFolderEdition(); } catch {} }, 8000);

ipcMain.handle("update-install", async (e) => {
  if (process.platform === "linux") return installLinux(e);
  const target = require("./self").portable();
  if (!target && ZIP) return installZip(e);
  if (!target) return { ok: false, error: "not-portable" };
  // the swap below is a small batch file: a folder name with batch's special characters in it could change what it does,
  // so then the update is left to the release page instead
  if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: ghHeaders("application/octet-stream"), redirect: "manual" });
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    // the file must be exactly the one GitHub lists for this release (its SHA-256), or it isn't used
    if (exeAssetSha) {
      const got = require("crypto").createHash("sha256").update(fs.readFileSync(tmp)).digest("hex");
      if (got !== exeAssetSha) { try { fs.unlinkSync(tmp); } catch {} return { ok: false, error: "checksum" }; }
    }
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== "MZ") { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

app.whenReady().then(() => {
  createWindow();
  require("./watch").start({ getWin: () => win, log: (t) => console.log(t) });
  require("./gamesettings").start({ watch: require("./watch").info(), getWin: () => win });          // the Game settings tab
});
app.on("window-all-closed", () => app.quit());
// the PC's name for the page, only to blank it in update problem reports (never sent anywhere)
try { require("electron").ipcMain.on("ag-pcname", (e) => { try { e.returnValue = os.hostname(); } catch (x) { e.returnValue = ""; } }); } catch (e) {}
