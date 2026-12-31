/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* Where an aGolden app keeps everything: C:\Users\<you>\aGolden\<app> on Windows, ~/aGolden/<app> on Linux.
 *   <app>\Settings   the app's settings, and the caches and logs Windows/Linux apps keep beside them
 *   <app>\Files      what the app saves for you (unless you picked another folder in Settings)
 *   <app>\bin        helper programs it needs (copied there from the app and checked before each start)
 * Nothing depends on where the .exe / .AppImage itself sits: it runs from any folder and can be moved any time.
 * <app> is the app's plain name (aGoldenNoise), the same for every copy; a test copy keeps "… Test".
 * The first time, the settings folder the app used before (%APPDATA%\<name> on Windows, ~/.config/<name> on Linux) is
 * copied here, the copy is checked file by file, and only then is the old folder removed. If anything goes wrong the
 * old folder stays and is used for this run, and the move is tried again next time.
 *   require("./home").setup();      at the very top of main.js, right after require("electron"), before single.js */
"use strict";
const { app } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os");

// rebuilt by Chromium by itself, and the lock files of the copy that was running: not copied
const SKIP = new Set(["Cache", "Code Cache", "GPUCache", "DawnCache", "DawnGraphiteCache", "DawnWebGPUCache", "GrShaderCache", "ShaderCache", "Crashpad",
  "SingletonLock", "SingletonCookie", "SingletonSocket", "lockfile", "LOCK", "running.json"]);
const NOTE = "moved-from.txt";

let root = "";
/** The app's own name for its folder: the plain name, the same for your own copy and any other copy (a test copy keeps "Test") */
function appName() { return app.getName().replace(/ Private$/, ""); }
/* The tag after the version in the top row (12-17 list): the word the build's name adds to the app's plain name, so the
 * owner's own builds say which they are. A copy named just "aGoldenX" (or "aGoldenX Test") adds nothing: no tag. Given
 * to the app's own pages only (not to web views or outside sites) as <html data-agbuild>; namebar.html shows it. */
try {
  const tag = app.getName().slice(appName().length).trim();
  if (tag && !global.agBuildTag) {
    global.agBuildTag = true;
    app.on("web-contents-created", (_e, wc) => wc.on("dom-ready", () => {
      try {
        if (wc.getType() !== "window" || /^https?:\/\/(?!127\.0\.0\.1|localhost)/i.test(wc.getURL())) return;
        wc.executeJavaScript("document.documentElement.setAttribute('data-agbuild'," + JSON.stringify(tag) + ")").catch(() => {});
      } catch {}
    }));
  }
} catch {}
/** C:\Users\<you>\aGolden (or Documents\aGolden when that can't be made), ~/aGolden on Linux */
function base() {
  const c = path.join(os.homedir(), "aGolden");
  if (process.platform !== "win32") return c;
  try { fs.mkdirSync(c, { recursive: true }); fs.accessSync(c, fs.constants.W_OK); return c; } catch {}
  try { return path.join(app.getPath("documents"), "aGolden"); } catch { return c; }
}
/** C:\Users\<you>\aGolden\<app> */
function dir() { return root || (root = path.join(base(), appName())); }
const sub = (n) => path.join(dir(), n);

// every file under a folder (relative path → size), the skipped ones left out
function list(d) {
  const out = new Map();
  (function walk(p, rel) {
    let es = []; try { es = fs.readdirSync(p, { withFileTypes: true }); } catch { return; }
    for (const e of es) {
      if (SKIP.has(e.name)) continue;
      const q = path.join(p, e.name), r = rel ? rel + "/" + e.name : e.name;
      if (e.isDirectory()) walk(q, r); else if (e.isFile()) { try { out.set(r, fs.statSync(q).size); } catch {} }
    }
  })(d, "");
  return out;
}
function oldPlaces() {
  const names = [app.getName()];                     // "aGoldenX Private" / "aGoldenX" / "aGoldenX Test"
  try { return names.map((n) => path.join(app.getPath("appData"), n)); } catch { return []; }   // %APPDATA% on Windows, ~/.config on Linux
}
const empty = (d) => { try { return !fs.readdirSync(d).some((n) => n !== NOTE && !SKIP.has(n)); } catch { return true; } };

