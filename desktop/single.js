/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* One copy at a time (same file in every Windows app that uses it).
 * The first copy takes Electron's lock and notes its process id. A second copy doesn't start: it shows a message
 * saying the app is already open, with a choice to force-close the other copy and open this one instead.
 * When the lock is taken but no other copy is really running (one that is still closing, or that ended without
 * cleaning up), it waits up to about 6 seconds for the lock and opens, without asking.
 * Use at the very top of main.js:   if (!require("./single").claim(app, "MyApp")) return;
 * opts.quiet: this launch only hands something to the open copy (no question asked).                        */
const tt = (s, ...v) => { try { return require("./i18n-main").t(s, ...v); } catch { return s.replace(/\{(\d)\}/g, (m, n) => v[n - 1]); } };      // the app's language (kit i18n-main.js)
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");

function pidFile(app) { return path.join(app.getPath("userData"), "running.json"); }
function alive(pid) { try { process.kill(pid, 0); return true; } catch (e) { return e.code === "EPERM"; } }
function nameOf(pid) {         // the program a process id belongs to, so a reused id never kills something else
  if (process.platform === "linux") { try { return fs.readFileSync("/proc/" + pid + "/comm", "utf8").trim().toLowerCase(); } catch (e) { return ""; } }
  try {
    const out = execFileSync("tasklist.exe", ["/FI", "PID eq " + pid, "/FO", "CSV", "/NH"], { windowsHide: true, encoding: "utf8", timeout: 8000 });
    const m = /^"([^"]+)"/.exec(out.trim()); return m ? m[1].toLowerCase() : "";
  } catch (e) { return ""; }
}

// the other copy really running: its pid file names a live process with the same program name
function otherCopy(app) {
  let other = null; try { other = JSON.parse(fs.readFileSync(pidFile(app), "utf8")); } catch (e) { }
  const pid = other && other.pid;
  const live = !!(pid && pid !== process.pid && alive(pid) && (!other.exe || nameOf(pid) === other.exe || (process.platform === "linux" && other.exe.slice(0, 15) === nameOf(pid))));
  return { other, pid, live };
}
const nap = (ms) => { try { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms); } catch (e) { } };

// "Come to the front", asked by another program (aGoldenHub): it leaves a note file (raise.txt) in this app's settings
// folder; the open copy sees it within half a second and raises its window itself. A plain file works even when the
// open copy runs as administrator and the asking one doesn't (Windows blocks every other way then), and no second
// copy has to be started for it.
function raiseFile(app) { return path.join(app.getPath("userData"), "raise.txt"); }
function raise(app) {
  try { app.emit("second-instance", {}, [], "", null); } catch (e) { }          // what the app already does for a second copy: show its window
  setTimeout(() => {
    try {
      const w = require("electron").BrowserWindow.getAllWindows().find((x) => !x.isDestroyed() && x.isVisible() && !x.isAlwaysOnTop());
      if (!w) return;
      if (w.isMinimized()) w.restore();
      w.setAlwaysOnTop(true); w.moveTop(); w.setAlwaysOnTop(false); w.focus();       // on top of the other windows, then normal again
    } catch (e) { }
  }, 200);
}

// "Please close", asked by aGoldenHub before it replaces this app's file for an update (quit.txt, same idea as
// raise.txt): the open copy quits by itself, the normal way, so its settings are saved and nothing brings it back.
// A plain file works even when this copy runs as administrator and the hub doesn't, where Windows refuses every
// other way to close it from outside.
function quitFile(app) { return path.join(app.getPath("userData"), "quit.txt"); }

