/* The Game settings tab: finds each game's settings files on this PC and lets you change them from the app.
 *
 * Where it looks, for each game on the Games tab:
 *   - its engine says where it keeps them: Unreal (AppData\Local\<project>\Saved\Config\Windows…), Unity (the Registry,
 *     HKCU\Software\<company>\<product>, and AppData\LocalLow\<company>\<product>), Godot (AppData\Roaming\Godot\
 *     app_userdata\<name>), Source (cfg in the game's folder);
 *   - the usual places, by the game's name: Documents\My Games, Documents, AppData Local / LocalLow / Roaming, Saved Games,
 *     the game's own folder, Steam's cloud copies;
 *   - PCGamingWiki's "Configuration file location" for the game, only while Settings → Game settings → "Look up where a
 *     game keeps its settings on PCGamingWiki" is on (the game's name goes to www.pcgamingwiki.com, nothing else). That
 *     also answers for a game that isn't on this PC: where its files would be.
 *   - any file or folder you add by hand.
 * Saving: a copy of the file first (in the app's folder, "Game settings backups"), never while the game is running (the
 * change waits, and is written as soon as the game closes), and the file can be made read-only after (a switch).
 * Nothing about your games or files is sent anywhere. */
const { app, ipcMain, dialog, shell, clipboard } = require("electron");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFile } = require("child_process");

const WIN = process.platform === "win32";
let W = null;                     // watch.js: the Games tab's list, shared or not, the app's folder
let DIR = "", CFGF = "", BAK = "";
let CFG = null;
const DEF = (shared) => ({ lookup: !shared, readOnly: false, wait: !shared, keep: 10, hidden: [], extra: [], changed: {}, pending: [], recent: [] });
const saveCfg = () => { try { fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(CFGF, JSON.stringify(CFG, null, 1)); } catch {} };
const exists = (p) => { try { fs.accessSync(p); return true; } catch { return false; } };
const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };
const ls = (p) => { try { return fs.readdirSync(p, { withFileTypes: true }); } catch { return []; } };
const run = (file, args, ms) => new Promise((res) => { try { execFile(file, args, { windowsHide: true, timeout: ms || 15000, maxBuffer: 8e6, encoding: "utf8" }, (e, out) => res(e ? "" : String(out || ""))); } catch { res(""); } });
const norm = (s) => String(s || "").toLowerCase().replace(/\(tm\)|™|®|©/g, "").replace(/[^a-z0-9]+/g, "");
const clip = (v, n) => String(v == null ? "" : v).replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, n);