exports.setup = function () {
  if (!["win32", "linux"].includes(process.platform)) return "";
  const now = sub("Settings");
  let use = now;
  try {
    fs.mkdirSync(now, { recursive: true });
    for (const old of oldPlaces()) {
      if (path.resolve(old).toLowerCase() === path.resolve(now).toLowerCase() || !fs.existsSync(old) || empty(old)) continue;
      if (!empty(now) || fs.existsSync(path.join(now, NOTE))) continue;          // already moved once (the old folder is left as it is)
      try {
        fs.cpSync(old, now, { recursive: true, force: true, preserveTimestamps: true, filter: (src) => !SKIP.has(path.basename(src)) });
        const a = list(old), b = list(now);
        const good = [...a].every(([f, size]) => b.get(f) === size);
        if (!good) throw new Error("the copy didn't match");
        fs.writeFileSync(path.join(now, NOTE), "Moved here from " + old + " on " + new Date().toISOString() + "\r\n");
        try { fs.rmSync(old, { recursive: true, force: true, maxRetries: 3 }); } catch {}     // only after a good copy
      } catch (e) {
        use = old;                                    // the old folder keeps working for this run; tried again next start
      }
    }
  } catch { use = ""; }
  if (use) { try { app.setPath("userData", use); } catch {} }
  return use;
};
/* The taskbar icon (12-27). The first time an app shows a notice, Electron
 * writes a Start menu entry for it that points at the program unpacked in the Temp folder, and Windows takes the app's
 * taskbar icon from that entry. An update unpacks somewhere else and the old folder goes: a blank icon, and an entry that
 * starts nothing. So at every start (and a little later, when this run made the entry) it points at the .exe you keep. */
function ownEntries() {
  try {
    const exe = require("./self").portable(); if (process.platform !== "win32" || !app.isPackaged || !exe) return 0;
    return exports.fixEntries([path.join(app.getPath("appData"), "Microsoft", "Windows", "Start Menu", "Programs"),
      path.join(app.getPath("appData"), "Microsoft", "Internet Explorer", "Quick Launch", "User Pinned", "TaskBar")], process.execPath, exe, app.getPath("temp"));
  } catch { return 0; }
}
exports.fixEntries = (dirs, unpacked, exe, temp) => {      // only entries that start this very program from the Temp folder
  const { shell } = require("electron"), low = (p) => path.resolve(p).toLowerCase(); let n = 0;
  for (const d of dirs) {
    let es = []; try { es = fs.readdirSync(d).filter((f) => /\.lnk$/i.test(f)); } catch {}
    for (const f of es) {
      try {
        const l = shell.readShortcutLink(path.join(d, f)); if (!l.target) continue;
        if (path.basename(l.target).toLowerCase() !== path.basename(unpacked).toLowerCase() || !(low(l.target) === low(unpacked) || low(l.target).startsWith(low(temp) + path.sep))) continue;
        if (shell.writeShortcutLink(path.join(d, f), "update", { target: exe, cwd: path.dirname(exe), icon: exe, iconIndex: 0 })) n++;
      } catch {}
    }
  }
  return n;
};
if (process.platform === "win32") app.whenReady().then(() => { ownEntries(); for (const s of [20, 120, 900]) { const t = setTimeout(ownEntries, s * 1000); if (t.unref) t.unref(); } }).catch(() => {});
exports.dir = dir;                // C:\Users\<you>\aGolden\<app>
exports.base = base;              // C:\Users\<you>\aGolden
exports.name = appName;
exports.files = () => sub("Files");
exports.bin = () => sub("bin");

/* A helper program the app carries (inside its own files) is run from <app>\bin, never from Temp: copied there when
 * missing or different, and checked against the SHA-256 the build wrote next to it (<name>.sha256) before every start.
 * Gives the path to run, or "" (missing, or the check failed: nothing is run).
 *   const exe = require("./home").helper("native/aghelper.exe") */