exports.claim = function (app, name, opts) {
  // started by "Where the app is → Move…" (tray.js) from the copy it replaces: wait (20 s at most) until that one has
  // closed, so it isn't found "already open"
  { const w = process.argv.find((x) => /^--ag-wait-pid=\d+$/.test(x)), pid = w ? Number(w.slice(14)) : 0;
    for (let t = 0; pid && pid !== process.pid && t < 80; t++) { try { process.kill(pid, 0); } catch (e) { if (e.code !== "EPERM") break; } nap(250); } }
  const mine = () => {
    try { fs.unlinkSync(raiseFile(app)); } catch (e) { }
    try { fs.unlinkSync(quitFile(app)); } catch (e) { }
    try { fs.watchFile(quitFile(app), { interval: 400 }, (cur) => { if (!cur.mtimeMs) return; try { fs.unlinkSync(quitFile(app)); } catch (e) { } try { app.emit("ag-quit-asked"); } catch (e) { } app.quit(); }); } catch (e) { }
    try { fs.watchFile(raiseFile(app), { interval: 400 }, (cur) => { if (!cur.mtimeMs) return; try { fs.unlinkSync(raiseFile(app)); } catch (e) { } raise(app); }); } catch (e) { }
    const write = () => { try { fs.mkdirSync(path.dirname(pidFile(app)), { recursive: true }); fs.writeFileSync(pidFile(app), JSON.stringify({ pid: process.pid, exe: path.basename(process.execPath).toLowerCase(), ver: app.getVersion(), at: Date.now() })); } catch (e) { } };
    write(); app.whenReady().then(write);
    app.on("will-quit", () => { try { const j = JSON.parse(fs.readFileSync(pidFile(app), "utf8")); if (j.pid === process.pid) fs.unlinkSync(pidFile(app)); } catch (e) { } });
    return true;
  };
  if (app.requestSingleInstanceLock()) return mine();
  // the lock is taken but no other copy is really running (it's still closing, or it ended without cleaning up):
  // wait a few seconds for the lock to come free and simply open, without asking anything
  if (!otherCopy(app).live) {
    for (let i = 0; i < 24; i++) { nap(250); if (app.requestSingleInstanceLock()) return mine(); if (i % 4 === 3 && otherCopy(app).live) break; }
  }
  // a second copy: the rest of main.js doesn't run. Ask what to do, then leave.
  // started by Windows at sign-in (--hidden) while a copy already runs: nothing to ask, just leave quietly
  // (or opts.quiet: a launch that only passes a message to the open copy, like a taskbar folder opening)
  if (process.argv.includes("--hidden") || (opts && opts.quiet)) { app.exit(0); return false; }
  app.on("window-all-closed", () => { });      // closing the hidden owner window must not quit before the choice is carried out
  app.whenReady().then(async () => {
    const { dialog, BrowserWindow } = require("electron");
    const owner = new BrowserWindow({ show: false, alwaysOnTop: true, skipTaskbar: true, width: 1, height: 1 });
    // which version is open, and in the title which one this file is: someone who opens a new version while the old one
    // still runs sees at once why the old one stays (a copy from before this note has no version in it)
    const ver = (v) => typeof v === "string" && /^\d+(\.\d+)+$/.test(v) ? " " + v : "", open = (otherCopy(app).other || {}).ver;
    const r = await require("./agdialog").box(null, {
      type: "info", title: name + ver(app.getVersion()), noLink: true, defaultId: 0, cancelId: 2,
      message: tt("{1} is already open.", name + ver(open)),
      detail: tt("Only one copy can run at a time. Close the other one first (it may be in the system tray, next to the clock), or force it to close and open this one."),
      buttons: [tt("Show the open one"), tt("Force close it and open this one"), tt("Cancel")],
    });
    try { owner.destroy(); } catch (e) { }
    const found = otherCopy(app);
    if (r.response !== 2 && !found.live && !process.argv.includes("--single-again")) {
      // gone while the question was showing: open this one (start again from the file you opened; once only)
      app.relaunch({ execPath: require("./self").file() || process.execPath, args: process.argv.slice(1).concat("--single-again") });
    } else if (r.response === 1) {
      const pid = found.pid;
      {
        const wait = async (n) => { for (let i = 0; i < n && alive(pid); i++) await new Promise((res) => setTimeout(res, 100)); };
        // 1: ask it to quit by itself, through its note file: the only way that works when the open copy runs as
        //    administrator and this one doesn't (and it quits the normal way, so its settings are saved)
        try { fs.writeFileSync(quitFile(app), String(Date.now())); } catch (e) { }
        await wait(40);
        try { fs.unlinkSync(quitFile(app)); } catch (e) { }
        // 2: end it
        if (alive(pid)) {
          if (process.platform === "linux") { try { process.kill(pid, "SIGKILL"); } catch (e) { } }
          else { try { execFileSync("taskkill.exe", ["/PID", String(pid), "/T", "/F"], { windowsHide: true, timeout: 15000 }); } catch (e) { } }
          await wait(50);
        }
        // 3: Windows refused (it runs as administrator): the same, with administrator rights (one Windows prompt).
        //    It starts Windows PowerShell once, so the app says so first and does it only after a Yes.
        let asAdmin = false;
        if (alive(pid) && process.platform === "win32" && /^\d+$/.test(String(pid))) {
          const q = await require("./agdialog").box(null, { type: "question", title: name, noLink: true, defaultId: 1, cancelId: 1,
            message: tt("The open copy runs as administrator."),
            detail: tt("To close it, {1} would start Windows PowerShell once, without a window, to ask Windows for administrator rights (Windows then shows its own question). It only closes that copy; nothing else is run. Close it this way?", name),
            buttons: [tt("Yes"), tt("No")] });
          asAdmin = q.response === 0;
        }
        if (asAdmin && alive(pid)) {
          try { execFileSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", "Start-Process -FilePath taskkill.exe -ArgumentList '/PID','" + pid + "','/T','/F' -Verb RunAs -WindowStyle Hidden -Wait"], { windowsHide: true, timeout: 90000 }); } catch (e) { }
          await wait(30);
        }
        if (alive(pid)) {     // still there (the prompt was refused): leave its pid file alone
          await require("./agdialog").box({ type: "warning", title: name, message: tt("The open copy couldn't be closed."), detail: tt("The open copy runs as administrator; close it from its tray icon (right-click → Quit), then open {1} again.", name), buttons: [tt("OK")] });
        } else {
          try { fs.unlinkSync(pidFile(app)); } catch (e) { }
          // start again from the file you opened (a portable .exe runs from a temporary copy)
          app.relaunch({ execPath: require("./self").file() || process.execPath, args: process.argv.slice(1) });
        }
      }
    }
    app.exit(0);
  });
  return false;
};