/* ---------- the places games keep their settings */
function roots() {
  const home = os.homedir(), docs = (() => { try { return app.getPath("documents"); } catch { return path.join(home, "Documents"); } })();
  const local = process.env.LOCALAPPDATA || path.join(home, "AppData", "Local"), roam = process.env.APPDATA || path.join(home, "AppData", "Roaming");
  return [
    { id: "mygames", label: "Documents\\My Games", path: path.join(docs, "My Games") },
    { id: "docs", label: "Documents", path: docs },
    { id: "local", label: "AppData\\Local", path: local },
    { id: "locallow", label: "AppData\\LocalLow", path: path.join(home, "AppData", "LocalLow") },
    { id: "roaming", label: "AppData\\Roaming", path: roam },
    { id: "saved", label: "Saved Games", path: path.join(home, "Saved Games") },
    { id: "registry", label: "Registry", path: "HKCU\\Software" },
    { id: "gamedir", label: "The game's folder", path: "" },
    { id: "steamcloud", label: "Steam's cloud copies", path: steamDir() ? path.join(steamDir(), "userdata") : "" },
    { id: "other", label: "Added by you", path: "" },
  ];
}
let steamCache = null;
function steamDir() {
  if (steamCache !== null) return steamCache;
  for (const p of [path.join(process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)", "Steam"), path.join(process.env.ProgramFiles || "C:\\Program Files", "Steam")]) if (isDir(p)) return (steamCache = p);
  return (steamCache = "");
}
const SETTINGS_RE = /(settings|config|option|pref|user|engine|input|game|graphics|video|display|audio|controls|keybind|scalability|autoexec)[^\\/]*\.(ini|cfg|json|xml|conf|config|txt|yaml|yml|lua|toml|vdf)$/i;
const EXT_RE = /\.(ini|cfg|json|xml|conf|config|yaml|yml|toml|vdf)$/i;
const SKIP_RE = /(\\|\/)(logs?|crash(es|reports)?|cache|shadercache|webcache|cef|gpucache|screenshots?|saves?|savegames?|backups?|mods)(\\|\/|$)/i;
// settings-looking files under a folder (a few levels down, small files only)
function filesIn(dir, depth, out, max) {
  if (out.length >= max || depth < 0 || SKIP_RE.test(dir + "\\")) return out;
  for (const e of ls(dir)) {
    if (out.length >= max) break;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) filesIn(p, depth - 1, out, max);
    else if (EXT_RE.test(e.name) && (SETTINGS_RE.test(e.name) || /\.(ini|cfg)$/i.test(e.name))) { try { const st = fs.statSync(p); if (st.size > 0 && st.size < 2e6) out.push(p); } catch {} }
  }
  return out;
}
/* ---------- a game's engine, from its folder */
function engineOf(exe) {
  const dir = path.dirname(exe), name = path.basename(exe, ".exe");
  const up = (n) => { let d = dir; for (let i = 0; i < n; i++) d = path.dirname(d); return d; };
  // Unreal: <Project>\Binaries\Win64\<Project>-Win64-Shipping.exe, or a launcher exe next to Engine\ and <Project>\
  const m = /^(.+?)-(?:Win64|WinGDK|Win32)-Shipping$/i.exec(name);
  if (m || exists(path.join(up(2), "Engine")) || exists(path.join(up(3), "Engine")) || exists(path.join(dir, "Engine"))) {
    let project = m ? m[1] : "";
    if (!project) for (const e of ls(dir)) if (e.isDirectory() && exists(path.join(dir, e.name, "Binaries"))) { project = e.name; break; }
    if (!project && /Binaries$/i.test(path.dirname(dir))) project = path.basename(up(2));
    return { engine: "Unreal", project: project || name };
  }
  // Unity: <name>_Data\ next to the exe; app.info holds the company and product names
  const data = path.join(dir, name + "_Data");
  if (isDir(data) || exists(path.join(dir, "UnityPlayer.dll"))) {
    let company = "", product = "";
    try { const l = fs.readFileSync(path.join(data, "app.info"), "utf8").split(/\r?\n/); company = l[0] || ""; product = l[1] || ""; } catch {}
    return { engine: "Unity", company, product: product || name };
  }
  // Godot: a .pck next to the exe
  if (ls(dir).some((e) => /\.pck$/i.test(e.name))) return { engine: "Godot", project: name };
  // Source: a gameinfo.txt in a sub-folder
  for (const e of ls(dir)) if (e.isDirectory() && exists(path.join(dir, e.name, "gameinfo.txt"))) return { engine: "Source", mod: e.name };
  return { engine: "" };
}
/* ---------- PCGamingWiki: the "Configuration file(s) location" rows of a game's page */
const PCGW = "https://www.pcgamingwiki.com/w/api.php?format=json&";
const pcgwCache = new Map();
async function pcgwPaths(title) {
  title = clip(title, 200); if (!title) return [];
  if (pcgwCache.has(title)) return pcgwCache.get(title);
  let out = [];
  try {
    const r = await fetch(PCGW + "action=parse&prop=wikitext&redirects=1&page=" + encodeURIComponent(title), { headers: { "User-Agent": "aGoldenDiagnose" }, signal: AbortSignal.timeout(15000) });
    const j = r.ok ? await r.json() : null, wt = j && j.parse && j.parse.wikitext && (j.parse.wikitext["*"] || j.parse.wikitext);
    if (typeof wt === "string") {
      const at = wt.search(/===\s*Configuration file\(s\) location\s*===/i), part = at >= 0 ? wt.slice(at, at + 6000) : "";
      for (const m of part.matchAll(/\{\{Game data\/config\|Windows\|([^\n]*)\}\}\s*$/gim)) for (const p of m[1].split("|")) { const x = expand(p); if (x) out.push(x); }
    }
  } catch {}
  out = [...new Set(out)].slice(0, 12);
  pcgwCache.set(title, out); return out;
}
// PCGamingWiki's path words ({{p|localappdata}}…) as this PC's folders; {{p|uid}} and the like become "*"
function expand(s) {
  const home = os.homedir();
  const P = { game: "<game>", userprofile: home, "userprofile\\documents": path.join(home, "Documents"), appdata: process.env.APPDATA || path.join(home, "AppData", "Roaming"),
    localappdata: process.env.LOCALAPPDATA || path.join(home, "AppData", "Local"), "localappdata\\low": path.join(home, "AppData", "LocalLow"), programdata: process.env.ProgramData || "C:\\ProgramData",
    public: process.env.PUBLIC || "C:\\Users\\Public", steam: steamDir() || "<Steam>", hkcu: "HKEY_CURRENT_USER", hklm: "HKEY_LOCAL_MACHINE", wow64: "WOW6432Node", windir: process.env.windir || "C:\\Windows" };
  let x = String(s).replace(/<ref[\s\S]*?<\/ref>|<ref[^>]*\/>/gi, "").replace(/<[^>]+>/g, "").trim();
  x = x.replace(/\{\{p\|([^}]+)\}\}/gi, (_, k) => { k = k.toLowerCase().trim(); return P[k] != null ? P[k] : "*"; }).replace(/\{\{[^}]*\}\}/g, "*").replace(/\//g, "\\").replace(/\\+$/, "");
  return /^[A-Za-z]:\\|^HKEY_|^<game>|^<Steam>/.test(x) ? x : "";
}
/* ---------- the files themselves: as plain settings */
function kindOf(f) { if (/^HKEY_|^HKCU\\/i.test(f)) return "reg"; const e = path.extname(f).toLowerCase(); return e === ".json" ? "json" : e === ".xml" || e === ".config" ? "xml" : e === ".cfg" || e === ".vdf" ? "cfg" : "ini"; }
function parse(kind, text) {
  const out = [];
  const lines = text.split(/\r?\n/);
  if (kind === "ini" || kind === "cfg") {
    let sect = "";
    lines.forEach((l, i) => {
      const t = l.trim(); if (!t || /^[;#]|^\/\//.test(t)) return;
      const s = /^\[(.+)\]$/.exec(t); if (s) { sect = s[1]; return; }
      let m = /^([^=]+?)\s*=\s*(.*)$/.exec(t);
      if (!m && kind === "cfg") m = /^"?([\w.+\-]+)"?\s+"?([^"]*)"?\s*$/.exec(t);
      if (m) out.push({ sect, key: m[1].trim(), val: m[2].trim().replace(/^"(.*)"$/, "$1"), line: i });
    });
  } else if (kind === "json") {
    try { const walk = (o, pre) => { for (const [k, v] of Object.entries(o)) { if (out.length > 800) return; if (v && typeof v === "object" && !Array.isArray(v)) walk(v, pre ? pre + "." + k : k); else out.push({ sect: pre, key: k, val: Array.isArray(v) ? JSON.stringify(v) : String(v), path: (pre ? pre + "." : "") + k }); } }; walk(JSON.parse(text), ""); } catch {}
  } else if (kind === "xml") {
    let m; const re = /<([\w:.-]+)([^<>]*?)\/?>([^<]*)/g;
    while ((m = re.exec(text)) && out.length < 800) {
      const tag = m[1]; for (const a of m[2].matchAll(/([\w:.-]+)\s*=\s*"([^"]*)"/g)) out.push({ sect: tag, key: a[1], val: a[2], at: m.index });
      if (m[3] && m[3].trim() && !/^\s*$/.test(m[3])) out.push({ sect: "", key: tag, val: m[3].trim(), at: m.index });
    }
  }
  return out.slice(0, 800);
}
// one setting changed in the file's text (the rest of the file stays exactly as it was)
function setIn(kind, text, e, val) {
  if (kind === "ini" || kind === "cfg") {
    const lines = text.split(/\r?\n/), eol = /\r\n/.test(text) ? "\r\n" : "\n";
    if (e.line != null && lines[e.line] != null) { const l = lines[e.line]; lines[e.line] = kind === "cfg" && !/=/.test(l) ? l.replace(/^(\s*"?[\w.+\-]+"?\s+)"?[^"]*"?\s*$/, (m, a) => a + (/"/.test(l) ? '"' + val + '"' : val)) : l.replace(/=.*$/, "=" + val); return lines.join(eol); }
    // a new setting (a hidden one): under its section, or a new section at the end
    const sect = e.sect || "", row = kind === "cfg" && !sect ? e.key + ' "' + val + '"' : e.key + "=" + val;
    if (!sect) return text.replace(/\s*$/, "") + eol + row + eol;
    const i = lines.findIndex((l) => l.trim() === "[" + sect + "]");
    if (i < 0) return text.replace(/\s*$/, "") + eol + eol + "[" + sect + "]" + eol + row + eol;
    let j = i + 1; while (j < lines.length && !/^\s*\[/.test(lines[j])) j++; while (j > i + 1 && !lines[j - 1].trim()) j--;
    lines.splice(j, 0, row); return lines.join(eol);
  }
  if (kind === "json") {
    const o = JSON.parse(text), keys = String(e.path || e.key).split("."); let at = o; for (const k of keys.slice(0, -1)) at = at[k] = at[k] && typeof at[k] === "object" ? at[k] : {};
    const k = keys[keys.length - 1], old = at[k]; at[k] = typeof old === "number" && val !== "" && isFinite(+val) ? +val : typeof old === "boolean" ? /^(true|1|on)$/i.test(val) : val;
    const ind = /\n([ \t]+)"/.exec(text); return JSON.stringify(o, null, ind ? ind[1] : 2);
  }
  if (kind === "xml") {
    const esc = String(val).replace(/[&<"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
    const head = text.slice(e.at), m = new RegExp("^(<" + e.sect.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[^<>]*?\\s" + e.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + '\\s*=\\s*")[^"]*(")').exec(head);
    if (m && e.sect) return text.slice(0, e.at) + head.replace(m[0], m[1] + esc + m[2]);
    const t = new RegExp("^(<" + e.key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[^<>]*>)[^<]*").exec(head);
    if (t) return text.slice(0, e.at) + head.replace(t[0], t[1] + esc);
  }
  throw new Error("That setting couldn't be changed in this file.");
}
/* ---------- the Registry (Unity games keep their settings there) */
async function regRead(key) {
  const o = await run("reg", ["query", key], 8000), out = [];
  for (const l of o.split(/\r?\n/)) { const m = /^\s{4}(.+?)\s{4}(REG_\w+)\s{4}(.*)$/.exec(l); if (!m) continue;
    let v = m[3].trim(); if (m[2] === "REG_DWORD" || m[2] === "REG_QWORD") v = String(parseInt(v, 16));
    else if (m[2] === "REG_BINARY") { try { v = Buffer.from(v.replace(/[^0-9a-f]/gi, ""), "hex").toString("utf8").replace(/\0+$/, ""); } catch {} }
    out.push({ sect: "", key: m[1], val: v, type: m[2] }); if (out.length > 600) break; }
  return out;
}
/* ---------- hidden settings: known tweaks for an engine that a game's own menu doesn't show */
const HIDDEN = {
  Unreal: [
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.MotionBlurQuality", val: "0", what: "Turns motion blur off." },
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.DepthOfFieldQuality", val: "0", what: "Turns depth of field (the blurred background) off." },
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.SceneColorFringeQuality", val: "0", what: "Turns chromatic aberration (coloured edges) off." },
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.Tonemapper.GrainQuantization", val: "0", what: "Removes the film grain the tone mapper adds." },
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.Tonemapper.Sharpen", val: "0.5", what: "Sharpens the picture (0 is off, 1 is strong)." },
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.DefaultFeature.LensFlare", val: "0", what: "Turns lens flares off." },
    { file: /Engine\.ini$/i, sect: "SystemSettings", key: "r.OneFrameThreadLag", val: "0", what: "Lowers input lag a little; can cost some frames per second." },
    { file: /Engine\.ini$/i, sect: "/Script/Engine.Engine", key: "bSmoothFrameRate", val: "False", what: "Stops the engine from capping and smoothing the frame rate on its own." },
    { file: /Engine\.ini$/i, sect: "/Script/Engine.RendererSettings", key: "r.ViewDistanceScale", val: "1.5", what: "Draws things further away (higher costs frames)." },
    { file: /GameUserSettings\.ini$/i, sect: "/Script/Engine.GameUserSettings", key: "FrameRateLimit", val: "0.000000", what: "The frame-rate cap the menu sets (0 is no cap)." },
  ],
  Source: [
    { file: /autoexec\.cfg$|config\.cfg$/i, sect: "", key: "fps_max", val: "0", what: "No frame-rate cap (0)." },
    { file: /autoexec\.cfg$|config\.cfg$/i, sect: "", key: "mat_motion_blur_enabled", val: "0", what: "Turns motion blur off." },
    { file: /autoexec\.cfg$|config\.cfg$/i, sect: "", key: "cl_showfps", val: "1", what: "Shows the frame rate in a corner." },
    { file: /autoexec\.cfg$|config\.cfg$/i, sect: "", key: "fov_desired", val: "90", what: "Field of view (most games limit it to 90)." },
  ],
  Unity: [
    { file: /^HKEY_|^HKCU/i, sect: "", key: "Screenmanager Fullscreen mode", val: "1", what: "1 = borderless full screen, 3 = in a window, 0 = exclusive full screen." },
    { file: /^HKEY_|^HKCU/i, sect: "", key: "UnitySelectMonitor", val: "0", what: "Which screen the game opens on (0 is the first)." },
  ],
  Godot: [],
};
/* ---------- finding everything */
let INDEX = null, scanning = null;
async function find() {
  const st = W.state(), games = (st.games || []).filter((g) => !CFG.hidden.includes(g.key));
  const R = roots(), byName = new Map();
  // the first level of each place, once: folder names to match games against
  const top = {};
  for (const r of R) if (r.path && r.id !== "registry" && r.id !== "gamedir" && r.id !== "steamcloud") top[r.id] = ls(r.path).filter((e) => e.isDirectory()).map((e) => e.name);
  top.locallow2 = []; for (const co of top.locallow || []) for (const e of ls(path.join(R[3].path, co))) if (e.isDirectory()) top.locallow2.push(co + "\\" + e.name);
  const out = [];
  for (const g of games) {
    const files = new Map(), add = (f, place, why) => { const k = f.toLowerCase(); if (!files.has(k)) files.set(k, { file: f, place, why }); };
    const exe = g.path || "", dir = exe ? path.dirname(exe) : "", eng = exe ? engineOf(exe) : { engine: "" }, n = norm(g.name);
    // the engine's own place
    if (eng.engine === "Unreal") for (const sub of ["Windows", "WindowsNoEditor", "WinGDK", "WindowsClient"]) { const p = path.join(R[2].path, eng.project, "Saved", "Config", sub); for (const f of filesIn(p, 1, [], 20)) add(f, "local", "Unreal"); }
    if (eng.engine === "Unity" && eng.company) { const p = path.join(R[3].path, eng.company, eng.product); for (const f of filesIn(p, 3, [], 20)) add(f, "locallow", "Unity"); add("HKEY_CURRENT_USER\\Software\\" + eng.company + "\\" + eng.product, "registry", "Unity"); }
    if (eng.engine === "Godot") { const p = path.join(R[4].path, "Godot", "app_userdata", eng.project); for (const f of filesIn(p, 2, [], 20)) add(f, "roaming", "Godot"); }
    if (eng.engine === "Source") for (const f of filesIn(path.join(dir, eng.mod, "cfg"), 0, [], 20)) add(f, "gamedir", "Source");
    // the usual places, by name (the whole name, or a folder name that is most of it)
    const match = (name) => { const m = norm(name); return m.length >= 3 && (m === n || (n.length >= 5 && (m.includes(n) || (n.includes(m) && m.length >= n.length * 0.6)))); };
    for (const id of ["mygames", "docs", "local", "roaming", "saved"]) for (const f of (top[id] || []).filter(match)) { if (id === "docs" && /^my games$/i.test(f)) continue; for (const x of filesIn(path.join(R.find((r) => r.id === id).path, f), 3, [], 25)) add(x, id, "name"); }
    for (const f of (top.locallow2 || []).filter((x) => match(x.split("\\")[1]))) for (const x of filesIn(path.join(R[3].path, f), 3, [], 25)) add(x, "locallow", "name");
    // the game's own folder (settings-looking files only, two levels)
    if (dir) for (const f of filesIn(dir, 1, [], 25)) if (SETTINGS_RE.test(path.basename(f)) && !/steam_api|steam_emu|unins|redist/i.test(f)) add(f, "gamedir", "folder");
    // Steam's cloud copies for its Steam id
    if (g.steam && R[8].path) for (const u of ls(R[8].path)) if (u.isDirectory()) for (const f of filesIn(path.join(R[8].path, u.name, String(g.steam), "remote"), 2, [], 15)) add(f, "steamcloud", "Steam");
    // PCGamingWiki, when allowed
    let wiki = [];
    if (CFG.lookup) { wiki = (await pcgwPaths(g.pcgw || g.name)).map((p) => p.replace("<game>", dir || "<game>")); for (const p of wiki) { if (/^HKEY_/i.test(p)) { if (!p.includes("*")) add(p, "registry", "PCGamingWiki"); continue; } if (p.includes("*") || p.startsWith("<")) continue; if (isDir(p)) for (const f of filesIn(p, 2, [], 20)) add(f, placeOf(p, R), "PCGamingWiki"); else if (exists(p)) add(p, placeOf(p, R), "PCGamingWiki"); } }
    // added by hand
    for (const x of CFG.extra.filter((x) => x.key === g.key)) { if (isDir(x.path)) for (const f of filesIn(x.path, 3, [], 40)) add(f, "other", "you"); else add(x.path, "other", "you"); }
    // where the files would be, when PCGamingWiki names places that aren't on this PC (shown greyed on the map)
    const would = wiki.filter((p) => !p.includes("<") && !/^HKEY_/i.test(p) && !exists(p) && !isDir(p)).slice(0, 4).map((p) => ({ place: placeOf(p, R), path: p }));
    out.push({ key: g.key, name: g.name, exe, engine: eng.engine, store: g.steam ? "Steam" : (g.store || g.launcher || ""), running: !!g.running, files: [...files.values()].slice(0, 60), wiki, would });
    byName.set(g.key, true);
  }
  for (const x of CFG.extra.filter((x) => !x.key)) out.push({ key: "extra:" + x.path, name: path.basename(x.path), exe: "", engine: "", running: false, files: isDir(x.path) ? filesIn(x.path, 3, [], 40).map((f) => ({ file: f, place: "other", why: "you" })) : [{ file: x.path, place: "other", why: "you" }], wiki: [] });
  // each file's settings, for the search (read once here)
  for (const g of out) for (const f of g.files) {
    f.kind = kindOf(f.file);
    try {
      if (f.kind === "reg") { f.entries = WIN ? await regRead(f.file) : []; f.mtime = 0; }
      else { const st = fs.statSync(f.file); f.mtime = st.mtimeMs; f.size = st.size; f.ro = !(st.mode & 0o200); f.entries = parse(f.kind, fs.readFileSync(f.file, "utf8")).map(({ sect, key, val }) => ({ sect, key, val })); }
    } catch { f.entries = []; f.gone = true; }
    f.changed = Object.keys(CFG.changed[f.file] || {}).length;
  }
  INDEX = { at: Date.now(), games: out, places: R.map(({ id, label, path: p }) => ({ id, label, path: p })), hidden: CFG.hidden.slice(), pending: CFG.pending.map((p) => ({ file: p.file, game: p.game })) };
  return INDEX;
}
function placeOf(p, R) { const l = p.toLowerCase(); let best = "other", len = 0; for (const r of R) if (r.path && l.startsWith(r.path.toLowerCase() + "\\") && r.path.length > len) { best = r.id; len = r.path.length; } return best; }

/* ---------- saving: a backup first, never while the game runs, read-only after if asked */
const bakDir = (f) => path.join(BAK, f.replace(/^[A-Za-z]:\\/, "").replace(/[\\/:*?"<>|]+/g, "_").slice(-150));
function backup(f) {
  const d = bakDir(f); fs.mkdirSync(d, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19);
  const name = stamp + path.extname(f); fs.copyFileSync(f, path.join(d, name));
  const all = ls(d).filter((e) => e.isFile()).map((e) => e.name).sort(); for (const old of all.slice(0, Math.max(0, all.length - Math.max(1, CFG.keep | 0)))) try { fs.unlinkSync(path.join(d, old)); } catch {}
  return name;
}
async function regBackup(key) { const d = bakDir(key); fs.mkdirSync(d, { recursive: true }); const name = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19) + ".reg"; await run("reg", ["export", key, path.join(d, name), "/y"], 10000); return name; }
function gameRunning(gkey) { try { return W.state().games.some((g) => g.key === gkey && g.running); } catch { return false; } }
async function write(job) {
  const { file, text, reg } = job;
  if (reg) {
    const bak = await regBackup(file);
    for (const r of reg) { const t = /^REG_(DWORD|QWORD)$/.test(r.type) ? r.type : "REG_SZ"; const d = t === "REG_SZ" ? String(r.val) : String(parseInt(r.val, 10) || 0);
      if (r.type === "REG_BINARY") { const hex = Buffer.from(String(r.val) + "\0", "utf8").toString("hex"); await run("reg", ["add", file, "/v", r.key, "/t", "REG_BINARY", "/d", hex, "/f"], 8000); }
      else await run("reg", ["add", file, "/v", r.key, "/t", t, "/d", d, "/f"], 8000); }
    return bak;
  }
  let bak = "";
  if (exists(file)) { try { fs.chmodSync(file, 0o666); } catch {} bak = backup(file); }
  else fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file + ".agd-tmp", text); fs.renameSync(file + ".agd-tmp", file);
  if (CFG.readOnly) try { fs.chmodSync(file, 0o444); } catch {}
  return bak;
}
/* (owner 12-11, queue Q007) each save is remembered with the backup made just before it, so a crash of that game soon
   after can say so in its report, with Put back (the file as it was before the change). The last 40, on this PC only. */
function remember(job, game, changes, bak) {
  CFG.recent = [{ game: String(game || ""), file: job.file, at: Date.now(), bak: bak || "", what: (changes || []).slice(0, 6).map((x) => ({ key: (x.sect ? x.sect + " / " : "") + x.key, from: String(x.from == null ? "" : x.from).slice(0, 60), to: String(x.to == null ? "" : x.to).slice(0, 60) })) }].concat(CFG.recent || []).slice(0, 40);
}
function note(file, changes) { const c = CFG.changed[file] = CFG.changed[file] || {}; for (const x of changes) { const k = (x.sect ? x.sect + " / " : "") + x.key; c[k] = { from: c[k] ? c[k].from : x.from, to: x.to, at: Date.now() }; } }
// changes that waited for a game to close are written as soon as it has
setInterval(async () => {
  if (!CFG || !CFG.pending.length) return;
  const keep = [];
  for (const p of CFG.pending) { if (gameRunning(p.game)) { keep.push(p); continue; } try { remember(p, p.game, p.changes, await write(p)); note(p.file, p.changes || []); tellWin({ text: "Saved the waiting change to " + path.basename(p.file) + " now that the game has closed." }); } catch (e) { keep.push(p); } }
  CFG.pending = keep; saveCfg();
}, 5000).unref();
const preFile = (game) => path.join(DIR, "Presets", String(game || "game").replace(/[\\/:*?"<>|]+/g, "_").slice(0, 120) + ".json");
function readPre(game) { try { return JSON.parse(fs.readFileSync(preFile(game), "utf8")) || {}; } catch { return {}; } }
function writePre(game, all) { fs.mkdirSync(path.dirname(preFile(game)), { recursive: true }); fs.writeFileSync(preFile(game), JSON.stringify(all)); }
/* saving one file: a = { file, game, set: [{sect,key,val, line?, path?, at?}], text? (the whole file as you typed it) } */
async function saveOne(a) {
  const f = String(a.file || ""), kind = kindOf(f), changes = [];
  let job;
  if (kind === "reg") { const now = await regRead(f); job = { file: f, reg: (a.set || []).map((x) => { const o = now.find((y) => y.key === x.key); changes.push({ key: x.key, from: o ? o.val : "", to: x.val }); return { key: x.key, val: x.val, type: x.type || (o && o.type) || (/^-?\d+$/.test(String(x.val)) ? "REG_DWORD" : "REG_SZ") }; }) }; }
  else {
    let text = exists(f) ? fs.readFileSync(f, "utf8") : "";
    if (typeof a.text === "string") { changes.push(a.preset ? { key: "(the preset " + a.preset + ")", from: "", to: "edited" } : { key: "(the whole file)", from: "", to: "edited" }); text = a.text; }
    for (const x of a.set || []) { const cur = parse(kind, text); const e = cur.find((y) => y.key === x.key && (y.sect || "") === (x.sect || "")) || { sect: x.sect || "", key: x.key }; changes.push({ sect: x.sect, key: x.key, from: e.val != null ? e.val : "(not set)", to: x.val }); text = setIn(kind, text, e, String(x.val)); }
    if (kind === "json") JSON.parse(text);           // never write a broken .json
    job = { file: f, text };
  }
  if (CFG.wait && gameRunning(a.game)) { CFG.pending = CFG.pending.filter((p) => p.file !== f).concat([Object.assign(job, { game: a.game, changes })]); saveCfg(); return { ok: true, waiting: true }; }
  remember(job, a.game, changes, await write(job)); note(f, changes); saveCfg(); INDEX = null;
  return { ok: true };
}
let getWin = () => null;
function tellWin(a) { try { const w = getWin(); if (w && !w.isDestroyed()) w.webContents.send("diag-note", a); } catch {} }

function start(o) {
  W = o.watch; getWin = o.getWin || getWin;
  DIR = path.join(W.DATA, "Game settings"); CFGF = path.join(DIR, "_settings.json"); BAK = path.join(DIR, "Backups");
  CFG = DEF(W.SHARED); try { CFG = Object.assign(CFG, JSON.parse(fs.readFileSync(CFGF, "utf8"))); } catch {}
  ipcMain.handle("diag-gset", async (_e, what, a) => {
    a = a || {};
    try {
      if (what === "index") { if (!a.again && INDEX && Date.now() - INDEX.at < 60000) return INDEX; if (!scanning) scanning = find().finally(() => { scanning = null; }); return await scanning; }
      if (what === "settings") { if (a.set) { for (const k of ["lookup", "readOnly", "wait"]) if (k in a.set) CFG[k] = !!a.set[k]; if ("keep" in a.set) CFG.keep = Math.max(1, Math.min(100, a.set.keep | 0)); saveCfg(); } return { lookup: CFG.lookup, readOnly: CFG.readOnly, wait: CFG.wait, keep: CFG.keep, shared: W.SHARED, win: WIN }; }
      if (what === "read") {
        const f = String(a.file || ""), kind = kindOf(f);
        if (kind === "reg") return { ok: true, kind, text: "", entries: WIN ? await regRead(f) : [] };
        const text = fs.readFileSync(f, "utf8"); const st = fs.statSync(f);
        return { ok: true, kind, text, entries: parse(kind, text), ro: !(st.mode & 0o200), changed: CFG.changed[f] || {}, backups: ls(bakDir(f)).filter((e) => e.isFile()).map((e) => e.name).sort().reverse() };
      }
      if (what === "save") return await saveOne(a);
      /* (owner 12-11, queue Q007) presets per game: a copy of all its settings files (not the registry) under a name
         (Performance, Quality…) in "Game settings\Presets"; Use puts them all back at once, each file saved as a change
         is (a backup first, waiting while the game runs, remembered for the crash note). */
      if (what === "presets") return { ok: true, list: Object.entries(readPre(a.game)).map(([name, p]) => ({ name, at: p.at, n: Object.keys(p.files || {}).length })).sort((x, y) => x.at - y.at) };
      if (what === "presetSave") {
        const name = String(a.name || "").trim().slice(0, 40); if (!name) return { ok: false, error: "Give the preset a name." };
        const files = {}; for (const f of (a.files || []).map(String)) { if (kindOf(f) === "reg" || !exists(f)) continue; try { if (fs.statSync(f).size < 2e6) files[f] = fs.readFileSync(f, "utf8"); } catch {} }
        if (!Object.keys(files).length) return { ok: false, error: "This game has no settings file that can be kept in a preset (registry settings can't)." };
        const all = readPre(a.game); all[name] = { at: Date.now(), files }; writePre(a.game, all); return { ok: true, n: Object.keys(files).length };
      }
      if (what === "presetUse") {
        const p = readPre(a.game)[String(a.name || "")]; if (!p) return { ok: false, error: "That preset is gone." };
        let done = 0, waiting = 0, same = 0; const failed = [];
        for (const [f, text] of Object.entries(p.files || {})) { try { if (exists(f) && fs.readFileSync(f, "utf8") === text) { same++; continue; } const r = await saveOne({ file: f, game: a.game, text, preset: String(a.name) }); if (r.waiting) waiting++; else done++; } catch (e) { failed.push(path.basename(f) + ": " + e.message); } }
        return { ok: true, done, waiting, same, failed };
      }
      if (what === "presetDel") { const all = readPre(a.game); delete all[String(a.name || "")]; writePre(a.game, all); return { ok: true }; }
      if (what === "engine") {
        /* (owner 12-11, queue Q007) one hidden setting in every game of an engine at once (motion blur off in all
           Unreal games): a = { engine, sect, key, go }. Without go: which games and files it would change. Each file is
           saved as one by one would be: a backup first, waiting while that game runs, remembered for the crash note. */
        const tip = (HIDDEN[a.engine] || []).find((h) => h.key === a.key && (h.sect || "") === (a.sect || "")); if (!tip) return { ok: false, error: "That setting isn't known for this engine." };
        const idx = INDEX && Date.now() - INDEX.at < 60000 ? INDEX : await (scanning || (scanning = find().finally(() => { scanning = null; })));
        const list = []; for (const g of idx.games || []) if (g.engine === a.engine) for (const f of g.files || []) if (tip.file.test(f.file || f)) list.push({ game: g.key, name: g.name, file: f.file || f });
        if (!a.go) return { ok: true, list: list.map((x) => ({ name: x.name, file: x.file })) };
        let done = 0, waiting = 0; const failed = [];
        for (const x of list) { try { const r = await saveOne({ file: x.file, game: x.game, set: [{ sect: tip.sect, key: tip.key, val: tip.val }] }); if (r.waiting) waiting++; else done++; } catch (e) { failed.push(x.name + ": " + e.message); } }
        return { ok: true, done, waiting, failed };
      }
      if (what === "restore") {
        const f = String(a.file || ""), src = path.join(bakDir(f), path.basename(String(a.name || "")));
        if (!exists(src)) return { ok: false, error: "That backup is gone." };
        if (gameRunning(a.game) && CFG.wait) return { ok: false, error: "Close the game first: its settings can't be put back while it runs." };
        if (/\.reg$/i.test(src)) { await run("reg", ["import", src], 10000); }
        else { if (exists(f)) { try { fs.chmodSync(f, 0o666); } catch {} backup(f); } fs.copyFileSync(src, f); if (CFG.readOnly) try { fs.chmodSync(f, 0o444); } catch {} }
        delete CFG.changed[f]; for (const x of CFG.recent || []) if (x.file === f) x.back = Date.now(); saveCfg(); INDEX = null; return { ok: true };
      }
      if (what === "near") {          // a = { exe, end }: this game's settings changes in the 3 hours before a crash, one per file
        const key = path.basename(String(a.exe || "")).toLowerCase(), end = +a.end || Date.now(), out = new Map();
        for (const x of CFG.recent || []) {
          if (!key || path.basename(String(x.game || "")).toLowerCase() !== key || x.back || x.at > end || end - x.at > 3 * 3600000) continue;
          const o = out.get(x.file);          // the earliest change in that time: its backup is the file as it was before all of them
          if (!o || x.at < o.at) out.set(x.file, Object.assign({}, x, { what: o ? x.what.concat(o.what).slice(0, 6) : x.what, n: (o ? o.n : 0) + 1 }));
          else { o.n++; }
        }
        return { ok: true, list: [...out.values()].map((x) => Object.assign(x, { name: path.basename(x.file), has: !!x.bak && exists(path.join(bakDir(x.file), x.bak)) })) };
      }
      if (what === "readonly") { const f = String(a.file || ""); fs.chmodSync(f, a.on ? 0o444 : 0o666); return { ok: true }; }
      if (what === "hidden") return HIDDEN;
      if (what === "hide") { CFG.hidden = CFG.hidden.filter((k) => k !== a.key); if (a.hide) CFG.hidden.push(String(a.key)); if (a.all) CFG.hidden = []; saveCfg(); INDEX = null; return { ok: true, hidden: CFG.hidden }; }
      if (what === "add") {
        const r = await dialog.showOpenDialog(getWin() || undefined, { properties: [a.folder ? "openDirectory" : "openFile"], title: a.folder ? "A folder that holds a game's settings" : "A game's settings file" });
        if (r.canceled || !r.filePaths[0]) return { ok: false, canceled: true };
        CFG.extra = CFG.extra.filter((x) => x.path !== r.filePaths[0]).concat([{ path: r.filePaths[0], key: a.key || "" }]); saveCfg(); INDEX = null; return { ok: true };
      }
      if (what === "unadd") { CFG.extra = CFG.extra.filter((x) => x.path !== a.path); saveCfg(); INDEX = null; return { ok: true }; }
      if (what === "lookup") {           // a game that isn't on this PC: where PCGamingWiki says its files would be
        if (!CFG.lookup) return { ok: false, error: "Looking up on PCGamingWiki is off (Settings → Game settings)." };
        const ps = await pcgwPaths(a.title); return { ok: true, paths: ps.map((p) => ({ path: p, here: !p.includes("*") && !p.startsWith("<") && (/^HKEY_/i.test(p) || exists(p)) })) };
      }
      if (what === "copy") { clipboard.writeText(String(a.text || "")); return { ok: true }; }
      if (what === "show") { const f = String(a.file || ""); if (exists(f)) shell.showItemInFolder(f); else if (isDir(path.dirname(f))) shell.openPath(path.dirname(f)); return { ok: true }; }
      if (what === "backups") { fs.mkdirSync(BAK, { recursive: true }); shell.openPath(BAK); return { ok: true }; }
      return { ok: false, error: "unknown" };
    } catch (e) { return { ok: false, error: clip(e.message, 200) }; }
  });
}
module.exports = { start, _parse: parse, _setIn: setIn, _expand: expand, _engineOf: engineOf };