exports.helper = function (rel) {
  try {
    const crypto = require("crypto"), hash = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
    const packed = app.isPackaged ? path.join(process.resourcesPath, rel) : path.join(__dirname, rel);
    if (!fs.existsSync(packed)) return "";
    let want = ""; try { want = fs.readFileSync(packed + ".sha256", "utf8").trim().toLowerCase().slice(0, 64); } catch {}
    if (!want) want = hash(packed);                    // no hash written by the build: the one inside the app itself
    if (!app.isPackaged) return hash(packed) === want ? packed : "";
    const dest = path.join(sub("bin"), path.basename(rel));
    let ok = false; try { ok = hash(dest) === want; } catch {}
    if (!ok) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.copyFileSync(packed, dest); ok = hash(dest) === want; }
    return ok ? dest : "";
  } catch { return ""; }
};

/* Secrets (API keys, sign-in tokens, passwords): never written in plain text. Kept in <app>\Settings\vault.json, each one
 * encrypted by the system for this user (Windows: DPAPI, through Electron's safeStorage; Linux: the system keyring).
 * When the system can't encrypt (a Linux without a keyring), a secret is kept for this run only and not written at all.
 * The page reads and writes them through window.agVault (preload: ipcRenderer.sendSync("ag-vault", ...)). */
let vault = null, memOnly = {};
const vaultFile = () => path.join(app.getPath("userData"), "vault.json");
function canEncrypt() { try { return require("electron").safeStorage.isEncryptionAvailable(); } catch { return false; } }
function vaultLoad() { if (vault) return vault; try { vault = JSON.parse(fs.readFileSync(vaultFile(), "utf8")) || {}; } catch { vault = {}; } return vault; }
function vaultGet(k) {
  k = String(k); if (k in memOnly) return memOnly[k];
  const v = vaultLoad()[k]; if (typeof v !== "string" || !canEncrypt()) return null;
  try { return require("electron").safeStorage.decryptString(Buffer.from(v, "base64")); } catch { return null; }
}
function vaultSet(k, v) {
  k = String(k); vaultLoad();
  if (v == null || v === "") { delete vault[k]; delete memOnly[k]; }
  else if (!canEncrypt()) { memOnly[k] = String(v); delete vault[k]; }
  else { vault[k] = require("electron").safeStorage.encryptString(String(v)).toString("base64"); delete memOnly[k]; }
  try { fs.mkdirSync(path.dirname(vaultFile()), { recursive: true }); fs.writeFileSync(vaultFile(), JSON.stringify(vault)); } catch { return false; }
  return true;
}
try {
  require("electron").ipcMain.on("ag-vault", (e, op, k, v) => {
    try { e.returnValue = op === "get" ? vaultGet(k) : op === "set" ? vaultSet(k, v) : op === "safe" ? canEncrypt() : null; } catch { e.returnValue = null; }
  });
} catch {}
exports.vaultGet = vaultGet;
exports.vaultSet = vaultSet;
/* The app's Internet switch (Settings → AI/Internet; 12-17 sweep): true when it's off. The page writes it to the vault
 * (agclaude.js); everything the Windows side sends or fetches by itself asks this first. An app without the switch is never off.
 * Also global.agNetOff, so files that don't load this one (aglog.js) can ask. */
function netOff() { try { if (vaultGet("agnet.off") === "1") return true; } catch {} try { return !!(vaultLoad() || {})["agnet.off"]; } catch { return false; } }
exports.netOff = netOff;
if (typeof global.agNetOff !== "function") global.agNetOff = netOff;
/* With the switch off nothing leaves the PC from this side (12-17 sweep: before, each app had to remember to ask, and
 * most didn't): fetch, http and https are checked here once. Still allowed: this PC, the home network (private
 * addresses, names without a dot, .local), and the app's own Check for updates (its GitHub releases), as the switch
 * promises. Refused requests fail with a plain error, so the feature that asked says why. */
