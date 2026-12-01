// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const tt = (s) => { try { return require("./i18n-main").t(s); } catch { return s; } };      // the app's language (kit i18n-main.js)
const { app, BrowserWindow, ipcMain, net, shell, clipboard } = require("electron");
app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google
/* The folder edition's update, second half (the first half is installZip below). This copy was unpacked into
   <app folder>\_update\new\<name>\ and started from there: it waits for the old copy to close, copies itself over the
   app's folder (the settings folder is elsewhere and isn't touched), starts it, and leaves. It only does this for the
   folder it was unpacked under, and only when that folder already holds this app. */
{
  const i = process.argv.indexOf("--finish-update");
  if (process.platform === "win32" && i > 0) {
    const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
    const target = String(process.argv[i + 1] || ""), pid = Number(process.argv[i + 2]) || 0, me = path.dirname(process.execPath), exe = path.basename(process.execPath);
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
const EXE_NAME = process.platform === "linux" ? APP + ".AppImage" : APP + "-windows.zip";          // the file to download from a release

let token = "";
try { token = JSON.parse(fs.readFileSync(path.join(__dirname, "update-config.json"), "utf8")).token || ""; } catch {}
let exeAssetUrl = null, exeAssetSha = "";
let win = null;
const startHidden = process.argv.includes("--hidden");          // started with Windows: straight to the tray

if (!require("./single").claim(app, "aGoldenDiagnose")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.show(); win.focus(); } });      // also brings it back from the tray

