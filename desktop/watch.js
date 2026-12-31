/* aGoldenDiagnose: watching games and building crash reports.
 *
 * The reader (win-reader.js on Windows, linux-helper.js on Linux, both run by the app's own exe) tells this file when a game starts, sends a sample of what it is using every
 * couple of seconds, and says when it ends and with which exit code. When a game ends badly this file asks the helper
 * for what Windows wrote down about it (event log), finds the log and dump files written during the session, copies
 * them next to the report, reads them for the lines that matter and saves everything as one report:
 *
 *   Documents\aGoldenDiagnose\<Game>\<date time>\report.json   the report      timeline.jsonl   the samples
 *                                               \files\...     the logs and dumps that were collected
 *                                               \summary.txt   the report as plain text
 */
const tt = (s) => { try { return require("./i18n-main").t(s); } catch { return s; } };      // the app's language (kit i18n-main.js)
const { app, ipcMain, shell, Notification, safeStorage } = require("electron");
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");
const A = require(path.join(__dirname, "web", "analyze.js"));
const AUTOSTART = require("./autostart");
const LINUX = process.platform === "linux";
const RUN = LINUX ? require("./linux-runs") : null;          // Linux: games started through the Steam launch option
if (RUN) RUN.moveOld();          // ~/.local/share/aGoldenDiagnose → ~/aGolden/aGoldenDiagnose, once
// The copy given to other people asks, when exporting a report, whether to hide the user name and PC name in the .zip (the build flips this).
const SHARED = true;
const PC = require("./pc");          // the PC tab: the PC itself and the internet, incidents, keep alive

const DATA_NAME = "aGoldenDiagnose";          // reports and logs: before, Documents\<this name>
// reports and logs: the app's files folder (C:\aGolden\<app>\Files beside the app; public: Documents\aGolden\<app>\Files),
// or Documents\<DATA_NAME> while it already holds them (nothing is moved by itself)
const DATA = require("./savedir").home(DATA_NAME, "");
const CFG_FILE = path.join(app.getPath("userData"), "diagnose.json");
const DUMP_DIR = path.join(DATA, "_dumps");

/* Older games read file and folder names with Windows' older "language for non-Unicode programs" setting (the ANSI
 * code page). A name with characters outside it can't be opened by them, and a game scanning a folder that holds one
 * (its mods, music, saves…) can fail or crash. Any game: if its program uses the older way of listing folders, the
 * game's own folder and the Documents folders it wrote to while it ran are checked. Only names are read: nothing is
 * renamed, moved or sent. */
const CP1252_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
function ansiCodePage() {          // in the background: the window and the watcher keep going while reg answers
  return new Promise((res) => { try { require("child_process").execFile("reg", ["query", "HKLM\\SYSTEM\\CurrentControlSet\\Control\\Nls\\CodePage", "/v", "ACP"], { encoding: "utf8", windowsHide: true, timeout: 5000 }, (err, o) => { const m = !err && /ACP\s+REG_SZ\s+(\d+)/.exec(o || ""); res(m ? +m[1] : 0); }); } catch { res(0); } });
}
// does the game's program list folders the older way (FindFirstFileA / FindFirstFileExA in what it uses)?
// Only the program's import lists are read (its headers, then the names it imports: a few KB), never the whole file:
// games are often several GB. Works for 32- and 64-bit programs, normal and delay-loaded imports.
const ANSI_IMPORTS = new Set(["FindFirstFileA", "FindFirstFileExA"]);
async function usesAnsiFolders(exe) {
  let fh; try { fh = await fs.promises.open(exe, "r"); } catch { return false; }
  try {
    const PAGE = 65536, pages = new Map();          // small reads, cached by 64 KB page (import names sit close together)
    const read = async (at, len) => {
      const out = Buffer.alloc(len); let done = 0;
      while (done < len) {
        const p = Math.floor((at + done) / PAGE); let b = pages.get(p);
        if (!b) { if (pages.size > 256) pages.clear(); b = Buffer.alloc(PAGE); const r = await fh.read(b, 0, PAGE, p * PAGE); b = b.subarray(0, r.bytesRead); pages.set(p, b); }
        const from = at + done - p * PAGE; if (from >= b.length) break;
        const n = Math.min(len - done, b.length - from); b.copy(out, done, from, from + n); done += n;
      }
      return out.subarray(0, done);
    };
    const dos = await read(0, 64); if (dos.length < 64 || dos.readUInt16LE(0) !== 0x5a4d) return false;
    const pe = dos.readUInt32LE(0x3c), fh0 = await read(pe, 24); if (fh0.length < 24 || fh0.readUInt32LE(0) !== 0x4550) return false;
    const nSec = fh0.readUInt16LE(6), optSize = fh0.readUInt16LE(20), opt = await read(pe + 24, optSize);
    const magic = opt.length >= 2 ? opt.readUInt16LE(0) : 0, wide = magic === 0x20b; if (magic !== 0x10b && !wide) return false;
    const ddAt = wide ? 112 : 96, nDirs = opt.length >= ddAt ? opt.readUInt32LE(ddAt - 4) : 0, base = wide ? Number(opt.readBigUInt64LE(24)) : opt.readUInt32LE(28);
    const dir = (i) => (i < nDirs && opt.length >= ddAt + i * 8 + 8 ? opt.readUInt32LE(ddAt + i * 8) : 0);
    const secs = await read(pe + 24 + optSize, nSec * 40), hdrs = opt.length >= 64 ? opt.readUInt32LE(60) : 0;
    const off = (rva) => { for (let i = 0; i + 40 <= secs.length; i += 40) { const va = secs.readUInt32LE(i + 12), sz = Math.max(secs.readUInt32LE(i + 8), secs.readUInt32LE(i + 16)); if (rva >= va && rva < va + sz) return rva - va + secs.readUInt32LE(i + 20); } return rva < hdrs ? rva : -1; };
    const nameAt = async (rva) => { const o = off(rva + 2); if (o < 0) return ""; const b = await read(o, 24), z = b.indexOf(0); return b.toString("latin1", 0, z < 0 ? b.length : z); };
    // the names one import list points at (each entry: a name's place, or a number when imported by number)
    const listHas = async (rva, sub) => {
      const w = wide ? 8 : 4; let o = off(rva); if (o < 0) return false;
      for (let n = 0; n < 65536; n += 512) {
        const b = await read(o + n * w, 512 * w);
        for (let i = 0; i + w <= b.length; i += w) {
          const v = wide ? b.readBigUInt64LE(i) : BigInt(b.readUInt32LE(i)); if (v === 0n) return false;
          if (v >> BigInt(w * 8 - 1)) continue;          // imported by number, not by name
          if (ANSI_IMPORTS.has(await nameAt(Number(v) - sub))) return true;
        }
        if (b.length < 512 * w) return false;
      }
      return false;
    };
    const imp = dir(1); if (imp) { const o = off(imp); if (o >= 0) for (let i = 0; i < 4096; i++) {          // normal imports
      const d = await read(o + i * 20, 20); if (d.length < 20 || d.every((x) => x === 0)) break;
      if (await listHas(d.readUInt32LE(0) || d.readUInt32LE(16), 0)) return true;
    } }
    const dl = dir(13); if (dl) { const o = off(dl); if (o >= 0) for (let i = 0; i < 4096; i++) {          // delay-loaded imports
      const d = await read(o + i * 32, 32); if (d.length < 32 || d.every((x) => x === 0)) break;
      const rvas = d.readUInt32LE(0) & 1, sub = rvas ? 0 : base;          // very old linkers wrote addresses, not places
      const t = d.readUInt32LE(16); if (t && await listHas(t - sub, sub)) return true;
    } }
    return false;
  } catch { return false; } finally { try { await fh.close(); } catch {} }
}
async function ansiNames(s, start) {
  if (!(await usesAnsiFolders(s.path))) return { checked: false, why: "unicode" };
  const acp = await ansiCodePage();
  // only a Western (1252) setting can be checked exactly here; with any other setting nothing is listed
  if (acp !== 1252) return { checked: false, why: "acp", acp };
  const readable = (name) => [...name].every((c) => c.charCodeAt(0) < 256 || CP1252_EXTRA.includes(c));
  let docs = ""; try { docs = require("electron").app.getPath("documents"); } catch {}
  if (!docs) docs = path.join(os.homedir(), "Documents");
  const roots = [];
  if (s.dir) roots.push({ dir: s.dir, label: "the game's folder" });
  // the Documents folders the game wrote to while it ran (its saves, mods, music…), also inside "My Games"
  for (const base of [docs, path.join(docs, "My Games")]) {
    let list = []; try { list = await fs.promises.readdir(base, { withFileTypes: true }); } catch {}
    for (const e of list) {
      if (!e.isDirectory() || e.name === "My Games") continue;
      const d = path.join(base, e.name);
      try { if ((await fs.promises.stat(d)).mtimeMs >= start - 60000 || await recentInside(d, start)) roots.push({ dir: d, label: "Documents\\" + path.relative(docs, d) }); } catch {}
    }
  }
  const bad = []; let seen = 0;
  for (const r of roots) {
    await (async function walk(d, depth, rel) {          // folder by folder in the background: the window keeps answering
      let list = []; try { list = await fs.promises.readdir(d, { withFileTypes: true }); } catch { return; }
      for (const e of list) {
        if (++seen > 40000) return;
        const shown = r.label + "\\" + (rel ? rel + "\\" : "") + e.name;
        if (!readable(e.name)) bad.push(shown + (e.isDirectory() ? "\\" : ""));
        if (e.isDirectory() && depth < 4) await walk(path.join(d, e.name), depth + 1, rel ? rel + "\\" + e.name : e.name);
      }
    })(r.dir, 0, "");
  }
  return { checked: true, acp, folders: roots.map((r) => r.label), badCount: bad.length, bad: bad.slice(0, 40) };
}
// a folder whose own date didn't change can still hold files the game just wrote (one level down)
async function recentInside(d, start) {
  try { for (const e of (await fs.promises.readdir(d, { withFileTypes: true })).slice(0, 300)) { const p = path.join(d, e.name); if ((await fs.promises.stat(p)).mtimeMs >= start - 60000) return true; } } catch {}
  return false;
}
let CFG = { games: {}, ignore: [], auto: false, keepNormal: false, keep: 25, interval: 2000, notify: false, startup: false, covers: false };
try { CFG = Object.assign(CFG, JSON.parse(fs.readFileSync(CFG_FILE, "utf8"))); } catch {}
// a game named after its engine or Windows by an older version (see ENGINE_NAME) gets its program's name back, and its
// cover is looked for again under it (names starting Unreal / Unity were never taken that way, so they could be a
// Rename's and are left alone)
setImmediate(() => { let n = 0; for (const g of Object.values(CFG.games || {})) if (g && g.exe && ENGINE_NAME.test(String(g.name || "").trim()) && !/^(unreal|unity|bootstrap|launcher)/i.test(String(g.name).trim())) { g.name = prettyName(g.exe); if (g.art && !g.art.no) delete g.art; n++; } if (n) saveCfg(true); });
const saveCfg = (quiet) => {
  try { fs.mkdirSync(path.dirname(CFG_FILE), { recursive: true }); fs.writeFileSync(CFG_FILE, JSON.stringify(CFG, null, 1)); } catch {}
};
let getWin = () => null, log = () => {};
const tell = (ch, ...a) => { const w = getWin(); if (w && !w.isDestroyed()) w.webContents.send(ch, ...a); };
const safe = (s) => String(s || "game").replace(/[<>:"/\\|?*\x00-\x1f]/g, "").replace(/[. ]+$/, "").trim().slice(0, 60) || "game";
const stamp = (ms) => { const d = new Date(ms), p = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + "." + p(d.getMinutes()) + "." + p(d.getSeconds()); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------- the helper */
let helper = null, helperOk = false, nextId = 1, buf = "";
const pending = new Map();
// Linux: the helper is a script (linux-helper.js) run by Electron's own Node, kept outside the packed app so it can be read and started
const linuxHelper = () => { const un = path.join(process.resourcesPath || "", "app.asar.unpacked", "linux-helper.js"); return fs.existsSync(un) ? un : path.join(__dirname, "linux-helper.js"); };
// Windows: run from C:\Users\<you>\aGolden\aGoldenDiagnose\bin, never from Temp: home.js copies it there out of the app and checks it
// against its SHA-256 before every start (nothing runs if it doesn't match); the source copy only while developing
// Windows: win-reader.js, also run by the app's own exe (no separate program on disk; it asks Windows directly)
const winReader = () => { const un = path.join(process.resourcesPath || "", "app.asar.unpacked", "win-reader.js"); return fs.existsSync(un) ? un : path.join(__dirname, "win-reader.js"); };
const helperPath = () => (LINUX ? linuxHelper() : winReader());
function startHelper() {
  // the helper program earlier versions ran from <app>\bin isn't used any more: it is deleted, so no copy of it stays on this PC
  if (!LINUX) { try { const old = require("path").join(require("./home").bin(), "agd-helper.exe"); if (fs.existsSync(old)) fs.unlinkSync(old); } catch {} }
  if (process.platform !== "win32" && !LINUX) return;
  try { helper = spawn(process.execPath, [helperPath()], { windowsHide: true, stdio: ["pipe", "pipe", "pipe"], env: Object.assign({}, process.env, { ELECTRON_RUN_AS_NODE: "1" }) }); } catch (e) { log("helper didn't start: " + e.message); alog("the watcher didn't start: " + e.message); helper = null; return; }
  helper.stdout.setEncoding("utf8");
  helper.stdout.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (line) { let o = null; try { o = JSON.parse(line); } catch {} if (o) onHelper(o); } } });
  // what the watcher says when it fails (the last 1500 characters) goes into the log, so a failure can be read there
  let errText = ""; helper.stderr.setEncoding("utf8"); helper.stderr.on("data", (d) => { errText = (errText + d).slice(-1500); });
  helper.on("error", (e) => { log("helper error: " + e.message); });
  helper.stdin.on("error", (e) => { log("helper: " + e.message); });          // it closed while a question was on its way: "exit" below answers what waits and starts it again
  helper.on("exit", (code) => {
    if (errText.trim()) { log("watcher said: " + errText.trim()); alog("the watcher said: " + errText.trim().split("\n").slice(-4).join(" | ")); }
    helperOk = false; helper = null; for (const [, p] of pending) p({ ok: false, error: "the watcher stopped" }); pending.clear();
    for (const s of [...live.values()]) lose(s);
    if (!quitting) { log("helper ended (" + code + "), starting it again"); alog("the watcher ended (code " + code + "), starting it again"); setTimeout(startHelper, 3000); }
    tell("diag-update");
  });
  ask("hello").then((r) => { helperOk = !!(r && r.ok); pushWatch(); tell("diag-update"); if (helperOk) { try { PC.helperReady(helperPath()); } catch (e) { log("keep alive: " + e.message); } } });
}
function ask(cmd, args, timeout) {
  return new Promise((res) => {
    if (!helper || !helper.stdin.writable) return res({ ok: false, error: "the watcher isn't running" });
    const id = nextId++, t = setTimeout(() => { pending.delete(id); res({ ok: false, error: "no answer" }); }, timeout || 30000);
    pending.set(id, (r) => { clearTimeout(t); res(r); });
    try { helper.stdin.write(JSON.stringify(Object.assign({ id, cmd }, args || {})) + "\n"); } catch (e) { clearTimeout(t); pending.delete(id); res({ ok: false, error: e.message }); }
  });
}
function pushWatch() {
  const names = Object.values(CFG.games).filter((g) => g.watch !== false).map((g) => g.exe);
  ask("watch", { names, ignore: CFG.ignore.concat(Object.values(CFG.games).filter((g) => g.watch === false).map((g) => g.exe)), auto: CFG.auto ? 1 : 0, interval: CFG.interval });
  if (typeof pushKeepWin === "function") pushKeepWin();
}
function onKeepWin(o) {
}
let lastHelperErr = "";          // the same error every few seconds is written to the log once
function onHelper(o) {
  if (o.re !== undefined) { const p = pending.get(o.re); if (p) { pending.delete(o.re); p(o); } return; }
  if (o.ev === "found") onFound(o); else if (o.ev === "s") onSample(o); else if (o.ev === "exit") onExit(o); else if (o.ev === "keepwin") onKeepWin(o); else if (o.ev === "error") { log("helper: " + o.message); const m = String(o.message || ""); if (m !== lastHelperErr) { lastHelperErr = m; alog("the watcher reported: " + m.slice(0, 1500)); } }
}