function netAllowed(u) {
  if (!netOff()) return true;
  let h = "", p = "";
  try { const x = u instanceof URL ? u : new URL(String(u)); if (!/^(https?|wss?):$/.test(x.protocol)) return true; h = x.hostname.toLowerCase().replace(/^\[|\]$/g, ""); p = x.pathname; } catch { return true; }
  if (!h || h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || !h.includes(".") && !h.includes(":")) return true;
  if (/^(127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h) || h === "::1" || /^f[cd][0-9a-f]{2}:/.test(h) || /^fe80:/.test(h)) return true;
  if (h === "api.github.com" && /^\/repos\/SirGoldenTaco\/[^/]+\/releases(\/|$)/i.test(p)) return true;
  if (h === "github.com" && /^\/SirGoldenTaco\/[^/]+\/releases\/download\//i.test(p)) return true;
  if (h === "objects.githubusercontent.com" || h === "release-assets.githubusercontent.com") return true;
  return false;
}
exports.netAllowed = netAllowed;
const NET_MSG = "The internet is off in this app (Settings → AI and Internet).";
if (!global.agNetGuard) {
  global.agNetGuard = true;
  const of = global.fetch;
  if (typeof of === "function") global.fetch = function (u, o) {
    const url = typeof u === "string" || u instanceof URL ? u : u && u.url;
    if (!netAllowed(url)) { alogNet(url); return Promise.reject(new Error(NET_MSG)); }
    return of.apply(this, arguments);
  };
  for (const m of ["http", "https"]) {
    const mod = require(m);
    for (const fn of ["request", "get"]) {
      const orig = mod[fn];
      mod[fn] = function (a, b) {
        let url = "";
        try {
          if (typeof a === "string" || a instanceof URL) url = String(a);
          else if (a && typeof a === "object") url = m + "://" + (a.hostname || String(a.host || "localhost").replace(/:\d+$/, "")) + (a.path || "/");
        } catch {}
        if (url && !netAllowed(url)) {
          alogNet(url);
          const r = new (require("events").EventEmitter)();
          Object.assign(r, { write() { return true; }, end() { return r; }, destroy() { return r; }, abort() {}, setTimeout() { return r; }, setHeader() {}, getHeader() {}, removeHeader() {}, setNoDelay() {}, setSocketKeepAlive() {} });
          process.nextTick(() => r.emit("error", new Error(NET_MSG)));
          return r;
        }
        return orig.apply(this, arguments);
      };
    }
  }
}
/* Programs the app starts (12-17): yt-dlp, ffmpeg, git, Python, curl… go online by themselves, so with the switch off
 * they start with every offline setting such tools read: their web traffic is sent to a proxy that doesn't exist
 * (HTTP_PROXY and friends, which yt-dlp, ffmpeg, curl, git, pip and Python follow), Hugging Face and pip offline. This
 * PC stays direct (NO_PROXY), so a tool talking to 127.0.0.1 still works. A program that ignores
 * these settings isn't stopped by them: the feature that starts it should ask the switch itself. */
const DEAD_PROXY = "http://127.0.0.1:9", NO_PROXY = "127.0.0.1,localhost,::1,.local";
/* Another aGolden app started this way (the Hub opening Music, say) got these settings too, so its own tools stayed
 * offline even with its own switch on (12-20). offlineEnv keeps the real values in AG_NET_SAVED, and every app puts
 * them back as it starts: from then on only its own switch decides what its programs get. */
const NET_KEYS = ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "http_proxy", "https_proxy", "all_proxy", "NO_PROXY", "no_proxy",
  "HF_HUB_OFFLINE", "TRANSFORMERS_OFFLINE", "HF_DATASETS_OFFLINE", "PIP_NO_INDEX", "GIT_TERMINAL_PROMPT"];