function createWindow() {
  win = new BrowserWindow({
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
const ghHeaders = (accept) => Object.assign({ Accept: accept, "User-Agent": APP + (process.platform === "linux" ? "-Linux" : "-Windows"), "X-GitHub-Api-Version": "2022-11-28" }, token ? { Authorization: "Bearer " + token } : {});
ipcMain.handle("update-check", async () => {
  const current = app.getVersion();
  if (!token && !(PUBLIC_UPDATES && RELEASES)) return { ok: false, error: "no-token", current };
  try {
    const res = await fetch(RELEASES, { headers: ghHeaders("application/vnd.github+json") });
    // why GitHub said no, in words the person can act on: its hourly limit for this network (copies without a key share
    // 60 checks an hour per network), no release right now (one being published), or a refused key
    if (!res.ok) return { ok: false, error: (res.status === 403 || res.status === 429) && res.headers.get("x-ratelimit-remaining") === "0" ? "rate-limit" : "http-" + res.status,
      reset: Number(res.headers.get("x-ratelimit-reset")) || 0, keyed: !!token, current };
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
/* Moving from the single file to the folder edition (only in the one release that ships both). A copy of 1.77 or older
   can only update to a single aGoldenDiagnose.exe; when that opens, it offers, once per start, to move itself to the
   folder: the newest zip is downloaded from the release page, checked against its SHA-256, unpacked (Windows' own
   tar.exe) next to the single file (or in its place, when it already sits in a folder named aGoldenDiagnose, as
   an installer puts it), the folder copy is opened, and the single file is deleted by it. Settings and reports stay. */
async function offerMove() {
  const { dialog } = require("electron");
  const old = require("./self").portable(); if (!old) return;
  const dir = path.dirname(old), inPlace = path.basename(dir).toLowerCase() === APP.toLowerCase(), dest = inPlace ? dir : path.join(dir, APP);
  const r = await dialog.showMessageBox(win, { type: "info", title: APP, noLink: true, defaultId: 0, cancelId: 1, buttons: [tt("Move it now"), tt("Later")],
    message: APP + " now comes as a folder",
    detail: "This single file (" + old + ") is the last one. From now on " + APP + " is a folder with " + APP + ".exe and its helper side by side, run from where it is: nothing is unpacked into Temp any more.\n\n" +
      "Move it now: the newest version is downloaded from the release page, checked against its SHA-256, and unzipped into " + dest + ". That copy opens and deletes this single file. Your settings and reports are kept.\n\nLater: you can also download " + EXE_NAME + " from the release page yourself." });
  if (r.response !== 0) return;
  const fail = (m) => dialog.showMessageBox(win, { type: "warning", title: APP, message: tt("Couldn't move it"), detail: m + "\n\nYou can download " + EXE_NAME + " from the release page instead." });
  const stage = path.join(dir, "." + APP + "-move"), zip = path.join(stage, EXE_NAME);
  let renamed = "";
  try {
    const rel = await (await fetch(RELEASES, { headers: ghHeaders("application/vnd.github+json") })).json();
    const asset = (rel.assets || []).find((a) => a.name === EXE_NAME), sha = asset && asset.digest ? String(asset.digest).replace(/^sha256:/, "").toLowerCase() : "";
    if (!asset || !sha) return fail("The release page has no " + EXE_NAME + " with a SHA-256 to check it against.");
    fs.rmSync(stage, { recursive: true, force: true }); fs.mkdirSync(stage, { recursive: true });
    let res = await fetch(asset.url, { headers: ghHeaders("application/octet-stream"), redirect: "manual" });
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) throw new Error("GitHub answered " + res.status);
    fs.writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
    if (require("crypto").createHash("sha256").update(fs.readFileSync(zip)).digest("hex") !== sha) throw new Error("The download didn't match its SHA-256, so it wasn't used.");
    const tar = path.join(process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", "System32", "tar.exe");
    const ok = await new Promise((r) => require("child_process").execFile(tar, ["-xf", zip, "-C", stage], { windowsHide: true, timeout: 300000 }, (err) => r(!err)));
    const top = path.join(stage, APP);
    if (!ok || !fs.existsSync(path.join(top, APP + ".exe")) || !fs.existsSync(path.join(top, "agd-helper.exe"))) throw new Error("It couldn't be unpacked (Windows' tar.exe, part of Windows 10 and 11).");
    // in place: the single file has the same name as the folder's exe, so it steps aside first (a running file can be renamed)
    if (inPlace) { renamed = path.join(dir, APP + "-single-file.old"); fs.renameSync(old, renamed); }
    fs.cpSync(top, dest, { recursive: true, force: true });
    fs.rmSync(stage, { recursive: true, force: true });
    spawn(path.join(dest, APP + ".exe"), ["--remove-old", renamed || old], { cwd: dest, detached: true, stdio: "ignore" }).unref();
    setTimeout(() => app.quit(), 300);
  } catch (e) {
    try { fs.rmSync(stage, { recursive: true, force: true }); } catch {}
    if (renamed) { try { fs.renameSync(renamed, old); } catch {} }
    fail(e.message || String(e));
  }
}
// the folder copy, opened by the move above: deletes the single file it came from (only that file: its exact name, beside
// or in the folder, never this app's own exe), retrying while the single file's launcher is still closing
{
  const i = process.argv.indexOf("--remove-old");
  if (process.platform === "win32" && ZIP && !require("./self").portable() && i > 0) {
    const p = String(process.argv[i + 1] || "");
    const okName = /^aGoldenDiagnose(\.exe|-single-file\.old)$/i.test(path.basename(p)), near = [APPDIR, path.dirname(APPDIR)].map((d) => d.toLowerCase()).includes(path.dirname(p).toLowerCase());
    if (path.isAbsolute(p) && okName && near && path.resolve(p).toLowerCase() !== process.execPath.toLowerCase()) {
      let n = 0; const t = setInterval(() => { try { fs.unlinkSync(p); clearInterval(t); } catch (e) { if (e.code === "ENOENT" || ++n > 60) clearInterval(t); } }, 1000);
    }
  }
}
// an update that finished leaves its unpacked copy behind: removed once this one is running from the app's folder
if (process.platform === "win32" && ZIP && app.isPackaged && !APPDIR.toLowerCase().startsWith(UPD.toLowerCase())) setTimeout(() => { try { fs.rmSync(UPD, { recursive: true, force: true }); } catch {} }, 8000);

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
  if (process.platform === "win32" && ZIP && require("./self").portable()) setTimeout(() => { offerMove().catch(() => {}); }, 2500);
  require("./watch").start({ getWin: () => win, log: (t) => console.log(t) });
});
app.on("window-all-closed", () => app.quit());