/* ---------------------------------------------------------------- sessions (a game being watched right now) */
const live = new Map();          // pid -> session
const keyOf = (exe) => String(exe || "").toLowerCase();
/* What was seen and decided (a game found, how it ended, how it was read) goes to the app's log through the window's own
 * logger, so a missed crash can be looked into afterwards. Only these lines, never file contents. */
const alog = (line) => tell("diag-log", String(line));

function gameRoot(exePath) {     // the game's own folder: up from Binaries\Win64 and the like
  let dir = path.dirname(exePath); const m = /^(.*[\\/]steamapps[\\/]common[\\/][^\\/]+)/i.exec(exePath); if (m) return m[1];
  for (let i = 0; i < 4; i++) { const b = path.basename(dir).toLowerCase(); if (/^(binaries|win64|win32|winGDK|wingdk|linux|bin|bin64|bin32|x64|x86|x86_64|shipping|retail|release|game|engine|system|launcher|client)$/.test(b)) dir = path.dirname(dir); else break; }
  return dir;
}
/* The name a program gives itself (its version info) is the game's name for most games, but some programs carry the
   name of what they were made with: "TVP(KIRIKIRI) 2 core / Scripting Platform for Win32", "Microsoft® Windows® Operating
   System", an engine or a runtime (owner 12-20). Those are never taken: the product name is tried, then the description,
   and with neither the program's own name stays. */