if (process.env.AG_NET_SAVED) {
  try {
    const was = JSON.parse(process.env.AG_NET_SAVED);
    for (const k of NET_KEYS) delete process.env[k];
    for (const k of NET_KEYS) if (typeof was[k] === "string") process.env[k] = was[k];
  } catch {}
  delete process.env.AG_NET_SAVED;
}
function offlineEnv(env) {
  const base = env || process.env, was = {};
  if (!base.AG_NET_SAVED) for (const k of NET_KEYS) if (typeof base[k] === "string") was[k] = base[k];
  return Object.assign({}, base, { AG_NET_SAVED: base.AG_NET_SAVED || JSON.stringify(was), HTTP_PROXY: DEAD_PROXY, HTTPS_PROXY: DEAD_PROXY, ALL_PROXY: DEAD_PROXY, http_proxy: DEAD_PROXY,
    https_proxy: DEAD_PROXY, all_proxy: DEAD_PROXY, NO_PROXY, no_proxy: NO_PROXY, HF_HUB_OFFLINE: "1", TRANSFORMERS_OFFLINE: "1",
    HF_DATASETS_OFFLINE: "1", PIP_NO_INDEX: "1", GIT_TERMINAL_PROMPT: "0" });
}
exports.offlineEnv = offlineEnv;
if (!global.agNetChild) {
  global.agNetChild = true;
  const cp = require("child_process");
  for (const fn of ["spawn", "spawnSync", "execFile", "execFileSync", "exec", "execSync", "fork"]) {
    const orig = cp[fn]; if (typeof orig !== "function") continue;
    cp[fn] = function () {
      const a = Array.prototype.slice.call(arguments);
      try {
        if (netOff()) {
          let i = 1; if (fn !== "exec" && fn !== "execSync" && Array.isArray(a[1])) i = 2;      // (cmd, [args], options, cb)
          if (a[i] && typeof a[i] === "object" && !Array.isArray(a[i])) a[i] = Object.assign({}, a[i], { env: offlineEnv(a[i].env) });
          else if (a[i] == null) a[i] = { env: offlineEnv() };
          else if (typeof a[i] === "function") a.splice(i, 0, { env: offlineEnv() });
        }
      } catch {}
      return orig.apply(this, a);
    };
  }
}
/* The pages too (12-17): every web request from the app's windows (and any web view it opens) asks the same question,
 * so a page's own fetch, picture or download is refused the same way. Electron keeps one such hook per session, so an
 * app's own onBeforeRequest isn't replaced: it runs after this check, for the addresses it asked for. */
try {
  const { app, session } = require("electron");
  if (app && session && !global.agNetPages) {
    global.agNetPages = true;
    const ALL = ["http://*/*", "https://*/*", "ws://*/*", "wss://*/*"];
    const pat = (x) => new RegExp("^" + String(x).replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$", "i");
    const hook = (ses) => {
      if (!ses || ses.agNetHooked) return; ses.agNetHooked = true;
      const wr = ses.webRequest, orig = wr.onBeforeRequest.bind(wr); let theirs = null;
      orig({ urls: ALL }, (d, cb) => {
        if (!netAllowed(d.url)) { alogNet(d.url); return cb({ cancel: true }); }
        if (theirs && theirs.re.some((r) => r.test(d.url))) { try { return theirs.fn(d, cb); } catch { return cb({}); } }
        cb({});
      });
      wr.onBeforeRequest = function (a, b) {
        const fn = typeof a === "function" ? a : b, f = typeof a === "function" ? null : a;
        theirs = typeof fn === "function" ? { fn, re: (f && f.urls && f.urls.length ? f.urls : ["*"]).map(pat) } : null;
      };
    };
    app.whenReady().then(() => hook(session.defaultSession)).catch(() => {});
    app.on("session-created", hook);
  }
} catch {}
// one line a minute at most, with the host only (never the whole address)
let netLogAt = 0;
function alogNet(u) { if (Date.now() - netLogAt < 60000) return; netLogAt = Date.now(); let h = ""; try { h = new URL(String(u)).hostname; } catch {} try { console.log("[internet off] refused " + h); } catch {} }