const ENGINE_NAME = /^(unreal|unity|bootstrap|launcher)|kirikiri|\btvp\b|scripting platform|operating system|^microsoft\W*windows|^windows\b|^godot\b|ren'?py|rpg ?maker|^nw\.?js|^node(\.js)?$|^electron\b|^java(\(tm\))?\b|^openjdk|^python\b|game ?maker|^cry ?engine|^adobe air|^love2?d?$|^chromium|^cef\b|^steam\b|^easy ?anti|^battleye|^xbox\b/i;
function verName(v) {
  for (const x of [v && v.product, v && v.description]) { const n = String(x || "").trim(); if (n.length >= 3 && n.length <= 60 && !ENGINE_NAME.test(n)) return n; }
  return "";
}
function prettyName(exe) { return exe.replace(/\.(exe|x86_64|x86|sh|appimage)$/i, "").replace(/[-_.](win64|win32|wingdk|x64|x86|shipping|dx11|dx12|vulkan|retail|final|release|64|32|game|client)\b/gi, "").replace(/[-_.]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim() || exe; }
let hostedServer = () => null;
async function onFound(o) {
  const hs = hostedServer(o);
  const key = hs ? hs.key : keyOf(o.name);
  alog(`found ${o.name} (pid ${o.pid}, ${o.why}) at ${o.path}${CFG.ignore.includes(key) ? " (hidden, left alone)" : ""}`);
  if (!o.name || CFG.ignore.includes(key) || (CFG.games[key] && CFG.games[key].watch === false)) { ask("detach", { pid: o.pid }); return; }
  if (live.has(o.pid)) return;
  let g = CFG.games[key];
  if (!g) { g = CFG.games[key] = { exe: o.name, name: hs ? hs.name : prettyName(o.name), path: o.path, watch: true, added: Date.now(), how: o.why === "library" ? "auto" : "you" }; }
  g.path = o.path || g.path; g.lastSeen = Date.now(); saveCfg();
  const s = { pid: o.pid, key, exe: o.name, path: o.path, dir: hs ? hs.dir : o.path ? gameRoot(o.path) : "", start: o.startMs || Date.now(), title: o.title || "", n: 0, last: null, first: null, stats: { peakWs: 0, peakPm: 0, peakVram: 0, maxGpuTemp: -1, maxGpuPower: -1, minRamFree: -1, maxCommit: -1, cpuSum: 0, gpuSum: 0 }, others: [], modules: null, ver: null, prefix: o.prefix || "", wine: !!o.wine, anc: o.anc || [] };
  // the same game still running from before this app was restarted: carry on in the same report folder
  const again = findOpen().find((x) => x.pid === o.pid && Math.abs(x.start - s.start) < 3000);
  s.folder = again ? again.folder : path.join(DATA, safe(g.name), stamp(s.start));
  try { fs.mkdirSync(s.folder, { recursive: true }); fs.writeFileSync(path.join(s.folder, "live.json"), JSON.stringify({ open: true, pid: s.pid, exe: s.exe, path: s.path, dir: s.dir, start: s.start, key, prefix: s.prefix, wine: s.wine })); } catch (e) { log("couldn't make the report folder: " + e.message); }
  try { s.tl = fs.createWriteStream(path.join(s.folder, "timeline.jsonl"), { flags: "a" }); } catch {}
  // a game started by its own small starter program (an .exe of the same name, often in the game's main folder, which
  // only starts the real one in a subfolder and waits): the two are one game. The starter is marked so it makes no
  // report of its own: its readings are a few MB and no processor, which would look like the game's own.
  const par = o.ppid ? live.get(o.ppid) : null;
  if (par && par.key === key && String(par.exe).toLowerCase() === String(o.name).toLowerCase()) { par.starterOf = o.pid; s.starter = o.ppid; alog(`${o.name} (pid ${o.pid}) was started by ${par.exe} (pid ${o.ppid}) of the same game: that one is treated as its starter`); }
  live.set(o.pid, s);
  log("watching " + o.name + " (pid " + o.pid + ", " + o.why + ")");
  tell("diag-update");
  if (o.path) ask("verinfo", { path: o.path }).then((v) => { if (v && v.ok) { s.ver = v; const nice = verName(v); if (nice && !g.named) { g.name = nice; g.named = true; saveCfg(); tell("diag-update"); } } });
  setTimeout(() => { if (live.get(o.pid) === s) around(s); }, 25000);
  setTimeout(() => { if (live.get(o.pid) === s) ask("modules", { pid: o.pid }).then((m) => { if (m && m.ok) s.modules = m.list; }); }, 60000);
}
/* Programs known to hook into games or to matter when one crashes. */
const NOTABLE = [[/^discord/i, "Discord"], [/^(rtss|rtsshooksloader|encoderserver)/i, "RivaTuner (RTSS)"], [/^msiafterburner/i, "MSI Afterburner"], [/^gameoverlayui/i, "Steam overlay"], [/^(nvidia overlay|nvidia share|nvsphelper)/i, "NVIDIA overlay"], [/^obs(64|32)?\.exe/i, "OBS"], [/^medal/i, "Medal"], [/^overwolf/i, "Overwolf"], [/^(reshade|specialk)/i, "ReShade / Special K"], [/^losslessscaling/i, "Lossless Scaling"], [/^wallpaper(32|64)/i, "Wallpaper Engine"], [/^(icue|corsair)/i, "Corsair iCUE"], [/^(razer|rzsdk|razercentral)/i, "Razer software"], [/^(lghub|lghub_agent)/i, "Logitech G HUB"], [/^(armoury|lightingservice|asus_framework)/i, "ASUS Armoury Crate"], [/^(msi\.center|dragoncenter|mysticlight)/i, "MSI Center"], [/^(steelseries)/i, "SteelSeries GG"], [/^(nahimic|sonicstudio)/i, "Nahimic / Sonic Studio"], [/^processlasso/i, "Process Lasso"], [/^(hwinfo|hwmonitor|aida64)/i, "hardware monitor"], [/^(vmware|virtualbox|vbox)/i, "a virtual machine"], [/^(cheatengine|wemod|vortex|modorganizer|flawless)/i, "a trainer / mod tool"], [/^(avp|avastui|avgui|mbam|ekrn|bdagent|mcshield|nortonsecurity)/i, "third-party antivirus"], [/^(xboxgamebar|gamebar)/i, "Xbox Game Bar"], [/^(playnite|ds4windows|rewasd|joytokey|x360ce|vjoy)/i, "controller / launcher tool"], [/^(sunshine|parsec|moonlight|steamstreaming|anydesk|teamviewer)/i, "streaming / remote desktop"], [/^mangohud/i, "MangoHud"], [/^obs$/i, "OBS"], [/^(goverlay|vkbasalt)/i, "vkBasalt / GOverlay"], [/^(corectrl|lact)$/i, "a graphics-card tuning tool"]];
async function around(s) {
  const r = await ask("allprocs"); if (!r || !r.ok) return;
  const got = new Set(); for (const n of r.list || []) for (const [re, label] of NOTABLE) if (re.test(n)) got.add(label);
  s.others = [...got];
}
function onSample(o) {
  const s = live.get(o.pid); if (!s) return;
  const st = s.stats; s.n++; s.last = o; if (!s.first && o.pm) s.first = o;
  if (o.title) s.title = o.title;
  st.peakWs = Math.max(st.peakWs, o.ws || 0); st.peakPm = Math.max(st.peakPm, o.pm || 0); st.peakVram = Math.max(st.peakVram, o.vram || 0);
  if (o.gt > 0) st.maxGpuTemp = Math.max(st.maxGpuTemp, o.gt); if (o.gp > 0) st.maxGpuPower = Math.max(st.maxGpuPower, o.gp);
  if (o.ramFree >= 0) st.minRamFree = st.minRamFree < 0 ? o.ramFree : Math.min(st.minRamFree, o.ramFree);
  if (o.commit >= 0) st.maxCommit = Math.max(st.maxCommit, o.commit);
  st.cpuSum += o.cpu || 0; st.gpuSum += o.gpu || 0;
  // timeline row: [t, cpu, ramMB, gpu, vramMB, pcCpu, pcMem%, pcVramMB, gpuTemp, notResponding(ms), commit%]
  try { if (s.tl) s.tl.write(JSON.stringify([o.t, o.cpu ?? -1, o.pm ?? -1, o.gpu ?? -1, o.vram ?? -1, o.sc ?? -1, o.sm ?? -1, o.sv ?? -1, o.gt ?? -1, o.hung || 0, o.commit ?? -1]) + "\n"); } catch {}
  if (s.n % 150 === 0) around(s);
  tell("diag-live", { pid: s.pid, key: s.key, cpu: o.cpu, pm: o.pm, gpu: o.gpu, vram: o.vram, gt: o.gt, hung: o.hung, t: o.t });
}
function statsOf(s) {
  const st = s.stats, l = s.last || {}, f = s.first || {}, hours = s.last && s.first ? (s.last.t - s.first.t) / 3600000 : 0;
  return { samples: s.n, peakWs: st.peakWs, peakPm: st.peakPm, peakVram: st.peakVram, maxGpuTemp: st.maxGpuTemp, maxGpuPower: st.maxGpuPower, minRamFree: st.minRamFree, maxCommit: st.maxCommit,
    avgCpu: s.n ? Math.round((st.cpuSum / s.n) * 10) / 10 : -1, avgGpu: s.n ? Math.round((st.gpuSum / s.n) * 10) / 10 : -1,
    lastPm: l.pm ?? 0, lastWs: l.ws ?? 0, lastVram: l.vram ?? 0, lastSysVram: l.sv ?? -1, lastRamFree: l.ramFree ?? -1, lastCommit: l.commit ?? -1, lastCpu: l.cpu ?? -1, lastGpu: l.gpu ?? -1, lastGpuTemp: l.gt ?? -1,
    firstPm: f.pm ?? 0, growMBh: hours > 0.25 && f.pm ? Math.round(((l.pm || 0) - f.pm) / hours) : 0 };
}
async function onExit(o) {
  const s = live.get(o.pid); if (!s) return;
  live.delete(o.pid); try { if (s.tl) s.tl.end(); } catch {}
  tell("diag-update");
  log(s.exe + " ended, code " + o.code + (o.hungMs ? ", not responding for " + o.hungMs + " ms" : ""));
  if (s.starterOf) { alog(`${s.exe} (pid ${s.pid}) ended, code ${A.hex(o.code)}: it only started the game (pid ${s.starterOf}), so it makes no report of its own`); try { fs.rmSync(s.folder, { recursive: true, force: true }); } catch {} return; }
  try { await finish(s, await exitOf(s, o), o.t || Date.now()); if (s.run) RUN.done(s.run); } catch (e) { log("report failed: " + (e && e.stack ? e.stack : e)); alog("report for " + s.exe + " failed: " + (e && e.stack ? e.stack : e)); tell("diag-closed", { name: s.exe, error: String((e && e.message) || e).slice(0, 200) }); }
}
async function exitOf(s, o) {
  const exit = { code: o.code >>> 0, hex: A.hex(o.code), hungMs: o.hungMs || 0, hungTotalMs: o.hungTotalMs || 0, how: "exit", unknown: !!o.unknownCode };
  if (!RUN) return exit;
  // started through the Steam launch option: the script knows how it really ended
  const r = await RUN.waitFor(s.anc); if (!r) return exit;
  s.run = r; alog(`${s.exe}: the launch option recorded exit code ${r.code}`);
  return Object.assign(exit, RUN.exit(r));
}
/** Linux: a game started through the launch option ended with an error while it wasn't being watched (the app was closed,
 *  or watching was off): the report is made from what the run left behind. */
async function reportRun(r) {
  const g0 = RUN.gameOf(r); if (!g0) { RUN.done(r); return; }
  const key = keyOf(g0.name); if (CFG.ignore.includes(key) || (CFG.games[key] && CFG.games[key].watch === false)) { RUN.done(r); return; }
  const g = CFG.games[key];
  const s = { pid: r.pid, key, exe: g0.name, path: g0.path, dir: gameRoot(g0.path), prefix: g0.prefix, wine: g0.wine, start: r.start, n: 0, last: null, first: null, stats: { peakWs: 0, peakPm: 0, peakVram: 0, maxGpuTemp: -1, maxGpuPower: -1, minRamFree: -1, maxCommit: -1, cpuSum: 0, gpuSum: 0 }, others: [], modules: null, ver: null, run: r };
  s.folder = path.join(DATA, safe(g ? g.name : prettyName(g0.name)), stamp(s.start));
  alog(`${s.exe}: a launch-option run ended with code ${r.code} while it wasn't watched; making its report`);
  try { await finish(s, Object.assign({ hungMs: 0, hungTotalMs: 0, how: "exit" }, RUN.exit(r)), r.end); } catch (e) { log("run report failed: " + e); } finally { RUN.done(r); }
}
/** The watcher (or this app) stopped while the game was running: nothing more will be known about how it ended. */
function lose(s) { live.delete(s.pid); try { if (s.tl) s.tl.end(); } catch {} }
function findOpen() {          // report folders left "open": the app or the PC went down while a game was being watched
  const out = [];
  try { for (const g of fs.readdirSync(DATA)) { if (g.startsWith("_")) continue; const gd = path.join(DATA, g); let subs = []; try { subs = fs.readdirSync(gd); } catch { continue; }
    for (const d of subs) { const f = path.join(gd, d); if (fs.existsSync(path.join(f, "live.json")) && !fs.existsSync(path.join(f, "report.json"))) { try { const j = JSON.parse(fs.readFileSync(path.join(f, "live.json"), "utf8")); j.folder = f; out.push(j); } catch {} } } } } catch {}
  return out;
}
async function closeLost() {
  for (const j of findOpen()) {
    if ([...live.values()].some((s) => s.folder === j.folder)) continue;
    const s = { pid: j.pid, key: j.key || keyOf(j.exe), exe: j.exe, path: j.path, dir: j.dir, prefix: j.prefix || "", wine: !!j.wine, start: j.start, folder: j.folder, n: 0, last: null, first: null, stats: { peakWs: 0, peakPm: 0, peakVram: 0, maxGpuTemp: -1, maxGpuPower: -1, minRamFree: -1, maxCommit: -1, cpuSum: 0, gpuSum: 0 }, others: [], modules: null, ver: null };
    let end = j.start;
    try { for (const line of fs.readFileSync(path.join(j.folder, "timeline.jsonl"), "utf8").split("\n")) { if (!line) continue; let a; try { a = JSON.parse(line); } catch { continue; } const o = { t: a[0], cpu: a[1], pm: a[2], gpu: a[3], vram: a[4], sc: a[5], sm: a[6], sv: a[7], gt: a[8], hung: a[9], commit: a[10], ramFree: -1 }; s.n++; s.last = o; if (!s.first) s.first = o; end = a[0]; s.stats.peakPm = Math.max(s.stats.peakPm, o.pm || 0); s.stats.peakVram = Math.max(s.stats.peakVram, o.vram || 0); if (o.gt > 0) s.stats.maxGpuTemp = Math.max(s.stats.maxGpuTemp, o.gt); s.stats.cpuSum += Math.max(0, o.cpu); s.stats.gpuSum += Math.max(0, o.gpu); } } catch {}
    try { await finish(s, { code: 0, hex: "", hungMs: 0, hungTotalMs: 0, how: "lost" }, end); } catch (e) { log("lost report failed: " + e); }
  }
}

/* ---------------------------------------------------------------- building the report */
const GENERIC = new Set(["game", "games", "launcher", "client", "win64", "win32", "shipping", "binaries", "bin", "x64", "x86", "the", "and", "studios", "studio", "entertainment", "interactive", "software", "corporation", "inc", "ltd", "llc", "gmbh", "limited", "company", "engine", "unreal", "unity", "application", "player", "steam", "data", "app", "apps", "program", "files", "retail", "release", "final", "edition", "windows", "microsoft"]);
/* Crash handlers: programs a game starts when it crashes, which write the dump and the crash log (and often show a
   "the game crashed" window). Unity's and Unreal's are known by name; any other one counts only when it runs from
   the game's own folder (browsers and chat apps have crash handlers of their own). */
const ENGINE_HANDLERS = /^(unitycrashhand|crashreportclie)/i;      // the start only: Linux cuts process names at 15 letters
const OTHER_HANDLERS = /crash.?(handler|report|sender|send|reporter|uploader)|^crashpad|^bugsplat|^bssndrpt|^sentry/i;
async function crashHandlers(s) {
  const r = await ask("procs", {}, 15000); if (!r || !r.ok) return [];
  const dir = String(s.dir || "").toLowerCase(), out = [];
  for (const p of r.list || []) {
    const n = String(p.name || ""), pth = String(p.path || "").toLowerCase();
    if (ENGINE_HANDLERS.test(n) || (OTHER_HANDLERS.test(n) && dir && pth.startsWith(dir))) out.push(n);
  }
  return [...new Set(out)];
}
function tokensFor(s, g) {
  const t = new Set(), add = (x) => { x = String(x || "").toLowerCase().trim(); if (x.length >= 4 && !GENERIC.has(x)) t.add(x); };
  const base = s.exe.replace(/\.(exe|x86_64|x86)$/i, ""); add(base); add(base.replace(/[-_.](win64|win32|wingdk|x64|x86|shipping|dx11|dx12|vulkan|retail|final|release)\b/gi, "").replace(/[-_.]+$/, ""));
  if (s.dir) add(path.basename(s.dir));
  for (const n of [g && g.name, s.ver && s.ver.product]) { if (!n) continue; add(n); add(String(n).replace(/[^a-z0-9]/gi, "")); const w = String(n).split(/[^a-z0-9]+/i).filter((x) => x.length >= 5 && !GENERIC.has(x.toLowerCase())); if (w.length === 1) add(w[0]); }
  if (s.ver && s.ver.company) { const c = String(s.ver.company).replace(/,?\s*(inc|ltd|llc|gmbh|corp|corporation|co|s\.?a\.?|limited)\.?$/i, "").trim(); add(c); add(c.replace(/[^a-z0-9]/gi, "")); }
  return [...t].slice(0, 10);
}
async function readText(file, max) {          // a collected log as text (UTF-16 logs too): only its last `max` bytes are read
  let b; try { const fh = await fs.promises.open(file, "r"); try { const size = (await fh.stat()).size, n = Math.min(size, max); b = Buffer.alloc(n); b = b.subarray(0, (await fh.read(b, 0, n, size - n)).bytesRead); } finally { await fh.close(); } } catch { return ""; }
  if (b.length >= 2 && b[0] === 0xff && b[1] === 0xfe) return b.toString("utf16le");
  let zeros = 0; const n = Math.min(b.length, 2000); for (let i = 1; i < n; i += 2) if (b[i] === 0) zeros++;
  return zeros > n / 4 ? b.toString("utf16le") : b.toString("utf8");
}
const isText = (name) => !/\.(dmp|mdmp|hdmp)$/i.test(name);
let sysCache = null;
async function finish(s, exit, end) {
  const g = CFG.games[s.key] || { exe: s.exe, name: prettyName(s.exe) };
  const lost = exit.how === "lost";
  if (!lost) await sleep(6000);                   // Windows and the game's crash reporter need a moment to write their files
  // A crash handler still open after the game ended (Unity's, Unreal's, or one in the game's own folder) means the
  // game crashed, even when it ended with code 0; its report is read only once it's done writing (up to 90 s).
  const handlers = lost ? [] : await crashHandlers(s);
  if (handlers.length) {
    alog(`${s.exe}: crash handler running after it ended: ${handlers.join(", ")}; waiting for it to finish`);
    for (let i = 0; i < 45; i++) { await sleep(2000); if (!(await crashHandlers(s)).length) break; }
    await sleep(1500);
  }
  const evr = await ask("events", { from: s.start - 5000, to: Date.now() + 1000 }, 40000);
  const events = ((evr && evr.list) || []).sort((a, b) => a.t - b.t);
  const exeLow = s.exe.toLowerCase(), mine = (e) => (e.data || []).concat([e.message || ""]).some((d) => String(d).toLowerCase().includes(exeLow));
  const evidence = lost || exit.code !== 0 || exit.hungMs >= 5000 || events.some((e) => (/^Application (Error|Hang)$/.test(e.provider) && mine(e)) || ((e.provider === "Display" || /^nvlddmkm|^amdkmdag/i.test(e.provider)) && e.t >= end - 60000 && e.t <= end + 20000));
  alog(`${s.exe} ended: code ${exit.code}${exit.hex ? " (" + exit.hex + ")" : ""}, how ${exit.how || "exit"}, hung ${exit.hungMs || 0} ms, ${s.n} samples, ${events.length} Windows events, evidence from Windows: ${evidence}`);
  // No early "it simply closed" any more: a game whose own crash reporter catches the crash ends with code 0 and no
  // Windows error, and the only proof is in the files it wrote. Those are looked at first; see the check after the reading.
  if (lost && !events.some((e) => e.provider === "BugCheck" || (e.provider === "Microsoft-Windows-Kernel-Power" && e.id === 41) || e.provider === "Microsoft-Windows-WER-SystemErrorReporting") && s.n < 5) { try { fs.rmSync(s.folder, { recursive: true, force: true }); } catch {} return; }
  tell("diag-building", { key: s.key, name: g.name });
  // files written during the session
  const tokens = tokensFor(s, g), E = process.env, up = E.USERPROFILE || os.homedir(), docs = app.getPath("documents");
  const roots = [];
  if (s.dir) roots.push({ path: s.dir, depth: 6, needToken: false, kind: "game" });
  if (LINUX) {
    // a game run through Proton / Wine keeps its "Windows" folders inside its own prefix; a Linux game uses the usual places in your home folder
    if (s.prefix) { let users = []; try { users = fs.readdirSync(path.join(s.prefix, "drive_c", "users")).filter((u) => u !== "Public"); } catch {} for (const u of users) for (const sub of [["AppData", "Local"], ["AppData", "LocalLow"], ["AppData", "Roaming"], ["Documents"], ["Saved Games"]]) roots.push({ path: path.join(s.prefix, "drive_c", "users", u, ...sub), depth: 5, needToken: sub[0] === "Documents", kind: "game" }); }
    const home = os.homedir(), cfg = E.XDG_CONFIG_HOME || path.join(home, ".config"), data = E.XDG_DATA_HOME || path.join(home, ".local", "share");
    roots.push({ path: RUN.dir, depth: 0, needToken: false, kind: "game", match: "^steam-\\d+\\.log$" }); roots.push({ path: home, depth: 0, needToken: false, kind: "game", match: "^steam-\\d+\\.log$" });          // Proton's own log
    roots.push({ path: path.join(cfg, "unity3d"), depth: 3, needToken: true, kind: "game" }); roots.push({ path: cfg, depth: 3, needToken: true, kind: "game" }); roots.push({ path: data, depth: 3, needToken: true, kind: "game" }); roots.push({ path: docs, depth: 4, needToken: true, kind: "game" });
  } else
  for (const p of [E.LOCALAPPDATA, E.APPDATA, path.join(up, "AppData", "LocalLow"), docs, path.join(up, "Saved Games")]) if (p) roots.push({ path: p, depth: 5, needToken: true, kind: "game" });
  // crash reports some engines leave in the Temp folder (Unity: Temp\<company>\<game>\Crashes\Crash_<date>\)
  if (!LINUX && (E.TEMP || E.TMP)) roots.push({ path: E.TEMP || E.TMP, depth: 5, needToken: true, kind: "game" });
  roots.push({ path: DUMP_DIR, depth: 0, needToken: true, kind: "dump" });
  if (E.LOCALAPPDATA) { roots.push({ path: path.join(E.LOCALAPPDATA, "CrashDumps"), depth: 0, needToken: true, kind: "dump" }); roots.push({ path: path.join(E.LOCALAPPDATA, "Microsoft", "Windows", "WER"), depth: 2, needToken: true, kind: "wer" }); roots.push({ path: path.join(E.LOCALAPPDATA, "Temp"), depth: 2, needToken: true, kind: "game" }); }
  if (E.PROGRAMDATA) roots.push({ path: path.join(E.PROGRAMDATA, "Microsoft", "Windows", "WER"), depth: 2, needToken: true, kind: "wer" });
  const sc = await ask("scan", { roots, tokens, from: s.start - 2000, to: Date.now() + 1000 }, 60000);
  if (!evr || !evr.ok || !sc || !sc.ok) alog(`${s.exe}: reading Windows' event log ${evr && evr.ok ? "worked" : "failed (" + ((evr && evr.error) || "no answer") + ")"}, searching for files ${sc && sc.ok ? "worked" : "failed (" + ((sc && sc.error) || "no answer") + ")"}, watcher running: ${helperOk}`);
  let found = (sc && sc.result && sc.result.files) || [];
  found = found.filter((f) => !f.path.toLowerCase().startsWith(DATA.toLowerCase() + path.sep) || f.path.toLowerCase().startsWith(DUMP_DIR.toLowerCase()));
  { const seenPath = new Set(); found = found.filter((f) => { const k = f.path.toLowerCase(); if (seenPath.has(k)) return false; seenPath.add(k); return true; }); }      // one folder can be reached from two starting points
  found.sort((a, b) => (/dump/.test(b.kind) - /dump/.test(a.kind)) || b.mtime - a.mtime);
  found = found.slice(0, 60);
  const runLog = s.run && RUN ? RUN.files(s.run) : []; found = runLog.concat(found);          // what the game printed (launch option)
  const filesDir = path.join(s.folder, "files");
  const sameDumps = [];
  // a crash dump an earlier report of this game already holds (same file, same size, same time) is not copied again
  { const had = new Map(); for (const r of listReports().filter((r) => r.exe && keyOf(r.exe) === keyOf(s.exe)).slice(0, 10)) { try { for (const f of JSON.parse(fs.readFileSync(path.join(folderOf(r.id), "report.json"), "utf8")).files || []) if ((f.name || /removed to save space/.test(f.skipped || "")) && /\.(dmp|mdmp|hdmp)$/i.test(f.name || f.orig || "")) had.set(String(f.orig).toLowerCase() + "|" + f.size + "|" + f.mtime, r.id); } catch {} }
    if (had.size) found = found.filter((f) => { const k = String(f.path).toLowerCase() + "|" + f.size + "|" + Math.round(f.mtime || 0); if (!had.has(k)) return true; sameDumps.push(f); return false; }); }
  const cp = found.length ? await ask("copy", { files: found, dest: filesDir, maxBytes: 400e6, tailBytes: 4e6 }, 120000) : { files: [] };
  for (const f of (cp && cp.files) || []) if (runLog.some((x) => x.path === f.orig) && f.name) { try { fs.renameSync(path.join(filesDir, f.name), path.join(filesDir, "game console.log")); f.name = "game console.log"; } catch {} }
  const files = ((cp && cp.files) || []).map((f) => ({ name: f.name, orig: f.orig, size: f.size, mtime: f.mtime || 0, kind: f.kind || "log", cut: !!f.cut, skipped: f.skipped || "" }))
    .concat(sameDumps.map((f) => ({ name: "", orig: f.path, size: f.size, mtime: Math.round(f.mtime || 0), kind: f.kind || "dump", cut: false, skipped: "same crash dump as an earlier report: not copied again (read where it is)" })));
  // crash dumps: what and where
  const dumps = [];
  for (const f of files) if (f.name && /\.(dmp|mdmp)$/i.test(f.name)) { const d = await ask("dump", { path: path.join(filesDir, f.name) }, 20000); if (d && d.ok) dumps.push(Object.assign({ name: f.name }, d, { modules: undefined, re: undefined })); }
  for (const f of sameDumps) if (/\.(dmp|mdmp)$/i.test(f.path)) { const d = await ask("dump", { path: f.path }, 20000); if (d && d.ok) dumps.push(Object.assign({ name: path.basename(f.path) }, d, { modules: undefined, re: undefined })); }
  // the lines that matter in the text logs
  const logHits = [];
  for (const f of files) { if (!f.name || !isText(f.name) || logHits.length > 80) continue; const hits = A.scanLog(await readText(path.join(filesDir, f.name), 5e6), 12, 5000); for (const h of hits) logHits.push(Object.assign({ file: f.name }, h)); f.hits = hits.length; }
  const sys = await ask("sysinfo", {}, 15000); if (sys && sys.ok) sysCache = sys.info;
  const ld = await ask("localdumps", { exe: s.exe, mode: "get" }, 8000);
  const report = { v: 1, platform: LINUX ? "linux" : "windows", id: path.relative(DATA, s.folder).replace(/\\/g, "/"), made: Date.now(),
    game: { name: g.name, exe: s.exe, path: s.path, dir: s.dir, version: s.ver ? s.ver.version : "", company: s.ver ? s.ver.company : "", product: s.ver ? s.ver.product : "", wine: !!s.wine },
    start: s.start, end, title: s.title || "", exit, stats: statsOf(s), events, files, dumps, logHits, system: sysCache || {}, others: s.others || [],
    crashHandler: handlers,
    modules: (s.modules || []).map((m) => m.replace(/^.*[\\/]/, "")).slice(0, 400), localDumps: ld && ld.ok ? { on: !!ld.on } : null, scan: sc && sc.result ? { dirs: sc.result.dirs, ms: sc.result.ms, tokens } : null };
  if (!LINUX && exit && exit.how !== "lost" && exit.code !== 0) { try { report.ansiNames = await ansiNames(s, s.start); } catch (e) { alog("names check: " + e.message); } }
  // files a crash leaves behind, even when the dump itself can't be read: any dump, or anything from a crash reporter's folder
  { const st = steamApp(s.path); if (st) { report.game.steam = st.id; if (LINUX) { const pv = protonOf(st); if (pv) report.game.proton = pv; } } }
  report.crashFiles = files.filter((f) => f.name && (/\.(dmp|mdmp|hdmp)$/i.test(f.name) || /crashcontext|[\\/]crashes[\\/]|[\\/]crashreport|crashdumps[\\/]|[\\/]crash_?reports?[\\/]/i.test(f.orig || ""))).map((f) => f.name).slice(0, 12);
  const a = A.analyze(report);
  report.verdict = { kind: a.kind, title: a.title, why: a.why, module: a.module, errName: a.errName };
  alog(`${s.exe} read as "${a.kind}" (${a.title}); files ${files.filter((f) => f.name).length}, dumps ${dumps.length}, log lines ${logHits.length}, folders searched ${sc && sc.result ? sc.result.dirs : "?"}, tokens ${tokens.join(",")}`);
  if (a.kind === "normal" && !CFG.keepNormal && !lost) { try { fs.rmSync(s.folder, { recursive: true, force: true }); } catch {} g.lastOk = end; g.sessions = (g.sessions || 0) + 1;
    // a line for the Games tab ("what happened with this game"): when it was played, nothing else; the newest 30 are kept
    g.hist = (g.hist || []).concat([{ s: s.start, e: end }]).slice(-30);
    saveCfg(); tell("diag-update"); tell("diag-closed", { name: g.name }); return; }
  fs.mkdirSync(s.folder, { recursive: true });
  fs.writeFileSync(path.join(s.folder, "report.json"), JSON.stringify(report));
  fs.writeFileSync(path.join(s.folder, "head.json"), JSON.stringify({ id: report.id, game: g.name, exe: s.exe, key: s.key, start: s.start, end, kind: a.kind, title: a.title, why: a.why.slice(0, 300), module: a.module || "", gpu: (mainGpu(report.system) || {}).name || "", drv: (mainGpu(report.system) || {}).driver || "", osb: (report.system || {}).osBuild || (report.system || {}).osVersion || "", files: files.filter((f) => f.name).length }));
  try { fs.writeFileSync(path.join(s.folder, "summary.txt"), require("./i18n-main").text(A.summaryText(report, a)));      /* in the language picked in the app */ fs.unlinkSync(path.join(s.folder, "live.json")); } catch {}
  if (a.kind !== "normal") { g.crashes = (g.crashes || 0) + 1; g.lastCrash = end; g.lastKind = a.kind; }
  g.sessions = (g.sessions || 0) + 1; saveCfg(); prune(g);
  log("report: " + g.name + " -> " + a.kind + " (" + a.title + "), " + files.length + " files, " + events.length + " events");
  tell("diag-update"); tell("diag-report-ready", { id: report.id, name: g.name, title: a.title, kind: a.kind });
  if (CFG.notify && a.kind !== "normal" && Notification.isSupported()) { try { const L = require("./i18n-main"), n = new Notification({ title: g.name + ": " + L.text(a.title), body: L.text(a.why).slice(0, 180), icon: path.join(__dirname, "icon.png") }); n.on("click", () => { const w = getWin(); if (w) { if (w.isMinimized()) w.restore(); w.show(); w.focus(); tell("diag-open", report.id); } }); n.show(); } catch {} }
}
function listReports() {
  const out = [];
  try { for (const g of fs.readdirSync(DATA)) { if (g.startsWith("_")) continue; const gd = path.join(DATA, g); let subs = []; try { if (!fs.statSync(gd).isDirectory()) continue; subs = fs.readdirSync(gd); } catch { continue; }
    for (const d of subs) { try { out.push(JSON.parse(fs.readFileSync(path.join(gd, d, "head.json"), "utf8"))); } catch {} } } } catch {}
  return out.sort((a, b) => b.end - a.end);
}
const BIG_DUMP = 32 * 1048576, SPACE_DEF = 0;      // MB; the shared copy starts with no limit (SPACE_DEF = 0)
function prune(g) { const mine = listReports().filter((r) => r.exe && keyOf(r.exe) === keyOf(g.exe)); for (const r of mine.slice(Math.max(3, CFG.keep || 25))) { try { fs.rmSync(folderOf(r.id), { recursive: true, force: true }); } catch {} }
  for (const r of mine.slice(2)) dropBigDumps(r.id);
  trimSpace(); }
/** Removes the big crash dumps of a report (what they said stays in the report) */
function dropBigDumps(id) {
  try { const dir = folderOf(id), rp = path.join(dir, "report.json"), rep = JSON.parse(fs.readFileSync(rp, "utf8")); let changed = false;
    for (const f of rep.files || []) { if (!f.name || !/\.(dmp|mdmp|hdmp)$/i.test(f.name)) continue; const fp = path.join(dir, "files", f.name); let st; try { st = fs.statSync(fp); } catch { continue; } if (st.size < BIG_DUMP) continue;
      try { fs.unlinkSync(fp); f.skipped = "removed to save space (" + Math.floor(st.size / 1048576) + " MB); what it said is kept in this report"; f.name = ""; changed = true; } catch {} }
    if (changed) { fs.writeFileSync(rp, JSON.stringify(rep)); try { const hp = path.join(dir, "head.json"), h = JSON.parse(fs.readFileSync(hp, "utf8")); h.files = (rep.files || []).filter((f) => f.name).length; fs.writeFileSync(hp, JSON.stringify(h)); } catch {} }
  } catch {} }
/** On start: the same rules for reports made before them (big dumps only in each game's newest 2 reports, the space limit) */
function cleanAll() { const by = {}; for (const r of listReports()) { const k = r.key || keyOf(r.exe || ""); (by[k] = by[k] || []).push(r); } for (const k in by) for (const r of by[k].slice(2)) dropBigDumps(r.id); trimSpace(); }
function dirSize(d) { let n = 0; try { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); try { n += e.isDirectory() ? dirSize(p) : fs.statSync(p).size; } catch {} } } catch {} return n; }
/** All reports together stay under the space limit (Settings → Crash reports): big dumps go first, oldest first, then the oldest reports; the newest report of each game is kept */
function trimSpace() {
  const lim = (CFG.space == null ? SPACE_DEF : CFG.space | 0) * 1048576; if (!lim) return;
  const all = listReports(); let used = all.reduce((t, r) => { try { return t + dirSize(folderOf(r.id)); } catch { return t; } }, 0); if (used <= lim) return;
  const old = all.slice().reverse(), newest = new Set(); for (const r of all) { const k = r.key || keyOf(r.exe || ""); if (!newest.has(k)) { newest.add(k); r._keep = true; } }
  for (const r of old) { if (used <= lim) return; let b; try { b = dirSize(folderOf(r.id)); } catch { continue; } dropBigDumps(r.id); try { used -= b - dirSize(folderOf(r.id)); } catch {} }
  for (const r of old) { if (used <= lim) return; if (r._keep) continue; try { const f = folderOf(r.id), b = dirSize(f); fs.rmSync(f, { recursive: true, force: true }); used -= b; } catch {} } }
function folderOf(id) { const f = path.resolve(DATA, String(id || "")); if (!f.toLowerCase().startsWith(path.resolve(DATA).toLowerCase() + path.sep) || /(^|[\\/])\.\.([\\/]|$)/.test(String(id))) throw new Error("bad report"); return f; }

/* ---------------------------------------------------------------- what the page can ask */
function state() {
  const reports = listReports(), byKey = {};
  for (const r of reports) { const k = r.key || keyOf(r.exe); (byKey[k] = byKey[k] || []).push(r); }
  const games = Object.entries(CFG.games).map(([key, g]) => { const s = [...live.values()].find((x) => x.key === key); const rs = byKey[key] || [];
    return { key, exe: g.exe, name: g.name, steam: g.steam || "", cover: !!g.cover, noArt: !!(g.art && g.art.no), pcgw: g.pcgw || "", path: g.path || "", watch: g.watch !== false, how: g.how || "", lastSeen: g.lastSeen || 0, sessions: g.sessions || 0, hist: Array.isArray(g.hist) ? g.hist.slice(-30) : [], reports: rs.length, last: rs[0] ? { id: rs[0].id, kind: rs[0].kind, title: rs[0].title, end: rs[0].end } : null,
      running: s ? { pid: s.pid, since: s.start, title: s.title, cpu: s.last ? s.last.cpu : -1, pm: s.last ? s.last.pm : -1, gpu: s.last ? s.last.gpu : -1, vram: s.last ? s.last.vram : -1, gt: s.last ? s.last.gt : -1, hung: s.last ? s.last.hung : 0 } : null };
  }).sort((a, b) => (!!b.running - !!a.running) || (b.lastSeen - a.lastSeen));
  return { ok: process.platform === "win32" || LINUX, helper: helperOk, games, reports: reports.slice(0, 300), settings: { auto: CFG.auto, keepNormal: CFG.keepNormal, keep: CFG.keep, space: CFG.space == null ? SPACE_DEF : CFG.space, interval: CFG.interval, notify: CFG.notify, startup: CFG.startup, covers: CFG.covers !== false }, ignore: CFG.ignore, folder: DATA };
}
function applyStartup() { try { AUTOSTART.set(app, !!CFG.startup || !!(CFG.pc && CFG.pc.keepAlive)); } catch {} }
let quitting = false;
// the Game settings tab (gamesettings.js) reads the Games list and the app's folder from here
exports.info = () => ({ SHARED, DATA, state });
exports.start = function (o) {
  getWin = o.getWin; log = o.log || (() => {});
  try { fs.mkdirSync(DATA, { recursive: true }); } catch {}
  app.on("before-quit", () => { quitting = true; try { if (helper) helper.stdin.write('{"cmd":"quit"}\n'); } catch {} });
  PC.start({ ask, tell, alog, cfg: () => CFG, save: () => saveCfg(true), helperOk: () => helperOk, games: () => Object.keys(CFG.games), DATA, getWin: () => getWin(), helperPath });
  startHelper();
  setTimeout(() => closeLost().catch(() => {}), 20000);        // after the first look for games that are still running
  ipcMain.handle("diag-state", () => state());
  ipcMain.handle("diag-procs", async () => { const r = await ask("procs", {}, 15000); return r && r.ok ? r.list : []; });
  ipcMain.handle("diag-add", async (_e, a) => {
    a = a || {};
    if (a.pid) { const r = await ask("attach", { pid: a.pid | 0 }); if (!r.ok) return r; const s = live.get(a.pid | 0); if (s && CFG.games[s.key]) { CFG.games[s.key].how = "you"; CFG.games[s.key].watch = true; CFG.ignore = CFG.ignore.filter((x) => x !== s.key); saveCfg(); pushWatch(); } return { ok: true }; }
    let file = a.path;
    if (!file) { const { dialog } = require("electron"); const r = await dialog.showOpenDialog(getWin(), LINUX ? { title: "Choose the game's program", properties: ["openFile"] } : { title: "Choose the game's program (.exe)", properties: ["openFile"], filters: [{ name: "Programs", extensions: ["exe"] }] }); if (r.canceled || !r.filePaths[0]) return { ok: false, cancelled: true }; file = r.filePaths[0]; }
    const exe = path.basename(String(file)), key = keyOf(exe); if (!LINUX && !/\.exe$/i.test(exe)) return { ok: false, error: "Choose the game's .exe file." };
    CFG.games[key] = Object.assign({ exe, name: prettyName(exe), added: Date.now() }, CFG.games[key] || {}, { path: file, watch: true, how: "you" }); CFG.ignore = CFG.ignore.filter((x) => x !== key); saveCfg(); pushWatch();
    const added = key;
    ask("verinfo", { path: file }).then((v) => { if (v && v.ok) { const nice = verName(v); if (nice && !CFG.games[key].named) { CFG.games[key].name = nice; CFG.games[key].named = true; saveCfg(); tell("diag-update"); } } });
    return { ok: true, key: added };
  });
  ipcMain.handle("diag-game", async (_e, a) => {
    const g = CFG.games[a && a.key]; if (!g) return { ok: false };
    if (a.histClear) delete g.hist;
    if (typeof a.watch === "boolean") { g.watch = a.watch; if (!a.watch) for (const s of [...live.values()]) if (s.key === a.key) { ask("detach", { pid: s.pid }); lose(s); try { fs.rmSync(s.folder, { recursive: true, force: true }); } catch {} } }
    if (typeof a.name === "string" && a.name.trim() && a.name.trim().slice(0, 60) !== g.name) {
      g.name = a.name.trim().slice(0, 60); g.named = true;
      if (g.art && !g.art.u && !g.art.sid) delete g.art;        // a cover that wasn't found under the old name is looked for again under the new one
      // the reports already made for this program take the new name too (their folders stay where they are), so the
      // lists, the searches and the look-ups all speak of the same game
      for (const h of listReports().filter((x) => (x.key || keyOf(x.exe)) === a.key)) { try { const f = folderOf(h.id);
        for (const [file, fix] of [["head.json", (j) => { j.game = g.name; }], ["report.json", (j) => { if (j.game) j.game.name = g.name; }]]) { const fp = path.join(f, file); const j = JSON.parse(fs.readFileSync(fp, "utf8")); fix(j); fs.writeFileSync(fp, JSON.stringify(j)); } } catch {} }
      alog("game named by hand: " + g.exe);
    }
    // which game it is on Steam, chosen by hand (for a copy that isn't in a Steam library, or one the app took for another
    // game): used only to look the game up (PCGamingWiki, patch notes, Linux reports), never to start or check anything
    // which page it is on PCGamingWiki, chosen by hand (an original and its remaster have different pages and different fixes,
    // and the original is often not on Steam any more): a page title, or the page's link
    if (typeof a.pcgw === "string") { let t = a.pcgw.trim(); const m = /pcgamingwiki\.com\/wiki\/([^?#]+)/i.exec(t); if (m) { try { t = decodeURIComponent(m[1]); } catch { t = m[1]; } } t = t.replace(/_/g, " ").replace(/[\u0000-\u001f<>\[\]{}|]/g, "").trim().slice(0, 200); if (t) g.pcgw = t; else delete g.pcgw; }
    if (typeof a.steam === "string") { const n = (/(?:\/app\/|^)(\d{1,9})(?:\D|$)/.exec(a.steam.trim()) || [])[1] || ""; if (n) g.steam = n; else delete g.steam; }
    if (a.remove) { for (const s of [...live.values()]) if (s.key === a.key) { ask("detach", { pid: s.pid }); lose(s); try { fs.rmSync(s.folder, { recursive: true, force: true }); } catch {} } delete CFG.games[a.key]; if (!CFG.ignore.includes(a.key)) CFG.ignore.push(a.key); }
    saveCfg(); pushWatch(); return { ok: true };
  });
  ipcMain.handle("diag-hide", (_e, exe) => {          // from the "which one is the game?" list: never show or watch this program
    const key = keyOf(path.basename(String(exe || ""))); if (!key) return { ok: false };
    for (const s of [...live.values()]) if (s.key === key) { ask("detach", { pid: s.pid }); lose(s); try { fs.rmSync(s.folder, { recursive: true, force: true }); } catch {} }
    delete CFG.games[key]; if (!CFG.ignore.includes(key)) CFG.ignore.push(key);
    saveCfg(); pushWatch(); return { ok: true };
  });
  ipcMain.handle("diag-unignore", (_e, key) => { CFG.ignore = CFG.ignore.filter((x) => x !== key); saveCfg(); pushWatch(); return { ok: true }; });
  setTimeout(() => { try { cleanAll(); } catch (e) { alog("clean: " + e.message); } }, 45000);
  ipcMain.handle("diag-settings", (_e, v) => { for (const k of ["auto", "keepNormal", "notify", "startup", "covers"]) if (typeof v[k] === "boolean") CFG[k] = v[k]; if (v.keep) CFG.keep = Math.max(3, Math.min(200, v.keep | 0)); if (v.space != null) { CFG.space = Math.max(0, Math.min(102400, v.space | 0)); setTimeout(trimSpace, 50); } if (v.interval) CFG.interval = Math.max(1000, Math.min(10000, v.interval | 0)); saveCfg(); pushWatch(); applyStartup(); return state().settings; });
  ipcMain.handle("diag-report", (_e, id) => {
    try {
      const f = folderOf(id), report = JSON.parse(fs.readFileSync(path.join(f, "report.json"), "utf8"));
      let rows = []; try { rows = fs.readFileSync(path.join(f, "timeline.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean); } catch {}
      // the whole session thinned to about 600 points, plus every sample of its last 5 minutes
      const lastT = rows.length ? rows[rows.length - 1][0] : 0, tail = rows.filter((r) => r[0] >= lastT - 300000), step = Math.max(1, Math.ceil(rows.length / 600));
      return { ok: true, report, timeline: rows.filter((_, i) => i % step === 0), tail, folder: f };
    } catch (e) { return { ok: false, error: "That report couldn't be opened (" + e.message + ")." }; }
  });
  ipcMain.handle("diag-file", async (_e, id, name) => { try { const f = path.join(folderOf(id), "files", path.basename(String(name))); const st = fs.statSync(f); return { ok: true, text: isText(name) ? await readText(f, 3e6) : "", binary: !isText(name), size: st.size }; } catch (e) { return { ok: false, error: e.message }; } });
  ipcMain.handle("diag-delete", (_e, id) => { try { fs.rmSync(folderOf(id), { recursive: true, force: true }); } catch (e) { return { ok: false, error: e.message }; } tell("diag-update"); return { ok: true }; });
  ipcMain.handle("diag-folder", (_e, id) => { try { return shell.openPath(id ? folderOf(id) : DATA); } catch { return ""; } });
  ipcMain.handle("diag-linux", (_e, what, a) => {          // Settings > Linux
    if (!RUN) return { ok: false, error: "Linux only" };
    if (what === "setup") return RUN.setup();
    if (what === "proton") return RUN.proton(!!(a && a.on));
    if (what === "menu") return RUN.menu(!!(a && a.on), path.join(__dirname, "icon.png"));
    return RUN.state();
  });
  ipcMain.handle("diag-export", async (_e, id) => {
    let tmp = "";
    try { const f0 = folderOf(id); let f = f0;
      if (SHARED) {          // ask whether to hide the user name and PC name in the .zip (the report on this PC stays as it is)
        const { dialog } = require("electron");
        const q = await require("./agdialog").box(getWin(), { type: "question", title: tt("aGoldenDiagnose"), noLink: true, defaultId: 0, cancelId: 2, buttons: [tt("Hide them"), tt("Keep everything as it is"), tt("Cancel")],
          message: tt("Hide your user name and PC name in the .zip?"), detail: tt("Game logs and reports often contain your user name (inside folder paths) and your PC's name. Hiding them replaces them with ***** in every file of the .zip. The report kept on this PC isn't changed.") });
        if (q.response === 2) return { ok: false, cancelled: true };
        if (q.response === 0) { tmp = path.join(os.tmpdir(), "agd-export-" + process.pid + "-" + Date.now()); redactCopy(f0, tmp); f = tmp; }
      }
      const head = JSON.parse(fs.readFileSync(path.join(f, "head.json"), "utf8")), dir = require("./exportdir")(); fs.mkdirSync(dir, { recursive: true });
      const out = path.join(dir, safe(head.game) + " " + stamp(head.end) + ".zip"); const r = await ask("zip", { dir: f, out }, 180000); if (!r.ok) return r; shell.showItemInFolder(out); return { ok: true, path: out, size: r.size, hidden: !!tmp };
    } catch (e) { return { ok: false, error: e.message }; }
    finally { if (tmp) try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {} }
  });
  ipcMain.handle("diag-tools", async (_e, what, a) => {
    a = a || {};
    const rep = () => { try { return JSON.parse(fs.readFileSync(path.join(folderOf(String(a.id || "")), "report.json"), "utf8")); } catch { return null; } };
    if (what === "hide") return { text: hideNames(a.text) };
    const r = rep(), st = r ? (r.game.steam ? { id: String(r.game.steam), lib: steamApp(r.game.path) ? steamApp(r.game.path).lib : "" } : steamApp(r.game.path)) : null;
    // which launcher can check this game's files: Steam (its validate link), or another one (launcherOf)
    if (what === "launcher") {
      if (st && /^\d+$/.test(st.id)) return { ok: true, name: "Steam" };
      const l = r ? launcherOf(r.game.path) : null; return l ? { ok: true, name: l.name, steps: l.steps, link: !!l.url } : { ok: false };
    }
    if (what === "verify") {
      if (st && /^\d+$/.test(st.id)) { await shell.openExternal("steam://validate/" + st.id); alog("verify asked of Steam for app " + st.id); return { ok: true, name: "Steam" }; }
      const l = r ? launcherOf(r.game.path) : null;
      if (!l) return { ok: false, error: "This game's launcher isn't known, so its files can't be checked from here. Use the launcher's own repair or verify option." };
      if (l.url) { try { await shell.openExternal(l.url); } catch {} }
      alog("verify: " + l.name + (l.url ? " opened" : " (steps shown)"));
      return { ok: true, name: l.name, steps: l.steps, opened: !!l.url };
    }
    if (what === "shaders") {
      return { ok: true, dirs: shaderDirs(st && st.lib ? st : null).map(([name, d]) => Object.assign({ name, path: d }, dirSize(d))).filter((x) => x.files > 0) };
    }
    if (what === "shaders-clear") {
      let freed = 0, kept = 0; for (const [, d] of shaderDirs(st && st.lib ? st : null)) { const c = clearDir(d); freed += c.freed; kept += c.kept; }
      alog("shader caches cleared: " + Math.round(freed / 1048576) + " MB freed, " + kept + " files in use left");
      return { ok: true, freed, kept };
    }
    return { ok: false, error: "unknown" };
  });
  // Fixes you can undo, for the game in a report (the helper changes your own part of the registry, HKCU, and answers
  // what was there before; that is kept in fixes.json so Undo puts it back exactly, even after a restart)
  const FIX_GAME = ["fso", "gpu", "admin", "dpi", "autohdr", "winopt", "win8", "win7"], FIX_ALL = ["dvr", "gamebar", "xboxbtn", "gamemode", "vrr", "power"], FIXES = FIX_GAME.concat(FIX_ALL);
  /* Which engine a game is built on, told from the files beside it (nothing is opened or changed), and the launch
     option that engine understands for starting in a window. Shown as text to paste into the launcher. */
  function engineOf(exePath) {
    try {
      const dir = path.dirname(exePath), base = path.basename(exePath, path.extname(exePath)), up = [dir, path.dirname(dir), path.dirname(path.dirname(dir)), path.dirname(path.dirname(path.dirname(dir)))];
      const has = (d, n) => { try { return fs.existsSync(path.join(d, n)); } catch { return false; } };
      if (has(dir, "UnityPlayer.dll") || has(dir, base + "_Data")) return { name: "Unity", option: "-screen-fullscreen 0", borderless: "-popupwindow" };
      if (/-Win64-Shipping$/i.test(base) || up.some((d) => has(d, "Engine") && (has(path.join(d, "Engine"), "Binaries") || has(path.join(d, "Engine"), "Content")))) return { name: "Unreal Engine", option: "-windowed", borderless: "-windowed -borderless" };
      if (up.some((d) => { try { return fs.readdirSync(d).some((n) => fs.existsSync(path.join(d, n, "gameinfo.txt"))); } catch { return false; } })) return { name: "Source", option: "-windowed", borderless: "-windowed -noborder" };
    } catch {}
    return null;
  }
  /* The power plan fix is done here with Windows' own powercfg tool (the plan in use is read, High performance is set,
     Undo sets the one that was in use before). Nothing else is changed; no administrator. */
  const HIGH_PERF = "8c5e7fda-e8bf-4a96-9a85-a6e23a8c635c";
  const powercfg = (args) => new Promise((res) => { try { require("child_process").execFile(path.join(process.env.SystemRoot || "C:\\Windows", "System32", "powercfg.exe"), args, { windowsHide: true, timeout: 10000 }, (err, out) => res({ ok: !err, out: String(out || "") })); } catch { res({ ok: false, out: "" }); } });
  const activePlan = async () => { const r = await powercfg(["/getactivescheme"]); const m = /([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i.exec(r.out); return m ? m[1].toLowerCase() : ""; };
  async function powerFix(mode, prevValue) {
    const cur = await activePlan(), on = cur === HIGH_PERF;
    if (mode === "get") return cur ? { ok: true, on, exists: true, value: cur } : { ok: false, error: "Windows didn't say which power plan is in use." };
    if (mode === "on") {
      if (on) return { ok: true, on: true, same: true };
      await powercfg(["/setactive", HIGH_PERF]);
      if ((await activePlan()) !== HIGH_PERF) return { ok: false, error: "This PC has no High performance power plan (many laptops don't), or Windows didn't allow the change." };
      return { ok: true, on: true, prevExists: !!cur, prevValue: cur };
    }
    if (mode === "undo") {
      if (!/^[0-9a-f-]{36}$/i.test(String(prevValue || ""))) return { ok: false, error: "The plan that was in use before isn't known." };
      await powercfg(["/setactive", String(prevValue)]);
      return { ok: true, on: (await activePlan()) === HIGH_PERF };
    }
    return { ok: false, error: "unknown mode" };
  }
  const regfix = (o) => o.fix === "power" ? powerFix(o.mode, o.prevValue) : ask("regfix", o, 15000);
  ipcMain.handle("diag-fix", async (_e, what, a) => {
    a = a || {};
    if (LINUX) return { ok: false, error: "These fixes are for Windows." };
    const FIX_FILE = path.join(app.getPath("userData"), "fixes.json");
    const kept = () => { try { return JSON.parse(fs.readFileSync(FIX_FILE, "utf8")) || {}; } catch { return {}; } };
    const keep = (o) => { try { fs.writeFileSync(FIX_FILE, JSON.stringify(o, null, 1)); } catch {} };
    let r = null; try { r = JSON.parse(fs.readFileSync(path.join(folderOf(String(a.id || "")), "report.json"), "utf8")); } catch {}
    const exe = r && r.game ? String(r.game.path || "") : "";
    const gkey = r && r.game ? keyOf(r.game.exe || "") : "";
    const keyOf2 = (fix) => FIX_ALL.includes(fix) ? fix : fix + "|" + exe.toLowerCase();
    const K = kept();
    if (what === "list") {
      /* problems before and after each fix this app turned on: the 7 days before it and the days since (7 at most),
         from your own reports (this game's for a per-game fix, every game's for the others). Counted here, sent nowhere. */
      const reps = listReports().filter((x) => x.kind !== "normal"), DAY = 86400000;
      const stats = (fix, at) => { if (!at) return null; const mine = FIX_ALL.includes(fix) ? reps : reps.filter((x) => (x.key || keyOf(x.exe)) === gkey);
        const days = Math.max(0.25, Math.min(7, (Date.now() - at) / DAY)); return { before: mine.filter((x) => x.end < at && x.end >= at - 7 * DAY).length, after: mine.filter((x) => x.end >= at && x.end <= at + 7 * DAY).length, days: Math.round(days * 10) / 10 }; };
      const out = [];
      for (const fix of FIXES) {
        const g = await regfix({ fix, exe, mode: "get" });
        const mine = K[keyOf2(fix)];
        out.push({ fix, all: FIX_ALL.includes(fix), ok: !!(g && g.ok), on: !!(g && g.on), mine: !!(mine && g && g.on), at: mine ? mine.at : 0, stats: mine && g && g.on ? stats(fix, mine.at) : null, error: g && !g.ok ? g.error : "" });
      }
      const game = CFG.games[gkey] || null;
      let win = null;
      return { ok: true, list: out, win, engine: exe ? engineOf(exe) : null, launcher: r && r.game && r.game.steam ? "Steam" : "" };
    }
    const fix = String(a.fix || ""); if (!FIXES.includes(fix)) return { ok: false, error: "unknown fix" };
    if (what === "on") {
      if (fix === "win7" || fix === "win8") { const other = fix === "win7" ? "win8" : "win7", o = await regfix({ fix: other, exe, mode: "get" }); if (o && o.on) return { ok: false, error: "The other compatibility mode is on for this game. Undo it first (or turn it off in the program's Properties → Compatibility)." }; }
      const x = await regfix({ fix, exe, mode: "on" }); if (!x || !x.ok) return { ok: false, error: (x && x.error) || "Windows didn't allow the change." };
      if (!x.same) { K[keyOf2(fix)] = { fix, exe, game: r && r.game ? r.game.name : "", at: Date.now(), prevExists: x.prevExists ? "1" : "0", prevValue: String(x.prevValue || "") }; keep(K); }
      alog("fix on: " + fix + (FIX_ALL.includes(fix) ? "" : " for " + path.basename(exe)));
      return { ok: true, on: !!x.on };
    }
    // "Turn off" for a fix that is on but wasn't turned on from here (set in Windows, by another program, or by a version
    // of this app that kept no note): what was there before isn't known, so Windows' usual setting goes back (the value
    // or the word is removed; the power plan goes to Balanced). One this app turned on is undone the exact way instead.
    if (what === "off") {
      if (K[keyOf2(fix)]) what = "undo";
      else {
        const x = await regfix({ fix, exe, mode: "undo", prevExists: "0", prevValue: fix === "power" ? "381b4222-f694-41f0-9685-ff5bb260df2e" : "" });
        if (!x || !x.ok) return { ok: false, error: (x && x.error) || "Windows didn't allow the change." };
        if (x.on) return { ok: false, error: "It is still on: something else sets it (a policy, or another program)." };
        alog("fix turned off (not set from here): " + fix + (FIX_ALL.includes(fix) ? "" : " for " + path.basename(exe)));
        return { ok: true, on: false };
      }
    }
    if (what === "undo") {
      const m = K[keyOf2(fix)]; if (!m) return { ok: false, error: "This change wasn't made by aGoldenDiagnose, so there's nothing of its own to undo." };
      const x = await regfix({ fix, exe: m.exe, mode: "undo", prevExists: m.prevExists, prevValue: m.prevValue });
      if (!x || !x.ok) return { ok: false, error: (x && x.error) || "Windows didn't allow the change." };
      delete K[keyOf2(fix)]; delete K[fix + "|" + exe.toLowerCase()]; keep(K); alog("fix undone: " + fix + (FIX_ALL.includes(fix) ? "" : " for " + path.basename(m.exe)));
      return { ok: true, on: !!x.on };
    }
    return { ok: false, error: "unknown" };
  });
  /* Known issues and patches for the game of a report, looked up only when you press its button. Each button asks one
     fixed address about one game (its Steam number, or its name when it isn't a Steam game); nothing about you or your
     PC goes with it. What comes back is shown as titles with links; the pages themselves open in your browser.
       pcgw   PCGamingWiki (pcgamingwiki.com): the game's page and the titles of its fix sections
       news   Steam (api.steampowered.com): the game's latest news and patch notes
       linux  ProtonDB (protondb.com) and Are We Anti-Cheat Yet (its list on raw.githubusercontent.com): Linux only */
  const UA = { "User-Agent": "aGoldenDiagnose/" + app.getVersion(), Accept: "application/json" };
  const getJson = async (url, ms) => { const r = await fetch(url, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(ms || 15000) }); if (!r.ok) throw new Error("answered " + r.status); const t = await r.text(); if (t.length > 6e6) throw new Error("answer too big"); return JSON.parse(t); };
  const clip = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, n);
  ipcMain.handle("diag-sources", async (_e, id, what) => {
    let r = null; try { r = JSON.parse(fs.readFileSync(path.join(folderOf(String(id || "")), "report.json"), "utf8")); } catch {}
    if (!r || !r.game) return { ok: false, error: "That report is gone." };
    const mine = CFG.games[keyOf(r.game.exe || "")] || {};          // the name and the Steam number you chose by hand come first
    const steam = /^\d{1,9}$/.test(String(mine.steam || "")) ? String(mine.steam) : /^\d{1,9}$/.test(String(r.game.steam || "")) ? String(r.game.steam) : "", name = clip(mine.name || r.game.name, 80);
    try {
      if (what === "pcgw") {
        const API = "https://www.pcgamingwiki.com/w/api.php?format=json&"; let page = clip(mine.pcgw, 200);          // the page you chose by hand comes first
        // the wiki no longer answers anonymous table (Cargo) queries or full-text search, so the page is found by the game's
        // name (opensearch, then shorter forms of it) and, for a Steam game, only kept when its page lists that Steam number
        if (!page && name) {
          const base = name.replace(/[™®©]/g, "").trim(), forms = [...new Set([base, base.replace(/\s+(collection|edition|remastered|definitive edition|game of the year edition|goty edition|complete edition|enhanced edition|anniversary edition)$/i, ""), base.split(/:\s| - | – /)[0]].map((x) => x.trim()).filter((x) => x.length > 1))];
          const idRe = steam ? new RegExp("^\\|[ \\t]*steam appid(?: side)?[ \\t]*=[^\\n]*\\b" + steam + "\\b", "m") : null, tried = new Set();
          for (const f of forms) {
            let o = null; try { o = await getJson(API + "action=opensearch&limit=5&search=" + encodeURIComponent(f)); } catch {}
            for (const t of [f, ...((o && o[1]) || [])]) {
              if (page || tried.has(t) || tried.size >= 8) continue; tried.add(t);
              let w = null; try { w = await getJson(API + "action=parse&prop=wikitext&redirects=1&page=" + encodeURIComponent(t)); } catch {}
              const tx = (w && w.parse && w.parse.wikitext && w.parse.wikitext["*"]) || "";
              if (/\{\{Infobox game/.test(tx) && (!idRe || idRe.test(tx))) page = clip(w.parse.title, 200);
            }
            if (page) break;
          }
        }
        if (!page) return { ok: true, page: "", items: [], note: "PCGamingWiki has no page for this game (or it's listed under another name)." };
        const url = "https://www.pcgamingwiki.com/wiki/" + encodeURIComponent(page.replace(/ /g, "_")).replace(/%2F/gi, "/").replace(/%3A/gi, ":");
        const j = await getJson(API + "action=parse&prop=sections&page=" + encodeURIComponent(page));
        const secs = ((j.parse || {}).sections) || [], items = []; let group = "", lvl = 9;
        const WANT = /^(essential improvements|issues fixed|issues unresolved|other information|game data)$/i;
        for (const sx of secs) {
          const line = clip(String(sx.line || "").replace(/<[^>]+>/g, ""), 160), level = +sx.toclevel || 1;
          if (level === 1) { group = WANT.test(line) ? line : ""; lvl = 1; continue; }
          if (group && level === 2 && sx.anchor) items.push({ group, title: line, url: url + "#" + encodeURIComponent(String(sx.anchor)).replace(/%/g, ".").replace(/\.2F/gi, "/").replace(/\.3A/gi, ":").replace(/\.([0-9A-F]{2})/g, "%$1") });
          if (items.length >= 60) break;
        }
        alog("lookup: PCGamingWiki for " + (steam ? "Steam app " + steam : "a game by name") + ", " + items.length + " sections");
        return { ok: true, page, url, items, credit: "From PCGamingWiki (pcgamingwiki.com), written by its community. Only the titles are shown here; each one opens the wiki." };
      }
      if (what === "news") {
        if (!steam) return { ok: true, items: [], note: "Patch notes are looked up on Steam, and this isn't a Steam game." };
        const j = await getJson("https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?format=json&count=8&maxlength=1&appid=" + steam);
        const end = +r.end || Date.now(), items = (((j.appnews || {}).newsitems) || []).slice(0, 8).map((n) => ({ title: clip(n.title, 160), t: (+n.date || 0) * 1000, feed: clip(n.feedlabel, 40), url: /^https:\/\//.test(String(n.url || "")) ? String(n.url).slice(0, 400) : "", near: (+n.date || 0) * 1000 <= end && (+n.date || 0) * 1000 >= end - 3 * 86400000 }));
        alog("lookup: Steam news for app " + steam + ", " + items.length + " items");
        return { ok: true, items, url: "https://store.steampowered.com/news/app/" + steam, credit: "From Steam's news feed for this game." };
      }
      if (what === "linux") {
        if (!steam) return { ok: true, items: [], note: "These reports are listed by Steam number, and this isn't a Steam game." };
        const out = { ok: true, items: [], credit: "From ProtonDB (protondb.com) and Are We Anti-Cheat Yet (areweanticheatyet.com), both written by their communities." };
        try { const p = await getJson("https://www.protondb.com/api/v1/reports/summaries/" + steam + ".json"); out.items.push({ group: "ProtonDB", title: "Rated " + clip(p.tier, 20) + " from " + (+p.total || 0) + " player reports (confidence: " + clip(p.confidence, 20) + ")" + (p.trendingTier && p.trendingTier !== p.tier ? "; lately " + clip(p.trendingTier, 20) : ""), url: "https://www.protondb.com/app/" + steam }); } catch (e) { out.items.push({ group: "ProtonDB", title: "No rating could be read (" + clip(e.message, 60) + ").", url: "https://www.protondb.com/app/" + steam }); }
        try { const g = await getJson("https://raw.githubusercontent.com/AreWeAntiCheatYet/AreWeAntiCheatYet/master/games.json", 25000); const hit = (Array.isArray(g) ? g : []).find((x) => x && x.storeIds && String(x.storeIds.steam || "") === steam);
          if (hit) out.items.push({ group: "Anti-cheat", title: "Anti-cheat on Linux: " + clip(hit.status, 30) + ((hit.anticheats || []).length ? " (" + hit.anticheats.map((x) => clip(x, 30)).slice(0, 4).join(", ") + ")" : ""), url: "https://areweanticheatyet.com/" + (hit.slug ? "game/" + encodeURIComponent(String(hit.slug)) : "") });
          else out.items.push({ group: "Anti-cheat", title: "Not on the anti-cheat list (it most likely has none).", url: "https://areweanticheatyet.com/" }); } catch (e) { out.items.push({ group: "Anti-cheat", title: "The anti-cheat list couldn't be read (" + clip(e.message, 60) + ").", url: "https://areweanticheatyet.com/" }); }
        alog("lookup: Linux reports for app " + steam);
        return out;
      }
    } catch (e) { return { ok: false, error: /abort|timeout/i.test(String(e.message)) ? "The site didn't answer in time." : "The site couldn't be read (" + clip(e.message, 80) + ")." }; }
    return { ok: false, error: "unknown" };
  });
  /* "Not the right game?": the pages PCGamingWiki has for a name you type (an original and its remaster are separate pages).
     Asked only when you press Search (www.pcgamingwiki.com, the words you typed and nothing else). */
  ipcMain.handle("diag-pcgwfind", async (_e, term) => {
    const t = clip(term, 80); if (t.length < 2) return { ok: true, items: [] };
    try { const j = await getJson("https://www.pcgamingwiki.com/w/api.php?format=json&action=opensearch&namespace=0&limit=10&redirects=resolve&search=" + encodeURIComponent(t));
      let names = (Array.isArray(j) && Array.isArray(j[1]) ? j[1] : []).map((x) => clip(x, 200)).filter(Boolean);
      if (!names.length) { const k = await getJson("https://www.pcgamingwiki.com/w/api.php?format=json&action=query&list=search&srnamespace=0&srlimit=10&srsearch=" + encodeURIComponent(t)); names = ((((k.query || {}).search) || []).map((x) => clip(x.title, 200))).filter(Boolean); }
      return { ok: true, items: names.slice(0, 10).map((n) => ({ name: n })) };
    } catch (e) { return { ok: false, error: "PCGamingWiki couldn't be searched (" + clip(e.message, 60) + "). You can still paste the page's link." }; }
  });
  /* "Not the right game?": the games Steam's shop lists for a name you type, to pick the right one from. Asked only when
     you press Search (store.steampowered.com, the words you typed and nothing else). */
  /* A game's cover picture for the Games tab, from the first of these that has one:
       1. the picture you chose for it (Cover picture…), kept small in the app's folder: nothing online
       2. Steam: the game chosen by hand (Choose the game…) or the Steam library it sits in
       3. Epic Games: its install manifest (written by the Epic launcher) names it; Epic's store gives its tall picture
       4. GOG: the goggame-<id>.info file in its folder; GOG's own catalogue gives its box picture
       5. the Steam store, by the game's exact name (many games from other launchers are on Steam too)
     2 to 5 only while Settings → Game covers is on. What was found is remembered; nothing found is asked again after a week. */
  const COVERS = path.join(DATA, "covers");
  const steamCover = (id) => "steam:" + id;
  async function artJson(u) { const r = await fetch(u, { signal: AbortSignal.timeout(12000), headers: { "User-Agent": "aGoldenDiagnose" } }); return r.ok ? r.json() : null; }
  function upFrom(exePath, n) { const out = []; let d = path.dirname(String(exePath || "")); for (let i = 0; i < n && d && path.dirname(d) !== d; i++, d = path.dirname(d)) out.push(d); return out; }
  async function epicArt(g) {
    if (LINUX) return "";
    const md = path.join(process.env.ProgramData || "C:\\ProgramData", "Epic", "EpicGamesLauncher", "Data", "Manifests"), exe = path.resolve(String(g.path || "")).toLowerCase();
    let names = []; try { names = fs.readdirSync(md).filter((n) => /\.item$/i.test(n)); } catch { return ""; }
    for (const n of names) {
      let j = null; try { j = JSON.parse(fs.readFileSync(path.join(md, n), "utf8")); } catch { continue; }
      const loc = path.resolve(String(j.InstallLocation || "")).toLowerCase(); if (!loc || !(exe + "\\").startsWith(loc + "\\")) continue;
      const ns = String(j.CatalogNamespace || ""), id = String(j.CatalogItemId || ""); if (!/^[\w-]+$/.test(ns) || !/^[\w-]+$/.test(id)) return "";
      const x = await artJson("https://catalog-public-service-prod06.ol.epicgames.com/catalog/api/shared/namespace/" + ns + "/bulk/items?id=" + id + "&country=CA&locale=en-US&includeMainGameDetails=true").catch(() => null);
      const it = x && x[id]; const imgs = (it && it.keyImages) || [];
      const pickT = (t) => (imgs.find((k) => k.type === t) || {}).url || "";
      return pickT("DieselGameBoxTall") || pickT("OfferImageTall") || pickT("DieselStoreFrontTall") || pickT("Thumbnail") || pickT("DieselGameBox") || "";
    }
    return "";
  }
  async function gogArt(g) {
    for (const d of upFrom(g.path, 4)) {
      let f = []; try { f = fs.readdirSync(d).filter((n) => /^goggame-\d+\.info$/i.test(n)); } catch { continue; }
      if (!f.length) continue;
      let id = ""; for (const n of f) { try { const j = JSON.parse(fs.readFileSync(path.join(d, n), "utf8")); if (String(j.gameId) === String(j.rootGameId || j.gameId)) { id = String(j.gameId); break; } } catch {} }
      if (!/^\d+$/.test(id)) return "";
      const v2 = await artJson("https://api.gog.com/v2/games/" + id + "?locale=en-US").catch(() => null), L = (v2 && v2._links) || {};
      const u = (L.boxArtImage && L.boxArtImage.href) || (L.image && L.image.href) || (L.galaxyBackgroundImage && L.galaxyBackgroundImage.href) || "";
      if (u) return u;
      const v1 = await artJson("https://api.gog.com/products/" + id + "?expand=images").catch(() => null), im = (v1 && v1.images) || {};
      return im.logo2x ? (String(im.logo2x).startsWith("//") ? "https:" + im.logo2x : im.logo2x) : "";
    }
    return "";
  }
  /* The Steam store, by the game's name. Names rarely match letter for letter: the store writes "Forza Horizon 5" where a
     game calls itself "Forza Horizon5", and uses a long dash or a ™ where the game has a plain one. So both names are
     compared with everything but letters and digits taken out, and the store is asked twice when needed: with the name
     as it is, then with spaces put back between words and numbers. Only a name that is the same game is taken (a pack or
     an add-on with a longer name is not), so a wrong cover is never shown. */
  async function steamNameArt(name) {
    const flat = (x) => String(x || "").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, ""), want = flat(name); if (want.length < 2) return "";
    const spaced = String(name || "").replace(/[™®©]/g, " ").replace(/([\p{Ll}])([\p{Lu}\p{N}])/gu, "$1 $2").replace(/(\p{N})(\p{L})/gu, "$1 $2").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    const asks = [String(name || "").trim()]; if (spaced && spaced.toLowerCase() !== asks[0].toLowerCase()) asks.push(spaced);
    for (const q of asks) {
      const j = await artJson("https://store.steampowered.com/api/storesearch/?l=english&cc=CA&term=" + encodeURIComponent(q)).catch(() => null);
      for (const it of ((j && j.items) || []).slice(0, 10)) if (flat(it.name) === want) return steamCover(String(it.id));
    }
    return "";
  }
  /* Steam keeps every game's library pictures in its own folder (appcache\librarycache): old layout <id>_library_600x900.jpg,
     newer layout a folder per game (<id>\library_600x900.jpg, sometimes one level deeper). Read from there, made small. */
  function steamRoots(gamePath) {
    const out = new Set(), add = (p) => { try { if (p && fs.existsSync(path.join(p, "appcache"))) out.add(p); } catch {} };
    const m = /^(.*)[\\/]steamapps[\\/]/i.exec(String(gamePath || "")); if (m) add(m[1]);
    if (LINUX) { const h = require("os").homedir(); add(path.join(h, ".steam", "steam")); add(path.join(h, ".local", "share", "Steam")); add(path.join(h, ".var", "app", "com.valvesoftware.Steam", ".local", "share", "Steam")); }
    else { add(path.join(process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)", "Steam")); add(path.join(process.env.ProgramFiles || "C:\\Program Files", "Steam")); }
    return [...out];
  }
  function steamLocalArt(sid, gamePath) {
    try {
      const { nativeImage } = require("electron"), names = ["library_600x900_2x.jpg", "library_600x900.jpg", "library_capsule.jpg", "header.jpg"];
      for (const root of steamRoots(gamePath)) {
        const lc = path.join(root, "appcache", "librarycache"), cands = [];
        for (const n of names) cands.push(path.join(lc, sid + "_" + n));
        const dir = path.join(lc, String(sid));
        try { for (const n of names) cands.push(path.join(dir, n)); for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) for (const n of names) cands.push(path.join(dir, e.name, n)); } catch {}
        for (const f of cands) {
          if (!fs.existsSync(f)) continue;
          let im = nativeImage.createFromPath(f); if (im.isEmpty()) continue;
          const sz = im.getSize(); if (sz.width > 600) im = im.resize({ width: 600, quality: "best" });
          return "data:image/jpeg;base64," + im.toJPEG(86).toString("base64");
        }
      }
    } catch {}
    return "";
  }
  /* Steam's own picture addresses (it moved most games' pictures to a newer one; the old one still has some) */
  async function steamRemoteArt(sid) {
    const tries = ["https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/" + sid + "/library_600x900_2x.jpg", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/" + sid + "/library_600x900.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/" + sid + "/library_600x900_2x.jpg", "https://cdn.akamai.steamstatic.com/steam/apps/" + sid + "/library_600x900.jpg"];
    for (const u of tries) { try { const r = await fetch(u, { method: "HEAD", signal: AbortSignal.timeout(8000) }); if (r.ok && /image/.test(r.headers.get("content-type") || "")) return u; } catch {} }
    const j = await artJson("https://store.steampowered.com/api/appdetails?appids=" + sid + "&filters=basic").catch(() => null), d = j && j[sid] && j[sid].data;
    return d && /^https:\/\//.test(d.header_image || "") ? d.header_image : "";
  }
  /* The game's folder often has the full name where the program has a short one (PWAAT.exe in "Phoenix Wright Ace
     Attorney Trilogy", owner 12-20: many letter tiles). A folder is asked about only when it is plainly the program's own:
     the same name, one inside the other, or the program's name is the folder's initials. A helper program in a game's
     folder (an online fix, a tool) is not, so it never gets that game's cover. */
  const flatName = (x) => String(x || "").toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}]+/gu, "");
  function folderNames(gamePath) {
    const exe = flatName(path.basename(String(gamePath || "")).replace(/\.exe$/i, "").replace(/-win(64|32)-shipping$/i, "")), out = [];
    if (exe.length < 2) return out;
    for (const d of upFrom(gamePath, 4)) {
      const n = path.basename(d).replace(/\s+-\s+[\w-]+\.[a-z]{2,4}$/i, "").replace(/[[(][^\])]*[\])]/g, " ").replace(/[_.]+/g, " ").trim(), f = flatName(n);
      const initials = (n.match(/\p{N}+|\p{L}+/gu) || []).map((w) => /^\p{N}/u.test(w) ? w : w[0]).join("").toLowerCase();
      if (f.length >= 3 && (f === exe || (exe.length >= 4 && (f.includes(exe) || exe.includes(f))) || (initials.length >= 2 && initials === exe))) out.push(n);
    }
    return [...new Set(out)];
  }
  async function folderArt(g) {
    for (const n of folderNames(g.path)) if (flatName(n) !== flatName(g.name)) { const u = await steamNameArt(n); if (u) return u; }
    return "";
  }
  async function coverOf(key) {
    const g = CFG.games[key]; if (!g) return "";
    try { const f = path.join(COVERS, path.basename(String(key)) + ".jpg"); if (g.cover && fs.existsSync(f)) return "data:image/jpeg;base64," + fs.readFileSync(f).toString("base64"); } catch {}
    if (CFG.covers === false || (g.art && g.art.no)) return "";            // "Wrong cover": the letters, until asked again
    const sid = g.steam || steamIdOf(g.path);
    if (sid) { const loc = steamLocalArt(sid, g.path); if (loc) return loc;                     // the picture Steam itself keeps on this PC: no internet needed
      if (g.art && g.art.sid === sid && (g.art.u || Date.now() - (g.art.at || 0) < 864e5)) return g.art.u || steamCover(sid);
      let u = ""; try { u = await steamRemoteArt(sid); } catch {}
      g.art = { sid, u, at: Date.now() }; saveCfg(true); return u || steamCover(sid); }
    // "nothing found" is kept for a week, but only when this way of looking made it (v 3): an older "nothing" is asked again
    if (g.art && (g.art.u || (g.art.v === 3 && Date.now() - (g.art.at || 0) < 7 * 864e5))) return g.art.u || "";
    let u = ""; try { u = (await epicArt(g)) || (await gogArt(g)) || (await steamNameArt(g.name || "")) || (await folderArt(g)); } catch {}
    if (u && !/^(https:\/\/|steam:\d+$)/.test(u)) u = "";
    g.art = { u, at: Date.now(), v: 3 }; saveCfg(true); return u;
  }
  ipcMain.handle("diag-art", (_e, key) => coverOf(String(key || "")));
  ipcMain.handle("diag-cover", async (_e, a) => {
    const key = String((a && a.key) || ""), g = CFG.games[key]; if (!g) return { ok: false, error: "That game isn't on the list." };
    const f = path.join(COVERS, path.basename(key) + ".jpg");
    if (a.clear) { try { fs.rmSync(f, { force: true }); } catch {} delete g.cover; delete g.art; saveCfg(true); return { ok: true }; }
    if (a.none) { g.art = { u: "", no: true, at: Date.now() }; saveCfg(true); return { ok: true }; }   // "Wrong cover": letters until asked again
    const { dialog, nativeImage } = require("electron");
    /* "Find a cover by name…": the Steam game picked in that list. Its library picture is downloaded once, made small and
       kept as this game's own cover (the same file as a picture chosen by hand), so nothing is asked online afterwards.
       Only the cover changes: which game the app takes it for stays as it is. */
    if (a.steam != null) {
      const sid = String(a.steam).replace(/\D/g, "").slice(0, 9); if (!sid) return { ok: false, error: "That isn't a Steam game number." };
      let u = ""; try { u = await steamRemoteArt(sid); } catch {}
      if (!/^https:\/\/[a-z0-9.-]+\.(steamstatic\.com|steampowered\.com)\//i.test(u)) return { ok: false, error: "Steam has no cover picture for that game." };
      try { const rr = await fetch(u, { signal: AbortSignal.timeout(20000) }); if (!rr.ok) throw new Error("HTTP " + rr.status);
        let im2 = nativeImage.createFromBuffer(Buffer.from(await rr.arrayBuffer())); if (im2.isEmpty()) throw new Error("not a picture");
        const z = im2.getSize(); if (z.width > 600) im2 = im2.resize({ width: 600, quality: "best" });
        fs.mkdirSync(COVERS, { recursive: true }); fs.writeFileSync(f, im2.toJPEG(88)); g.cover = true; saveCfg(true); return { ok: true };
      } catch (e) { return { ok: false, error: "The cover couldn't be downloaded (" + clip(e.message, 60) + ")." }; }
    }
    const r = await dialog.showOpenDialog(getWin(), { title: "Choose a cover picture for " + (g.name || g.exe), properties: ["openFile"], filters: [{ name: "Pictures", extensions: ["jpg", "jpeg", "png", "webp", "bmp", "gif"] }] });
    if (r.canceled || !r.filePaths[0]) return { ok: false, canceled: true };
    let im = nativeImage.createFromPath(r.filePaths[0]); if (im.isEmpty()) return { ok: false, error: "That file couldn't be read as a picture." };
    const sz = im.getSize(); if (sz.width > 600) im = im.resize({ width: 600, quality: "best" });
    fs.mkdirSync(COVERS, { recursive: true }); fs.writeFileSync(f, im.toJPEG(88)); g.cover = true; saveCfg(true); return { ok: true };
  });
  ipcMain.handle("diag-steamfind", async (_e, term) => {
    const t = clip(term, 80); if (t.length < 2) return { ok: true, items: [] };
    try { const j = await getJson("https://store.steampowered.com/api/storesearch/?cc=us&l=english&term=" + encodeURIComponent(t));
      return { ok: true, items: (Array.isArray(j.items) ? j.items : []).slice(0, 10).map((x) => ({ id: String(x.id || "").replace(/\D/g, "").slice(0, 9), name: clip(x.name, 100), img: /^https:\/\/[a-z0-9.-]+\.steamstatic\.com\/[\w./?=&%-]+$/i.test(String(x.tiny_image || "")) ? String(x.tiny_image) : "" })).filter((x) => x.id && x.name) };
    } catch (e) { return { ok: false, error: "Steam's shop couldn't be searched (" + clip(e.message, 60) + "). You can still type the name and the Steam number yourself." }; }
  });
  /* The fix list: advice entries that can be added to between app versions. "Check for new fixes" downloads one small
     file (fixes.json) from the app's own page on GitHub, only when pressed; nothing is sent. The file is data only:
     texts, links and the name of one of the built-in fixes above. It can't add a setting change the app doesn't have. */
  const LIST_FILE = path.join(app.getPath("userData"), "fixlist.json"), LIST_URL = "https://raw.githubusercontent.com/SirGoldenTaco/agoldendiagnose-app/main/fixes.json";
  const cleanList = (j) => { const fixes = [];
    for (const f of (Array.isArray(j && j.fixes) ? j.fixes : []).slice(0, 300)) { if (!f || typeof f !== "object") continue; const w = f.when && typeof f.when === "object" ? f.when : {}, arr = (v) => (Array.isArray(v) ? v : []).slice(0, 20).map((x) => clip(x, 60).toLowerCase()).filter(Boolean);
      const e = { id: clip(f.id, 40), title: clip(f.title, 140), text: clip(f.text, 700), fix: FIXES.includes(f.fix) ? f.fix : "", link: /^https:\/\/[a-z0-9.-]+\//i.test(String(f.link || "")) ? String(f.link).slice(0, 300) : "", os: f.os === "linux" || f.os === "windows" ? f.os : "", when: { kinds: arr(w.kinds), modules: arr(w.modules), words: arr(w.words) } };
      if (e.id && e.title) fixes.push(e); }
    return { version: +(j && j.version) || 0, updated: clip(j && j.updated, 20), fixes }; };
  ipcMain.handle("diag-fixlist", async (_e, what) => {
    const read = () => { try { return cleanList(JSON.parse(fs.readFileSync(LIST_FILE, "utf8"))); } catch { return { version: 0, updated: "", fixes: [] }; } };
    if (what !== "check") return { ok: true, list: read() };
    try { const r = await fetch(LIST_URL, { headers: UA, signal: AbortSignal.timeout(15000) });
      if (r.status === 404) return { ok: true, list: read(), note: "No fix list has been published yet." };
      if (!r.ok) return { ok: false, error: "GitHub answered " + r.status + "." };
      const t = await r.text(); if (t.length > 400000) return { ok: false, error: "The list is bigger than it should be; it wasn't used." };
      const had = read(), got = cleanList(JSON.parse(t));
      if (got.version < had.version) return { ok: true, list: had, note: "You already have the newest list." };
      fs.writeFileSync(LIST_FILE, JSON.stringify(got)); alog("fix list: version " + got.version + ", " + got.fixes.length + " entries");
      return { ok: true, list: got, note: got.version === had.version ? "You already have the newest list (" + got.fixes.length + " entries)." : "Fix list updated: " + got.fixes.length + " entries (" + (got.updated || "version " + got.version) + ")." };
    } catch (e) { return { ok: false, error: "The list couldn't be downloaded. Check the internet connection." }; }
  });
  // Reset or Uninstall (Settings → Danger zone): the fixes this app turned on are put back first
  try { require("./danger").onGone(async (v) => {
    await putBackFixes();
    // Reset / Uninstall end the app with a plain exit (no before-quit): tell the watcher it's on purpose first, or keep
    // alive takes it for a crash and starts the app again 2.5 s later, and the removal window can't delete the running .exe
    quitting = true; try { if (helper) helper.stdin.write('{"cmd":"quit"}\n'); } catch {}
    if (v === "uninstall") { try { AUTOSTART.set(app, false); } catch {} }          // its own sign-in entry (keep alive / Start with Windows)
  }); } catch {}
  async function putBackFixes() {
    if (LINUX) return; const f = path.join(app.getPath("userData"), "fixes.json"); let K = {}; try { K = JSON.parse(fs.readFileSync(f, "utf8")) || {}; } catch {}
    for (const m of Object.values(K)) { try { if (m.fix === "power") { if (/^[0-9a-f-]{36}$/i.test(String(m.prevValue || ""))) await new Promise((res) => require("child_process").execFile(path.join(process.env.SystemRoot || "C:\\Windows", "System32", "powercfg.exe"), ["/setactive", String(m.prevValue)], { windowsHide: true, timeout: 10000 }, () => res())); } else await ask("regfix", { fix: m.fix, exe: m.exe, mode: "undo", prevExists: m.prevExists, prevValue: m.prevValue }, 15000); } catch {} }
    try { fs.unlinkSync(f); } catch {}
  }
  ipcMain.handle("diag-dumps", async (_e, exe, on) => { const name = path.basename(String(exe)); const r = await ask("localdumps", { exe: name, mode: on === null ? "get" : on ? "on" : "off", dir: DUMP_DIR, elevate: 1 }, 60000); return r; });
  // Settings > AI: only ever to the provider chosen there: Anthropic's API, OpenRouter, an OpenAI-compatible service
  // (its chat address, which always ends in /chat/completions; plain http only on this same PC), or Ollama on this PC
  const AI_URL = (u) => /^https:\/\/api\.anthropic\.com\/v1\/messages$/.test(u) || /^https:\/\/openrouter\.ai\/api\/v1\/chat\/completions$/.test(u)
    || /^https:\/\/[a-z0-9.-]+(:\d{2,5})?(\/[\w.~-]+)*\/chat\/completions$/i.test(u) || /^http:\/\/(127\.0\.0\.1|localhost|\[::1\]):\d{2,5}((\/[\w.~-]+)*\/chat\/completions|\/api\/chat)$/.test(u);
  ipcMain.handle("http-post", async (_e, url, headers, body) => {
    if (!AI_URL(String(url))) return { ok: false, error: "not-allowed" };
    try { const r = await fetch(url, { method: "POST", headers: headers || {}, body: String(body || ""), signal: AbortSignal.timeout(180000) }); return { ok: true, status: r.status, body: await r.text() }; } catch (e) { return { ok: false, error: "network" }; }
  });
  // Settings > AI > OpenRouter: its public list of models (names, prices, context). No key and nothing about you is sent.
  ipcMain.handle("ai-models", async () => {
    try { const r = await fetch("https://openrouter.ai/api/v1/models", { signal: AbortSignal.timeout(20000) }); if (!r.ok) return { ok: false, error: "OpenRouter answered " + r.status + "." }; const j = await r.json();
      const num = (v) => { const n = parseFloat(v); return isFinite(n) ? n : null; };
      return { ok: true, list: (j.data || []).filter((m) => m && m.id && ((m.architecture && m.architecture.output_modalities) || ["text"]).includes("text")).map((m) => { const pi = num(m.pricing && m.pricing.prompt), po = num(m.pricing && m.pricing.completion);
        return { id: String(m.id).slice(0, 120), name: String(m.name || m.id).slice(0, 120), ctx: +m.context_length || 0, free: /:free$/.test(m.id) || (pi === 0 && po === 0), inM: pi == null ? null : pi * 1e6, outM: po == null ? null : po * 1e6 }; }) }; }
    catch (e) { return { ok: false, error: "Couldn't reach OpenRouter. Check the internet connection." }; }
  });
  applyStartup();
  if (RUN) setInterval(() => { try { const r = RUN.scan(); if ((r.changed || r.active.length) && helperOk) ask("runs", { pids: r.active }); for (const x of r.orphans) reportRun(x); } catch (e) { log("runs: " + e.message); } }, 3000);
};
/* A copy of a report with the user name, the home folder's name and the PC's name replaced by stars of the same length,
 * in every file (text and crash dumps alike; same length, so no file's layout changes). */
/* ---------------------------------------------------------------- tools on a report (Steam, shader caches, sharing) */
/** The main graphics card: the one with the most video memory, leaving out Windows' basic and remote-desktop ones. */
function mainGpu(sys) {
  const g = ((sys && sys.gpus) || []).filter((x) => x && x.name && !/basic|remote|virtual|parsec|meta virtual|indirect/i.test(x.name)).sort((a, b) => (b.vramMB || 0) - (a.vramMB || 0))[0];
  return g ? { name: g.name, driver: g.driver || "" } : null;
}
/** A game inside a Steam library: its app id (from the library's appmanifest files) and the library folder. */
/* which Steam game it is, for its cover picture: the one chosen by hand, else the Steam library it sits in (remembered) */
const SIDS = new Map();
function steamIdOf(p) { if (!p) return ""; if (!SIDS.has(p)) { const st = steamApp(p); SIDS.set(p, st ? st.id : ""); } return SIDS.get(p); }
function steamApp(gamePath) {
  const p = String(gamePath || "").replace(/\\/g, "/"), m = /^(.*\/steamapps)\/common\/([^/]+)\//i.exec(p);
  if (!m) return null;
  const lib = LINUX ? m[1] : m[1].replace(/\//g, "\\");
  try {
    for (const f of fs.readdirSync(lib)) {
      const mm = /^appmanifest_(\d+)\.acf$/i.exec(f); if (!mm) continue;
      const d = /"installdir"\s+"([^"]+)"/i.exec(fs.readFileSync(path.join(lib, f), "utf8"));
      if (d && d[1].toLowerCase() === m[2].toLowerCase()) return { id: mm[1], lib };
    }
  } catch {}
  return null;
}
/** A game from another launcher (Windows): which one, and how to have it check the game's files. Read from the files the
 * launchers leave themselves (no program is started to find out): Epic's install manifests, the GOG game's own
 * goggame-<id>.info, Battle.net's .build.info, EA's __Installer folder, Ubisoft's uplay_install.state, the Xbox / Microsoft
 * Store folders (XboxGames, WindowsApps). Epic and GOG Galaxy have a link that opens the game's page; the others get the steps. */
function launcherOf(gamePath) {
  if (LINUX || !gamePath) return null;
  const exeDir = path.dirname(String(gamePath)), low = String(gamePath).toLowerCase();
  const ups = []; for (let d = exeDir, i = 0; i < 6; i++) { ups.push(d); const p = path.dirname(d); if (p === d) break; d = p; }
  const has = (d, f) => { try { return fs.existsSync(path.join(d, f)); } catch { return false; } };
  // Epic Games: the launcher's manifests say which folder each game is in
  try {
    const md = path.join(process.env.ProgramData || "C:\ProgramData", "Epic", "EpicGamesLauncher", "Data", "Manifests");
    for (const f of fs.readdirSync(md)) {
      if (!/\.item$/i.test(f)) continue;
      let j; try { j = JSON.parse(fs.readFileSync(path.join(md, f), "utf8")); } catch { continue; }
      const loc = String(j.InstallLocation || "").replace(/[\\/]+$/, "").toLowerCase();
      if (loc && (low === loc || low.startsWith(loc + "\\") || low.startsWith(loc + "/")) && j.AppName && j.CatalogNamespace && j.CatalogItemId)
        return { name: "Epic Games", url: "com.epicgames.launcher://apps/" + encodeURIComponent(j.CatalogNamespace + ":" + j.CatalogItemId + ":" + j.AppName) + "?action=verify&silent=false",
          steps: "The Epic Games Launcher opens and checks the game's files (Library → ⋯ on the game → Manage → Verify, if it doesn't start by itself)." };
    }
  } catch {}
  for (const d of ups) {
    // GOG: the game's folder holds goggame-<id>.info
    let gog = null; try { gog = fs.readdirSync(d).find((f) => /^goggame-\d+\.info$/i.test(f)); } catch {}
    if (gog) return { name: "GOG Galaxy", url: "goggalaxy://openGameView/" + /\d+/.exec(gog)[0],
      steps: "GOG Galaxy opens the game's page: press the settings button next to Play → Manage installation → Verify / Repair." };
    if (has(d, ".build.info")) return { name: "Battle.net", url: "battlenet://",
      steps: "In the Battle.net app: pick the game, press the gear next to Play → Scan and Repair → Begin Scan." };
    if (has(d, "__Installer")) return { name: "EA app", url: "",
      steps: "In the EA app: Library → the game → ⋯ (Manage) → Repair." };
    if (has(d, "uplay_install.state")) return { name: "Ubisoft Connect", url: "uplay://",
      steps: "In Ubisoft Connect: Games → the game → Properties → Verify files." };
  }
  if (/\\(xboxgames|windowsapps)\\/i.test(low))
    return { name: "Xbox app", url: "xbox://",
      steps: "In the Xbox app: right-click the game → Manage → Files → Verify and repair." };
  return null;
}
/** The Proton version a Steam game ran with on Linux (Proton writes it in the game's compatdata folder). */
function protonOf(st) {
  if (!st) return "";
  const dir = path.join(st.lib, "compatdata", st.id);
  try { const c = fs.readFileSync(path.join(dir, "config_info"), "utf8").split("\n")[0].trim(); if (c && c.length < 60) return c; } catch {}
  try { const v = fs.readFileSync(path.join(dir, "version"), "utf8").trim(); if (v && v.length < 60) return v; } catch {}
  return "";
}
/** The shader caches the graphics drivers keep, and this game's own one in Steam: they're rebuilt by themselves. */
function shaderDirs(st) {
  const H = os.homedir(), out = [];
  if (LINUX) { const C = process.env.XDG_CACHE_HOME || path.join(H, ".cache"); out.push(["NVIDIA (OpenGL / Vulkan)", path.join(C, "nvidia", "GLCache")], ["Mesa (AMD and Intel)", path.join(C, "mesa_shader_cache")], ["Mesa (AMD and Intel)", path.join(C, "mesa_shader_cache_db")]); }
  else {
    const L = process.env.LOCALAPPDATA || path.join(H, "AppData", "Local");
    out.push(["NVIDIA (DirectX)", path.join(L, "NVIDIA", "DXCache")], ["NVIDIA (OpenGL / Vulkan)", path.join(L, "NVIDIA", "GLCache")], ["NVIDIA", path.join(process.env.ProgramData || "C:\\ProgramData", "NVIDIA Corporation", "NV_Cache")],
      ["AMD (DirectX)", path.join(L, "AMD", "DxCache")], ["AMD (DirectX 12)", path.join(L, "AMD", "DxcCache")], ["AMD (Vulkan)", path.join(L, "AMD", "VkCache")], ["AMD (OpenGL)", path.join(L, "AMD", "GLCache")],
      ["Intel", path.join(L, "Intel", "ShaderCache")], ["Windows (DirectX)", path.join(L, "D3DSCache")]);
  }
  if (st) out.push(["This game's Steam shader cache", path.join(st.lib, "shadercache", st.id)]);
  return out;
}
function dirSize(d) { let n = 0, c = 0; const walk = (x) => { let es; try { es = fs.readdirSync(x, { withFileTypes: true }); } catch { return; } for (const e of es) { const y = path.join(x, e.name); if (e.isDirectory()) walk(y); else { try { n += fs.statSync(y).size; c++; } catch {} } } }; walk(d); return { bytes: n, files: c }; }
function clearDir(d) { let freed = 0, kept = 0; const walk = (x) => { let es; try { es = fs.readdirSync(x, { withFileTypes: true }); } catch { return; } for (const e of es) { const y = path.join(x, e.name); if (e.isDirectory()) { walk(y); try { fs.rmdirSync(y); } catch {} } else { let sz = 0; try { sz = fs.statSync(y).size; fs.rmSync(y, { force: true }); freed += sz; } catch { kept++; } } } }; walk(d); return { freed, kept }; }
/** Replace the user name, the home folder's name and the PC's name with stars (for text shared on Discord). */
function hideNames(text) {
  const words = [...new Set([os.userInfo().username, path.basename(os.homedir()), os.hostname()].filter((w) => w && w.length >= 3))].sort((a, b) => b.length - a.length);
  let t = String(text || ""); for (const w of words) t = t.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "*".repeat(w.length));
  return t;
}

function redactCopy(from, to) {
  const words = [...new Set([os.userInfo().username, path.basename(os.homedir()), os.hostname()].filter((w) => w && w.length >= 3))].sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const res = []; for (const w of words) { const b = Buffer.from(w, "utf8").toString("latin1"), u = Buffer.from(w, "utf16le").toString("latin1"); res.push([new RegExp(esc(b), "gi"), "*".repeat(b.length)], [new RegExp(u.split("").map(esc).join(""), "gi"), "*\0".repeat(w.length)]); }
  const walk = (a, b) => { fs.mkdirSync(b, { recursive: true }); for (const e of fs.readdirSync(a, { withFileTypes: true })) { const x = path.join(a, e.name), y = path.join(b, e.name); if (e.isDirectory()) walk(x, y); else if (e.isFile()) { let t = fs.readFileSync(x).toString("latin1"); for (const [re, to] of res) t = t.replace(re, to); fs.writeFileSync(y, Buffer.from(t, "latin1")); } } };
  walk(from, to);
}
exports.liveCount = () => live.size;
