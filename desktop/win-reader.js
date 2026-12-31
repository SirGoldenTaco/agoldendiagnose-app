// aGoldenDiagnose on Windows: the part that talks to Windows (the Linux version is linux-helper.js).
//
// There is no helper program any more: this file is part of the app and is run by the app's own exe (Electron's own
// Node). It asks Windows directly, through Windows' own functions (kernel32, user32, psapi, pdh, advapi32, iphlpapi,
// wevtapi, powrprof), with the small koffi library that lets the app call them. Nothing is written to disk to be run.
//
// It WATCHES a game from the outside. It never injects anything into the game, never attaches a debugger and never
// reads the game's memory: it only asks Windows about the process (is it alive, how much CPU / memory / GPU it uses,
// is its window answering, what exit code it ended with). That is the same kind of access Task Manager uses.
//
// The app starts this once and talks to it over stdin / stdout, one JSON object per line (the same as on Linux):
//   -> {"id":1,"cmd":"procs"}                      <- {"re":1,"ok":true,"list":[...]}
//   <- {"ev":"found",...}  {"ev":"s",...}  {"ev":"exit",...}      (things it reports by itself)
// It opens no network port, no named pipe and no file to take orders from.
"use strict";
const fs = require("fs"), os = require("os"), path = require("path"), dgram = require("dgram"), dns = require("dns"), zlib = require("zlib");
const { execFile, spawn } = require("child_process");
const koffi = require("koffi");

const send = (o) => { try { process.stdout.write(JSON.stringify(o) + "\n"); } catch {} };
const CPUS = os.cpus().length || 1;
const SYS = process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", SYS32 = path.join(SYS, "System32");
const round = (v, d) => { const m = Math.pow(10, d || 0); return Math.round(v * m) / m; };

/* ------------------------------------------------------------------ Windows' own functions */
const K = koffi.load("kernel32.dll"), U = koffi.load("user32.dll"), PS = koffi.load("psapi.dll"), PDH = koffi.load("pdh.dll"),
  ADV = koffi.load("advapi32.dll"), IPH = koffi.load("iphlpapi.dll"), EVT = koffi.load("wevtapi.dll"), PWR = koffi.load("powrprof.dll"),
  SH = koffi.load("shell32.dll"), VER = koffi.load("version.dll"), NT = koffi.load("ntdll.dll");
const HANDLE = koffi.pointer("HANDLE", koffi.opaque());
const isBad = (h) => !h || koffi.address(h) === 0xffffffffffffffffn;

const PROCESSENTRY32W = koffi.struct("PROCESSENTRY32W", { dwSize: "uint32_t", cntUsage: "uint32_t", th32ProcessID: "uint32_t", th32DefaultHeapID: "uintptr_t", th32ModuleID: "uint32_t", cntThreads: "uint32_t", th32ParentProcessID: "uint32_t", pcPriClassBase: "int32_t", dwFlags: "uint32_t", szExeFile: koffi.array("char16_t", 260) });
const MEMSTAT = koffi.struct("MEMORYSTATUSEX", { dwLength: "uint32_t", dwMemoryLoad: "uint32_t", ullTotalPhys: "uint64_t", ullAvailPhys: "uint64_t", ullTotalPageFile: "uint64_t", ullAvailPageFile: "uint64_t", ullTotalVirtual: "uint64_t", ullAvailVirtual: "uint64_t", ullAvailExtendedVirtual: "uint64_t" });
const PMC2 = koffi.struct("PMC_EX2", { cb: "uint32_t", PageFaultCount: "uint32_t", a: koffi.array("uintptr_t", 9), PrivateWorkingSetSize: "uintptr_t", SharedCommitUsage: "uint64_t" });
const PMC = koffi.struct("PROCESS_MEMORY_COUNTERS_EX", { cb: "uint32_t", PageFaultCount: "uint32_t", PeakWorkingSetSize: "uintptr_t", WorkingSetSize: "uintptr_t", QuotaPeakPagedPoolUsage: "uintptr_t", QuotaPagedPoolUsage: "uintptr_t", QuotaPeakNonPagedPoolUsage: "uintptr_t", QuotaNonPagedPoolUsage: "uintptr_t", PagefileUsage: "uintptr_t", PeakPagefileUsage: "uintptr_t", PrivateUsage: "uintptr_t" });
const RECT = koffi.struct("RECT", { l: "int32_t", t: "int32_t", r: "int32_t", b: "int32_t" });
const MONITORINFO = koffi.struct("MONITORINFO", { cbSize: "uint32_t", rcMonitor: RECT, rcWork: RECT, dwFlags: "uint32_t" });

const f = {
  OpenProcess: K.func("HANDLE __stdcall OpenProcess(uint32_t access, bool inherit, uint32_t pid)"),
  CloseHandle: K.func("bool __stdcall CloseHandle(HANDLE h)"),
  WaitForSingleObject: K.func("uint32_t __stdcall WaitForSingleObject(HANDLE h, uint32_t ms)"),
  GetExitCodeProcess: K.func("bool __stdcall GetExitCodeProcess(HANDLE h, _Out_ uint32_t *code)"),
  GetProcessTimes: K.func("bool __stdcall GetProcessTimes(HANDLE h, _Out_ uint64_t *create, _Out_ uint64_t *exit, _Out_ uint64_t *kernel, _Out_ uint64_t *user)"),
  GetProcessHandleCount: K.func("bool __stdcall GetProcessHandleCount(HANDLE h, _Out_ uint32_t *count)"),
  QueryFullProcessImageNameW: K.func("bool __stdcall QueryFullProcessImageNameW(HANDLE h, uint32_t flags, _Out_ uint8_t *name, _Inout_ uint32_t *size)"),
  GetTickCount64: K.func("uint64_t __stdcall GetTickCount64()"),
  GlobalMemoryStatusEx: K.func("bool __stdcall GlobalMemoryStatusEx(_Inout_ MEMORYSTATUSEX *m)"),
  CreateToolhelp32Snapshot: K.func("HANDLE __stdcall CreateToolhelp32Snapshot(uint32_t flags, uint32_t pid)"),
  Process32FirstW: K.func("bool __stdcall Process32FirstW(HANDLE snap, _Inout_ PROCESSENTRY32W *e)"),
  Process32NextW: K.func("bool __stdcall Process32NextW(HANDLE snap, _Inout_ PROCESSENTRY32W *e)"),
  GetSystemTimes: K.func("bool __stdcall GetSystemTimes(_Out_ uint64_t *idle, _Out_ uint64_t *kernel, _Out_ uint64_t *user)"),
  GetLogicalDrives: K.func("uint32_t __stdcall GetLogicalDrives()"),
  GetDriveTypeW: K.func("uint32_t __stdcall GetDriveTypeW(const char16_t *root)"),
  GetDiskFreeSpaceExW: K.func("bool __stdcall GetDiskFreeSpaceExW(const char16_t *root, _Out_ uint64_t *avail, _Out_ uint64_t *total, _Out_ uint64_t *free)"),
  GetVolumeInformationW: K.func("bool __stdcall GetVolumeInformationW(const char16_t *root, _Out_ uint8_t *name, uint32_t nameSize, void *serial, void *maxLen, void *flags, void *fs, uint32_t fsSize)"),
  CreateFileW: K.func("HANDLE __stdcall CreateFileW(const char16_t *name, uint32_t access, uint32_t share, void *sec, uint32_t disp, uint32_t flags, void *tmpl)"),
  DeviceIoControl: K.func("bool __stdcall DeviceIoControl(HANDLE h, uint32_t code, void *inBuf, uint32_t inSize, _Out_ uint8_t *outBuf, uint32_t outSize, _Out_ uint32_t *ret, void *ov)"),
  OpenFileMappingW: K.func("HANDLE __stdcall OpenFileMappingW(uint32_t access, bool inherit, const char16_t *name)"),
  MapViewOfFile: K.func("void * __stdcall MapViewOfFile(HANDLE h, uint32_t access, uint32_t hi, uint32_t lo, uintptr_t size)"),
  UnmapViewOfFile: K.func("bool __stdcall UnmapViewOfFile(void *p)"),
  LocalFree: K.func("void * __stdcall LocalFree(void *p)"),
  MemInfo2: PS.func("bool __stdcall GetProcessMemoryInfo(HANDLE h, _Inout_ PMC_EX2 *c, uint32_t cb)"),
  GetProcessMemoryInfo: PS.func("bool __stdcall GetProcessMemoryInfo(HANDLE h, _Inout_ PROCESS_MEMORY_COUNTERS_EX *c, uint32_t cb)"),
  EnumProcessModulesEx: PS.func("bool __stdcall EnumProcessModulesEx(HANDLE h, _Out_ uint8_t *mods, uint32_t cb, _Out_ uint32_t *needed, uint32_t filter)"),
  GetModuleFileNameExW: PS.func("uint32_t __stdcall GetModuleFileNameExW(HANDLE h, uintptr_t mod, _Out_ uint8_t *name, uint32_t size)"),
  GetWindowThreadProcessId: U.func("uint32_t __stdcall GetWindowThreadProcessId(void *hwnd, _Out_ uint32_t *pid)"),
  IsWindowVisible: U.func("bool __stdcall IsWindowVisible(void *hwnd)"),
  GetWindow: U.func("void * __stdcall GetWindow(void *hwnd, uint32_t cmd)"),
  GetWindowTextW: U.func("int __stdcall GetWindowTextW(void *hwnd, _Out_ uint8_t *s, int max)"),
  IsHungAppWindow: U.func("bool __stdcall IsHungAppWindow(void *hwnd)"),
  GetSystemMetrics: U.func("int __stdcall GetSystemMetrics(int n)"),
  ShellExecuteW: SH.func("void * __stdcall ShellExecuteW(void *hwnd, const char16_t *op, const char16_t *file, const char16_t *params, const char16_t *dir, int show)"),
  GetFileVersionInfoSizeW: VER.func("uint32_t __stdcall GetFileVersionInfoSizeW(const char16_t *file, void *handle)"),
  GetFileVersionInfoW: VER.func("bool __stdcall GetFileVersionInfoW(const char16_t *file, uint32_t handle, uint32_t len, _Out_ uint8_t *data)"),
  VerQueryValueW: VER.func("bool __stdcall VerQueryValueW(uint8_t *block, const char16_t *sub, _Out_ void **buf, _Out_ uint32_t *len)"),
  PowerGetActiveScheme: PWR.func("uint32_t __stdcall PowerGetActiveScheme(void *root, _Out_ void **guid)"),
  PowerReadFriendlyName: PWR.func("uint32_t __stdcall PowerReadFriendlyName(void *root, void *scheme, void *sub, void *setting, _Out_ uint8_t *buf, _Inout_ uint32_t *size)"),
};
const EnumProc = koffi.proto("bool __stdcall EnumWindowsProc(void *hwnd, intptr_t l)");
f.EnumWindows = U.func("bool __stdcall EnumWindows(EnumWindowsProc *cb, intptr_t l)");
const w16 = (b, bytes) => { const s = b.toString("utf16le", 0, bytes === undefined ? b.length : bytes), i = s.indexOf("\0"); return i >= 0 ? s.slice(0, i) : s; };
const now = () => Date.now();
const ftMs = (ft) => Number(BigInt(ft) / 10000n - 11644473600000n);          // Windows file time -> ms since 1970

/* ------------------------------------------------------------------ the registry (reading, and the fixes you can undo) */
const HKLM = -2147483646, HKCU = -2147483647;          // (HKEY)0x80000002 / 0x80000001, sign-extended
f.RegOpenKeyExW = ADV.func("int32_t __stdcall RegOpenKeyExW(intptr_t key, const char16_t *sub, uint32_t opts, uint32_t sam, _Out_ intptr_t *out)");
f.RegCreateKeyExW = ADV.func("int32_t __stdcall RegCreateKeyExW(intptr_t key, const char16_t *sub, uint32_t res, void *cls, uint32_t opts, uint32_t sam, void *sec, _Out_ intptr_t *out, _Out_ uint32_t *disp)");
f.RegQueryValueExW = ADV.func("int32_t __stdcall RegQueryValueExW(intptr_t key, const char16_t *name, void *res, _Out_ uint32_t *type, _Out_ uint8_t *data, _Inout_ uint32_t *size)");
f.RegSetValueExW = ADV.func("int32_t __stdcall RegSetValueExW(intptr_t key, const char16_t *name, uint32_t res, uint32_t type, uint8_t *data, uint32_t size)");
f.RegDeleteValueW = ADV.func("int32_t __stdcall RegDeleteValueW(intptr_t key, const char16_t *name)");
f.RegEnumKeyExW = ADV.func("int32_t __stdcall RegEnumKeyExW(intptr_t key, uint32_t i, _Out_ uint8_t *name, _Inout_ uint32_t *len, void *res, void *cls, void *clsLen, void *time)");
f.RegEnumValueW = ADV.func("int32_t __stdcall RegEnumValueW(intptr_t key, uint32_t i, _Out_ uint8_t *name, _Inout_ uint32_t *len, void *res, _Out_ uint32_t *type, _Out_ uint8_t *data, _Inout_ uint32_t *size)");
f.RegCloseKey = ADV.func("int32_t __stdcall RegCloseKey(intptr_t key)");
const KEY_READ = 0x20019, KEY_WRITE = 0x20006, WOW64_64 = 0x100;
function regOpen(root, sub, write) { const o = [0]; return f.RegOpenKeyExW(root, sub, 0, (write ? KEY_READ | KEY_WRITE : KEY_READ) | WOW64_64, o) === 0 ? o[0] : 0; }
function regValue(k, name) {          // the value's content, or null when it isn't there
  const t = [0], sz = [0]; if (f.RegQueryValueExW(k, name, null, t, null, sz) !== 0) return null;
  const b = Buffer.alloc(Math.max(sz[0], 8) + 2), sz2 = [b.length - 2]; if (f.RegQueryValueExW(k, name, null, t, b, sz2) !== 0) return null;
  const type = t[0];
  if (type === 1 || type === 2) return w16(b, sz2[0]);          // REG_SZ, REG_EXPAND_SZ
  if (type === 4) return b.readUInt32LE(0);                      // REG_DWORD
  if (type === 11) return Number(b.readBigUInt64LE(0));          // REG_QWORD
  if (type === 7) return w16(b, sz2[0]).split("\0").filter(Boolean)[0] || "";          // REG_MULTI_SZ: the first one
  if (type === 3) return b.subarray(0, sz2[0]);
  return null;
}
function regGet(root, sub, name) { const k = regOpen(root, sub); if (!k) return null; try { return regValue(k, name); } finally { f.RegCloseKey(k); } }
function regSubkeys(root, sub) {
  const k = regOpen(root, sub); if (!k) return []; const out = [];
  try { for (let i = 0; i < 100000; i++) { const b = Buffer.alloc(520), len = [256]; if (f.RegEnumKeyExW(k, i, b, len, null, null, null, null) !== 0) break; out.push(w16(b, len[0] * 2)); } } finally { f.RegCloseKey(k); }
  return out;
}
/** Windows' firewall rules as Windows keeps them (reading needs no administrator rights): [{ id, data }]. firewall.js reads them. */
function firewallRules() {
  const k = regOpen(HKLM, "SYSTEM\\CurrentControlSet\\Services\\SharedAccess\\Parameters\\FirewallPolicy\\FirewallRules"); if (!k) return null; const out = [];
  try {
    for (let i = 0; i < 100000; i++) {
      const n = Buffer.alloc(32768), len = [16383], t = [0], d = Buffer.alloc(65536), size = [d.length], e = f.RegEnumValueW(k, i, n, len, null, t, d, size);
      if (e === 259) return out;          // no more values
      if (e !== 0) return null;           // half a list is no list
      if (t[0] === 1) out.push({ id: n.toString("utf16le", 0, len[0] * 2), data: w16(d, size[0]) });
    }
  } finally { f.RegCloseKey(k); }
  return out;
}
const sz = (s) => Buffer.from(String(s) + "\0", "utf16le");
const dword = (n) => { const b = Buffer.alloc(4); b.writeUInt32LE(n >>> 0); return b; };

/* ------------------------------------------------------------------ processes */
// Where game launchers keep their games: a program started from one of these is treated as a game.
const LIBS = ["\\steamapps\\common\\", "\\epic games\\", "\\gog galaxy\\games\\", "\\gog games\\", "\\xboxgames\\", "\\riot games\\", "\\ubisoft game launcher\\games\\", "\\ea games\\", "\\origin games\\", "\\rockstar games\\", "\\itch\\apps\\", "\\battle.net games\\", "\\amazon games\\library\\", "\\games\\"];
// Helpers that live in those folders but are not the game itself.
const NOT_GAMES = ["crash", "report", "launcher", "anticheat", "easyanticheat", "beservice", "battleye", "webhelper", "cefprocess", "cefsubprocess", "qtwebengine", "redist", "vc_redist", "dxsetup", "dotnet", "installer", "uninstall", "unins", "setup", "overlay", "updater", "update", "helper", "bootstrap", "prereq", "socialclub", "steamservice", "steamerrorreporter", "epicwebhelper", "ucsvc", "upc.exe", "gamebar", "touchup", "cleanup", "config", "diagnos", "benchmark", "server", "editor", "sdk", "activation", "language", "subprocess", "nvngx", "amd", "dlss", "vrserver", "vrmonitor", "vrcompositor", "vrdashboard", "vrwebhelper", "steamvr", "wallpaper"];
const ENGINE_FILES = ["UnityPlayer.dll", "GameAssembly.dll", "UnityCrashHandler64.exe", "steam_api64.dll", "steam_api.dll", "steam_appid.txt", "EOSSDK-Win64-Shipping.dll", "Galaxy64.dll", "Galaxy.dll", "GFSDK_Aftermath_Lib.x64.dll", "fmod.dll", "fmodstudio.dll", "bink2w64.dll", "PhysX3_x64.dll", "nvngx_dlss.dll", "amd_fidelityfx_dx12.dll", "libScePad.dll", "oo2core_9_win64.dll", "D3D12Core.dll", "libGodot.dll", "data.win", "nw.pak"];
const QUERY_LIMITED = 0x1000, SYNCHRONIZE = 0x00100000, VM_READ = 0x0010, QUERY_INFO = 0x0400;

function pathOf(pid) {
  const h = f.OpenProcess(QUERY_LIMITED, false, pid); if (isBad(h)) return "";
  try { const b = Buffer.alloc(2048), n = [1024]; return f.QueryFullProcessImageNameW(h, 0, b, n) ? w16(b, n[0] * 2) : ""; } finally { f.CloseHandle(h); }
}
function snapshot() {          // every program running: [{pid, name, threads}]
  const out = [], s = f.CreateToolhelp32Snapshot(2, 0); if (isBad(s)) return out;
  try { const e = { dwSize: koffi.sizeof(PROCESSENTRY32W) }; if (f.Process32FirstW(s, e)) do { out.push({ pid: e.th32ProcessID, ppid: e.th32ParentProcessID, name: String(e.szExeFile || ""), threads: e.cntThreads }); e.dwSize = koffi.sizeof(PROCESSENTRY32W); } while (f.Process32NextW(s, e)); } finally { f.CloseHandle(s); }
  return out;
}
function windows() {          // pid -> its main visible window and title
  const map = new Map();
  f.EnumWindows((hwnd) => {
    try {
      if (!f.IsWindowVisible(hwnd) || f.GetWindow(hwnd, 4)) return true;          // 4: GW_OWNER (owned pop-ups are not the main window)
      const pid = [0]; f.GetWindowThreadProcessId(hwnd, pid);
      const b = Buffer.alloc(600), n = f.GetWindowTextW(hwnd, b, 300); if (n <= 0) return true;
      if (!map.has(pid[0])) map.set(pid[0], { hwnd, title: w16(b, n * 2) });
    } catch {}
    return true;
  }, 0);
  return map;
}
const engineDirs = new Map();
function engineFolder(p, nameLow) {          // a game installed anywhere else is recognised by what sits next to it
  const dir = path.dirname(p), d = dir.toLowerCase();
  if (!dir || d.includes("\\appdata\\") || d.includes("\\program files\\windowsapps\\") || d.includes("\\programdata\\") || d.includes("\\common files\\") || d.includes("\\microsoft\\")) return false;
  if (engineDirs.has(d)) return engineDirs.get(d);
  let yes = nameLow.includes("-win64-shipping") || nameLow.includes("-wingdk-shipping") || d.endsWith("\\binaries\\win64") || d.endsWith("\\binaries\\wingdk");          // Unreal Engine
  try {
    if (!yes) yes = ENGINE_FILES.some((x) => fs.existsSync(path.join(dir, x)));
    if (!yes) yes = fs.existsSync(path.join(dir, path.basename(p, path.extname(p)) + "_Data"));          // Unity
    if (!yes) yes = fs.existsSync(path.join(dir, "Engine", "Binaries")) || fs.readdirSync(dir).some((n) => /\.(pck|rpa)$/i.test(n));          // Unreal's small starter, Godot, Ren'Py
  } catch {}
  engineDirs.set(d, yes); return yes;
}
function looksLikeGame(p, name) {
  const pl = p.toLowerCase(), n = name.toLowerCase();
  if (!pl || pl.includes("\\windows\\") || pl.includes("\\program files\\windowsapps\\microsoft.")) return false;
  if (NOT_GAMES.some((b) => n.includes(b))) return false;
  if (LIBS.some((m) => pl.includes(m))) return true;
  return engineFolder(p, n);
}
function procs() {
  const wins = windows(), list = [];
  for (const e of snapshot()) {
    if (e.pid <= 4 || e.pid === process.pid || e.pid === process.ppid) continue;
    const win = wins.get(e.pid); if (!win) continue;
    const p = pathOf(e.pid); if (!p || p.toLowerCase().includes("\\windows\\")) continue;
    list.push({ pid: e.pid, name: e.name, path: p, title: win.title, threads: e.threads, game: looksLikeGame(p, e.name), watched: watched.has(e.pid) });
  }
  return list;
}
function times(h) { const c = [0n], x = [0n], k = [0n], u = [0n]; return f.GetProcessTimes(h, c, x, k, u) ? { create: BigInt(c[0]), exit: BigInt(x[0]), cpu: BigInt(k[0]) + BigInt(u[0]) } : null; }

/* ------------------------------------------------------------------ watching */
const watched = new Map(), seen = new Set(), noPath = new Map();
let watchNames = new Set(), ignoreNames = new Set(), autoGames = true, interval = 2000;
function attach(pid, why, ppid) {
  if (watched.has(pid)) return true;
  const h = f.OpenProcess(QUERY_LIMITED | SYNCHRONIZE, false, pid); if (isBad(h)) return false;
  const b = Buffer.alloc(2048), n = [1024], p = f.QueryFullProcessImageNameW(h, 0, b, n) ? w16(b, n[0] * 2) : "";
  const t = times(h); let start = now(); if (t) { try { start = ftMs(t.create); } catch {} }
  const w = { pid, h, path: p, name: path.basename(p), startMs: start, lastCpu: t ? t.cpu : 0n, lastWall: now(), hwnd: null, hungSince: 0, hungTotal: 0, winTries: 0, winLast: 0, winFit: 0 };
  watched.set(pid, w);
  const win = windows().get(pid);
  send({ ev: "found", pid, ppid: ppid || 0, name: w.name, path: p, startMs: start, title: win ? win.title : "", why });
  return true;
}
function detach(pid) { const w = watched.get(pid); if (w) { try { f.CloseHandle(w.h); } catch {} watched.delete(pid); } }
function mem() { const m = { dwLength: koffi.sizeof(MEMSTAT) }; f.GlobalMemoryStatusEx(m); return m; }

/* ------------------------------------------------------------------ Windows' performance counters (the same numbers Task Manager shows) */
f.PdhOpenQueryW = PDH.func("uint32_t __stdcall PdhOpenQueryW(void *src, uintptr_t data, _Out_ void **q)");
f.PdhAddEnglishCounterW = PDH.func("uint32_t __stdcall PdhAddEnglishCounterW(void *q, const char16_t *path, uintptr_t data, _Out_ void **c)");
f.PdhCollectQueryData = PDH.func("uint32_t __stdcall PdhCollectQueryData(void *q)");
f.PdhRemoveCounter = PDH.func("uint32_t __stdcall PdhRemoveCounter(void *c)");
const FMTVAL = koffi.struct("PDH_FMT_COUNTERVALUE", { CStatus: "uint32_t", doubleValue: "double" });
const FMTITEM = koffi.struct("PDH_FMT_COUNTERVALUE_ITEM_W", { szName: "char16_t *", CStatus: "uint32_t", doubleValue: "double" });
f.PdhGetFormattedCounterValue = PDH.func("uint32_t __stdcall PdhGetFormattedCounterValue(void *c, uint32_t fmt, _Out_ uint32_t *type, _Out_ PDH_FMT_COUNTERVALUE *v)");
f.PdhGetFormattedCounterArrayW = PDH.func("uint32_t __stdcall PdhGetFormattedCounterArrayW(void *c, uint32_t fmt, _Inout_ uint32_t *size, _Out_ uint32_t *count, _Out_ uint8_t *buf)");
const PDH_DOUBLE = 0x200 | 0x8000;          // a double, not capped at 100
const counters = (() => {
  let q = null; const c = {};
  const add = (key, p) => { const o = [null]; if (q && f.PdhAddEnglishCounterW(q, p, 0, o) === 0) c[key] = o[0]; };
  function open() { if (q) return; const o = [null]; if (f.PdhOpenQueryW(null, 0, o) !== 0) return; q = o[0];
    add("cpu", "\\Processor(_Total)\\% Processor Time"); add("eng", "\\GPU Engine(*)\\Utilization Percentage");
    add("pmem", "\\GPU Process Memory(*)\\Dedicated Usage"); add("amem", "\\GPU Adapter Memory(*)\\Dedicated Usage"); add("tz", "\\Thermal Zone Information(*)\\Temperature");
    f.PdhCollectQueryData(q); }
  let at = 0;
  function collect() { open(); if (!q) return false; if (now() - at > 400) { f.PdhCollectQueryData(q); at = now(); } return true; }
  function one(key) { if (!c[key]) return -1; const t = [0], v = {}; return f.PdhGetFormattedCounterValue(c[key], PDH_DOUBLE, t, v) === 0 && v.CStatus <= 1 ? v.doubleValue : -1; }
  function many(key) {
    if (!c[key]) return []; const size = [0], count = [0];
    f.PdhGetFormattedCounterArrayW(c[key], PDH_DOUBLE, size, count, null); if (!size[0]) return [];
    const b = Buffer.alloc(size[0]); if (f.PdhGetFormattedCounterArrayW(c[key], PDH_DOUBLE, size, count, b) !== 0) return [];
    try { return koffi.decode(b, koffi.array(FMTITEM, count[0])).filter((x) => x.CStatus <= 1).map((x) => ({ name: String(x.szName || ""), v: x.doubleValue })); } catch { return []; }
  }
  return { collect, one, many };
})();
let gpuTick = 0, gpuEng = [], gpuPm = [], gpuAm = [];
function gpuRefresh() { if (!counters.collect()) return; gpuEng = counters.many("eng"); gpuPm = counters.many("pmem"); gpuAm = counters.many("amem"); }
function gpuUse(pid) {          // pid < 0: the whole PC
  const key = "pid_" + pid + "_"; let sum = 0;
  for (const x of gpuEng) { if (!x.name.includes("engtype_3D")) continue; if (pid >= 0 && !x.name.startsWith(key)) continue; sum += x.v; }
  return Math.min(100, round(sum, 1));
}
function gpuMemMB(pid) { const key = "pid_" + pid + "_"; let sum = 0; for (const x of pid >= 0 ? gpuPm : gpuAm) { if (pid >= 0 && !x.name.startsWith(key)) continue; sum += x.v; } return Math.round(sum / 1048576); }
// NVIDIA cards: temperature, power and more, from the driver's own tool (nvidia-smi, in System32, fixed arguments)
let smiFails = 0, smiPath = null; const smi = { temp: -1, power: -1, use: -1, mem: -1, memTotal: -1, fan: -1, name: "" };
function smiRead() {
  if (smiFails > 2) return;
  if (smiPath === null) smiPath = fs.existsSync(path.join(SYS32, "nvidia-smi.exe")) ? path.join(SYS32, "nvidia-smi.exe") : "";
  if (!smiPath) { smiFails = 99; return; }
  execFile(smiPath, ["--query-gpu=temperature.gpu,power.draw,utilization.gpu,memory.used,memory.total,fan.speed,name", "--format=csv,noheader,nounits"], { windowsHide: true, timeout: 1500 }, (e, out) => {
    if (e) { smiFails++; return; }
    const p = String(out || "").split(/\r?\n/)[0].split(","), n = (i) => { const v = parseFloat(String(p[i] || "").trim()); return isFinite(v) ? v : -1; };
    smi.temp = n(0); smi.power = n(1) >= 0 ? Math.round(n(1)) : -1; smi.use = n(2); smi.mem = n(3); smi.memTotal = n(4); smi.fan = n(5); smi.name = String(p[6] || "").trim(); smiFails = 0;
  });
}

/* ------------------------------------------------------------------ the sampler: one pass every `interval` */
function tick() {
  const t = now();
  if (autoGames || watchNames.size) {
    const alive = new Set();
    for (const e of snapshot()) {
      const pid = e.pid; alive.add(pid);
      if (pid <= 4 || seen.has(pid) || pid === process.pid || pid === process.ppid) continue;
      const name = e.name || "", low = name.toLowerCase();
      if (ignoreNames.has(low)) { seen.add(pid); continue; }
      const named = watchNames.has(low);
      if (!named && !autoGames) { seen.add(pid); continue; }
      if (!named) {
        const p = pathOf(pid);
        if (!p) { const tries = noPath.get(pid) || 0; if (tries < 5) { noPath.set(pid, tries + 1); continue; } }          // just started, or not readable yet: look again
        noPath.delete(pid);
        if (!looksLikeGame(p, name)) { seen.add(pid); continue; }
      }
      seen.add(pid); attach(pid, named ? "listed" : "library", e.ppid);
    }
    for (const p of [...seen]) if (!alive.has(p)) seen.delete(p);
  }
  if (!watched.size) return;
  if (gpuTick++ % 5 === 0) gpuRefresh(); else counters.collect();
  if (gpuTick % 3 === 1) smiRead();
  if (gpuTick % 5 !== 1) { gpuEng = counters.many("eng"); }
  const sysCpu = (() => { const v = counters.one("cpu"); return v >= 0 ? round(v, 1) : -1; })();
  const m = mem(), sysGpu = gpuUse(-1), sysVram = gpuMemMB(-1), wins = windows();
  for (const w of [...watched.values()]) {
    if (f.WaitForSingleObject(w.h, 0) === 0) {          // it ended
      const code = [0]; f.GetExitCodeProcess(w.h, code);
      const tm = times(w.h); let endMs = t; if (tm && tm.exit > 0n) { try { endMs = ftMs(tm.exit); } catch {} }
      send({ ev: "exit", pid: w.pid, code: code[0] >>> 0, t: endMs, hungMs: w.hungSince > 0 ? t - w.hungSince : 0, hungTotalMs: w.hungTotal });
      detach(w.pid); continue;
    }
    const o = { ev: "s", pid: w.pid, t };
    const tm = times(w.h);
    if (tm) { const dt = Math.max(1, t - w.lastWall) * 10000; o.cpu = round(Math.min(100, Number(tm.cpu - w.lastCpu) / dt / CPUS * 100), 1); w.lastCpu = tm.cpu; w.lastWall = t; }
    const pm = { cb: koffi.sizeof(PMC) }; if (f.GetProcessMemoryInfo(w.h, pm, koffi.sizeof(PMC))) { o.ws = Math.round(Number(pm.WorkingSetSize) / 1048576); o.pm = Math.round(Number(pm.PrivateUsage) / 1048576); }
    const hc = [0]; if (f.GetProcessHandleCount(w.h, hc)) o.hnd = hc[0];
    o.gpu = gpuUse(w.pid); o.vram = gpuMemMB(w.pid);
    let hung = false; const win = wins.get(w.pid);
    if (win) { w.hwnd = win.hwnd; o.title = win.title; try { hung = f.IsHungAppWindow(w.hwnd); } catch {} }
    if (hung) { if (!w.hungSince) w.hungSince = t; w.hungTotal += interval; } else w.hungSince = 0;
    o.hung = hung ? t - w.hungSince + interval : 0;
    o.sc = sysCpu; o.sm = m.dwMemoryLoad; o.ramFree = Math.round(Number(m.ullAvailPhys) / 1048576);
    o.commit = Number(m.ullTotalPageFile) > 0 ? round(100 - Number(m.ullAvailPageFile) * 100 / Number(m.ullTotalPageFile), 1) : -1;
    o.sg = sysGpu; o.sv = sysVram; o.gt = smi.temp; o.gp = smi.power;
    send(o);
  }
}

/* ------------------------------------------------------------------ Windows' event log (what Windows wrote down about a crash) */
f.EvtQuery = EVT.func("void * __stdcall EvtQuery(void *session, const char16_t *path, const char16_t *query, uint32_t flags)");
f.EvtNext = EVT.func("bool __stdcall EvtNext(void *rs, uint32_t n, _Out_ void **events, uint32_t timeout, uint32_t flags, _Out_ uint32_t *returned)");
f.EvtRender = EVT.func("bool __stdcall EvtRender(void *ctx, void *ev, uint32_t flags, uint32_t size, _Out_ uint8_t *buf, _Out_ uint32_t *used, _Out_ uint32_t *props)");
f.EvtOpenPublisherMetadata = EVT.func("void * __stdcall EvtOpenPublisherMetadata(void *session, const char16_t *id, const char16_t *logPath, uint32_t locale, uint32_t flags)");
f.EvtFormatMessage = EVT.func("bool __stdcall EvtFormatMessage(void *pm, void *ev, uint32_t msgId, uint32_t n, void *vals, uint32_t flags, uint32_t size, _Out_ uint8_t *buf, _Out_ uint32_t *used)");
f.EvtClose = EVT.func("bool __stdcall EvtClose(void *h)");
const pubs = new Map();
function evMessage(ev, prov) {
  if (!pubs.has(prov)) { let pm = null; try { pm = f.EvtOpenPublisherMetadata(null, prov, null, 0, 0); } catch {} pubs.set(prov, pm || null); }
  const pm = pubs.get(prov); if (!pm) return "";
  const used = [0], b = Buffer.alloc(16384); if (!f.EvtFormatMessage(pm, ev, 0, 0, null, 1, 8192, b, used)) return "";
  return w16(b, Math.min(used[0], 8192) * 2);
}
const xmlText = (s) => String(s || "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&a[m]p;/g, "&");
const clip = (s, n) => (s.length > n ? s.slice(0, n) + "…" : s);
/** One log, newest first: [{provider, id, level, t, xml-data, message}] */
function evtRead(log, query, max, keep) {
  const out = []; let rs = null;
  try { rs = f.EvtQuery(null, log, query, 1 | 0x200); } catch { return out; }          // EvtQueryChannelPath | EvtQueryReverseDirection
  if (!rs) return out;
  try {
    while (out.length < max) {
      const evs = [null], n = [0]; if (!f.EvtNext(rs, 1, evs, 3000, 0, n) || !n[0]) break;
      const ev = evs[0];
      try {
        const b = Buffer.alloc(65536), used = [0], props = [0]; if (!f.EvtRender(null, ev, 1, b.length, b, used, props)) continue;
        const x = w16(b, used[0]);
        const prov = (/<Provider [^>]*Name=['"]([^'"]*)['"]/.exec(x) || [])[1] || "", id = +((/<EventID[^>]*>(\d+)</.exec(x) || [])[1] || 0), level = +((/<Level>(\d+)</.exec(x) || [])[1] || 4);
        const when = Date.parse((/<TimeCreated SystemTime=['"]([^'"]+)['"]/.exec(x) || [])[1] || "") || 0;
        const ed = (/<(EventData|UserData)>([\s\S]*?)<\/\1>/.exec(x) || [])[2] || "", data = [];
        for (const m of ed.matchAll(/<(\w+)(?: [^>]*)?>([^<]*)<\/\1>/g)) data.push(clip(xmlText(m[2]), 600));
        const r = { provider: prov, id, level, t: when, data, ev };
        if (keep && !keep(r)) continue;
        r.message = clip(evMessage(ev, prov), 2500); delete r.ev; out.push(r);
      } finally { try { f.EvtClose(ev); } catch {} }
    }
  } finally { try { f.EvtClose(rs); } catch {} }
  return out;
}
const isoMs = (ms, end) => new Date(ms).toISOString().replace(/\.\d{3}Z$/, end ? ".999Z" : ".000Z");
const APP_PROVIDERS = ["Application Error", "Application Hang", "Windows Error Reporting", ".NET Runtime", "SideBySide", "Application Popup", "ESENT"];
const SYS_PROVIDERS = ["Display", "nvlddmkm", "amdkmdag", "amdwddmg", "igfx", "Microsoft-Windows-WHEA-Logger", "Microsoft-Windows-Kernel-Power", "Microsoft-Windows-Resource-Exhaustion-Detector", "BugCheck", "Microsoft-Windows-WER-SystemErrorReporting", "volmgr", "disk", "Ntfs", "storahci", "stornvme", "Microsoft-Windows-Kernel-Boot", "Microsoft-Windows-Kernel-General", "EventLog", "Microsoft-Windows-Kernel-Processor-Power", "Microsoft-Windows-DriverFrameworks-UserMode"];
function events(fromMs, toMs) {
  const out = [];
  for (const [log, provs] of [["Application", APP_PROVIDERS], ["System", SYS_PROVIDERS]]) {
    // the query is made only from the fixed names above and two dates: no text from anywhere else
    const q = "*[System[(" + provs.map((p) => "Provider[@Name='" + p + "']").join(" or ") + ") and TimeCreated[@SystemTime>='" + isoMs(fromMs) + "' and @SystemTime<='" + isoMs(toMs, true) + "']]]";
    for (const r of evtRead(log, q, 120)) out.push({ log, provider: r.provider, id: r.id, level: r.level, t: r.t, message: r.message, data: r.data });
  }
  return out;
}

/* ------------------------------------------------------------------ files the game (or Windows) wrote during the session */
const LOG_EXT = new Set([".log", ".txt", ".dmp", ".mdmp", ".hdmp", ".crash", ".rpt", ".wer", ".err", ".out", ".trace", ".xml", ".json", ".ips", ".stacktrace", ".runtimexml", ".runtime-xml"]);
const LOG_WORDS = ["log", "crash", "error", "dump", "report", "trace", "output", "player", "exception", "debug", "stderr", "stdout", "diagnos", "fatal"];
const SKIP_DIRS = ["node_modules", "\\cache", "shadercache", "shader_cache", "pipelinecaches", "\\webcache", "\\gpucache", "code cache", "\\temp\\", "\\assets", "\\content\\paks", "\\movies", "\\__pycache__", "\\.git", "\\workshop", "\\screenshots", "\\replays", "\\savegames", "\\saves"];
function scanDir(dir, depth, c) {
  if (c.found.length >= 400 || now() - c.t0 > 20000 || c.dirs > 60000) return;
  c.dirs++; const low = dir.toLowerCase() + "\\", inToken = !c.needToken || c.tokens.some((t) => low.includes(t));
  let list; try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
  for (const e of list) {
    if (!e.isFile()) continue;
    const ext = path.extname(e.name).toLowerCase(); if (!LOG_EXT.has(ext)) continue;
    const nameLow = e.name.toLowerCase(), dumpy = [".dmp", ".mdmp", ".hdmp", ".wer"].includes(ext);
    if (!inToken && !c.tokens.some((t) => nameLow.includes(t))) continue;
    if (!dumpy && ext !== ".log" && !LOG_WORDS.some((w) => nameLow.includes(w) || low.includes("\\" + w))) continue;
    const full = path.join(dir, e.name); let st; try { st = fs.statSync(full); } catch { continue; }
    if (st.mtimeMs < c.from || st.mtimeMs > c.to || st.size === 0) continue;
    c.found.push({ path: full, size: st.size, mtime: Math.round(st.mtimeMs), kind: dumpy ? (c.kind === "game" ? "game-dump" : "dump") : c.kind === "game" ? "game-log" : "log" });
    if (c.found.length >= 400) return;
  }
  if (depth >= c.maxDepth) return;
  for (const e of list) {
    if (!e.isDirectory() || e.isSymbolicLink()) continue;
    const sub = path.join(dir, e.name), sl = sub.toLowerCase() + "\\"; if (SKIP_DIRS.some((s) => sl.includes(s))) continue;
    scanDir(sub, depth + 1, c);
  }
}
/** roots: [{path, depth, needToken, kind}]  tokens: lower-case words that tie a folder or file to this game */
function scan(roots, tokens, from, to) {
  const c = { found: [], dirs: 0, t0: now(), tokens, from, to };
  for (const r of roots || []) {
    if (!r || !r.path) continue; const p = String(r.path).replace(/%([^%]+)%/g, (m, n) => process.env[n] || m).replace(/\\+$/, ""); if (!fs.existsSync(p)) continue;
    c.maxDepth = r.depth | 0; c.needToken = !!r.needToken; c.kind = String(r.kind || "game"); scanDir(p, 0, c);
  }
  return { files: c.found, dirs: c.dirs, ms: now() - c.t0 };
}
/** Copies the found files into the report's folder. Text files over tailBytes keep their beginning and their end. */
function copyFiles(files, dest, maxBytes, tailBytes) {
  fs.mkdirSync(dest, { recursive: true }); const done = [], used = new Set();
  for (const d of files || []) {
    const src = String(d.path || ""), name = path.basename(src);
    try {
      const st = fs.statSync(src), ext = path.extname(name).toLowerCase(), binary = [".dmp", ".mdmp", ".hdmp"].includes(ext);
      if (binary && st.size > maxBytes) { done.push({ orig: src, name: "", size: st.size, skipped: "too big to copy (" + Math.floor(st.size / 1048576) + " MB): left where it is" }); continue; }
      let target = name, n = 2; while (used.has(target.toLowerCase())) target = path.basename(name, path.extname(name)) + " (" + n++ + ")" + path.extname(name);
      used.add(target.toLowerCase()); const full = path.join(dest, target); let cut = false;
      if (!binary && st.size > tailBytes) {
        cut = true; const head = Math.min(200000, Math.floor(tailBytes / 5)), fd = fs.openSync(src, "r"), a = Buffer.alloc(head), b = Buffer.alloc(tailBytes - head);
        try { const na = fs.readSync(fd, a, 0, head, 0), nb = fs.readSync(fd, b, 0, b.length, st.size - b.length); fs.writeFileSync(full, Buffer.concat([a.subarray(0, na), Buffer.from("\r\n\r\n[... aGoldenDiagnose left out the middle of this file (" + Math.floor((st.size - tailBytes) / 1024) + " KB) ...]\r\n\r\n"), b.subarray(0, nb)])); } finally { fs.closeSync(fd); }
      } else fs.copyFileSync(src, full);
      try { fs.utimesSync(full, st.atime, st.mtime); } catch {}
      done.push({ orig: src, name: target, size: st.size, mtime: Math.round(st.mtimeMs), cut, kind: d.kind || "log" });
    } catch (e) { done.push({ orig: src, name: "", size: 0, skipped: "couldn't be read: " + e.message }); }
  }
  return done;
}
/* crash dumps: what kind of error, and inside which file (the same reading as on Linux) */
const { dump, zipDir } = (() => { try { return require("./linux-helper.js"); } catch { return {}; } })();

/* ------------------------------------------------------------------ the PC */
function drivesList() {          // fixed drives: [{root, free, total, label}]
  const out = [], mask = f.GetLogicalDrives();
  for (let i = 0; i < 26; i++) {
    if (!(mask & (1 << i))) continue; const root = String.fromCharCode(65 + i) + ":\\"; if (f.GetDriveTypeW(root) !== 3) continue;
    const a = [0n], t = [0n], fr = [0n]; if (!f.GetDiskFreeSpaceExW(root, a, t, fr)) continue;
    const lb = Buffer.alloc(522); f.GetVolumeInformationW(root, lb, 261, null, null, null, null, 0);
    out.push({ root, free: Number(a[0]), total: Number(t[0]), label: w16(lb) });
  }
  return out;
}
/* Memory Windows hands back is COPIED into the app's own memory, never looked at in place: Electron doesn't allow
 * outside memory inside its JavaScript (it stops the whole watcher, as 2.7 did on the PC tab and network checks). */
const byteTypes = new Map();
function readBytes(p, n) {
  n = n | 0; if (!p || n <= 0) return Buffer.alloc(0);
  let t = byteTypes.get(n); if (!t) { t = koffi.array("uint8_t", n); if (byteTypes.size < 64) byteTypes.set(n, t); }
  return Buffer.from(koffi.decode(p, t));
}
/* network cards (Windows' own list of adapters): name, description, type, up, speed, address, gateway, name server, bytes */
const SOCKET_ADDRESS = koffi.struct("SOCKET_ADDRESS", { lpSockaddr: "void *", iSockaddrLength: "int32_t" });
const ADDR = koffi.struct("IP_ADAPTER_ADDR", { Length: "uint32_t", Flags: "uint32_t", Next: "void *", Address: SOCKET_ADDRESS });
const ADAPTER = koffi.struct("IP_ADAPTER_ADDRESSES_LH", {
  Length: "uint32_t", IfIndex: "uint32_t", Next: "void *", AdapterName: "void *", FirstUnicastAddress: "void *", FirstAnycastAddress: "void *", FirstMulticastAddress: "void *", FirstDnsServerAddress: "void *",
  DnsSuffix: "void *", Description: "char16_t *", FriendlyName: "char16_t *", PhysicalAddress: koffi.array("uint8_t", 8), PhysicalAddressLength: "uint32_t", Flags: "uint32_t", Mtu: "uint32_t", IfType: "uint32_t", OperStatus: "int32_t",
  Ipv6IfIndex: "uint32_t", ZoneIndices: koffi.array("uint32_t", 16), FirstPrefix: "void *", TransmitLinkSpeed: "uint64_t", ReceiveLinkSpeed: "uint64_t", FirstWinsServerAddress: "void *", FirstGatewayAddress: "void *",
  Ipv4Metric: "uint32_t", Ipv6Metric: "uint32_t", Luid: "uint64_t" });
f.GetAdaptersAddresses = IPH.func("uint32_t __stdcall GetAdaptersAddresses(uint32_t family, uint32_t flags, void *res, _Out_ uint8_t *buf, _Inout_ uint32_t *size)");
const IF_ROW2 = koffi.struct("MIB_IF_ROW2", {
  InterfaceLuid: "uint64_t", InterfaceIndex: "uint32_t", InterfaceGuid: koffi.array("uint8_t", 16), Alias: koffi.array("uint16_t", 257), Description: koffi.array("uint16_t", 257), PhysicalAddressLength: "uint32_t",
  PhysicalAddress: koffi.array("uint8_t", 32), PermanentPhysicalAddress: koffi.array("uint8_t", 32), Mtu: "uint32_t", Type: "uint32_t", TunnelType: "uint32_t", MediaType: "uint32_t", PhysicalMediumType: "uint32_t",
  AccessType: "uint32_t", DirectionType: "uint32_t", Flags: "uint8_t", OperStatus: "uint32_t", AdminStatus: "uint32_t", MediaConnectState: "uint32_t", NetworkGuid: koffi.array("uint8_t", 16), ConnectionType: "uint32_t",
  TransmitLinkSpeed: "uint64_t", ReceiveLinkSpeed: "uint64_t", InOctets: "uint64_t", InUcastPkts: "uint64_t", InNUcastPkts: "uint64_t", InDiscards: "uint64_t", InErrors: "uint64_t", InUnknownProtos: "uint64_t",
  InUcastOctets: "uint64_t", InMulticastOctets: "uint64_t", InBroadcastOctets: "uint64_t", OutOctets: "uint64_t", OutUcastPkts: "uint64_t", OutNUcastPkts: "uint64_t", OutDiscards: "uint64_t", OutErrors: "uint64_t",
  OutUcastOctets: "uint64_t", OutMulticastOctets: "uint64_t", OutBroadcastOctets: "uint64_t", OutQLen: "uint64_t" });
const ROW2_OK = koffi.sizeof(IF_ROW2) === 1352;          // Windows' own size of this record: the byte counts are only read when it matches
f.GetIfEntry2 = IPH.func("uint32_t __stdcall GetIfEntry2(_Inout_ MIB_IF_ROW2 *row)");
function ipv4(sa) { try { if (!sa || !sa.lpSockaddr) return ""; const b = readBytes(sa.lpSockaddr, 8); return b.readUInt16LE(0) === 2 ? b[4] + "." + b[5] + "." + b[6] + "." + b[7] : ""; } catch { return ""; } }
function firstV4(p) { for (let i = 0; p && i < 64; i++) { const a = koffi.decode(p, ADDR), ip = ipv4(a.Address); if (ip && ip !== "0.0.0.0") return ip; p = a.Next; } return ""; }
function adapters() {
  const size = [16 * 1024]; let b = Buffer.alloc(size[0]), r = f.GetAdaptersAddresses(2, 0x0080 | 0x0002 | 0x0004, null, b, size);          // AF_INET, include gateways, skip anycast / multicast
  if (r === 111) { b = Buffer.alloc(size[0]); r = f.GetAdaptersAddresses(2, 0x0086, null, b, size); }
  if (r !== 0) return [];
  const out = []; let a = koffi.decode(b, ADAPTER);
  for (let i = 0; i < 64; i++) {
    if (a.IfType !== 24 && a.IfType !== 131) {          // not the loopback, not a tunnel
      const o = { name: String(a.FriendlyName || ""), desc: String(a.Description || ""), wifi: a.IfType === 71, up: a.OperStatus === 1, mbps: a.OperStatus === 1 && a.ReceiveLinkSpeed > 0 && a.ReceiveLinkSpeed < 1e13 ? Math.round(Number(a.ReceiveLinkSpeed) / 1e6) : 0,
        ip: firstV4(a.FirstUnicastAddress), gateway: firstV4(a.FirstGatewayAddress), dns: firstV4(a.FirstDnsServerAddress), rx: 0, tx: 0 };
      if (ROW2_OK && o.up && o.gateway) { try { const row = { InterfaceLuid: a.Luid }; if (f.GetIfEntry2(row) === 0) { o.rx = Number(row.InOctets); o.tx = Number(row.OutOctets); } } catch {} }
      out.push(o);
    }
    if (!a.Next) break; a = koffi.decode(a.Next, ADAPTER);
  }
  return out;
}
const isVirtual = (d) => /virtual|hyper-v|vmware|bluetooth|loopback|wi-fi direct/i.test(d);

// MSI Afterburner's readings, only with the switch "Use readings from a monitoring tool that is already running" on:
// the block of memory it shares on this PC ("MAHMSharedMemory"), opened read-only.
function mahm() {
  let h = null, p = null;
  try {
    h = f.OpenFileMappingW(4, false, "MAHMSharedMemory"); if (!h) return null;
    p = f.MapViewOfFile(h, 4, 0, 0, 0); if (!p) return null;
    const hd = readBytes(p, 32); if (hd.readUInt32LE(0) !== 0x4d41484d) return null;          // "MAHM"
    const hdr = hd.readUInt32LE(8), n = hd.readUInt32LE(12), size = hd.readUInt32LE(16); if (hdr < 32 || size < 1304 || n === 0 || n > 1024) return null;
    const b = readBytes(p, hdr + n * size), rows = [], txt = (at) => { const e = b.indexOf(0, at); return b.toString("latin1", at, e < 0 || e > at + 260 ? at + 260 : e).trim(); };
    for (let i = 0; i < n; i++) {
      const at = hdr + i * size, name = txt(at), unit = txt(at + 260), v = b.readFloatLE(at + 1300);          // after the five 260-byte texts
      if (!name || !isFinite(v) || Math.abs(v) > 1e30) continue; rows.push({ n: name, u: unit, v: round(v, 2) });
    }
    if (!rows.length) return null;
    // with two graphics cards the tool numbers them GPU1, GPU2…: the main one has the most readings, then the most video memory
    const rx = /^gpu(\d*) /i, count = {}, memu = {}, order = [];
    for (const r of rows) { const m = rx.exec(r.n); if (!m) continue; const g = m[1]; if (!(g in count)) { count[g] = 0; order.push(g); } count[g]++; if (r.n.toLowerCase().endsWith(" memory usage") && r.u.toLowerCase() === "mb") memu[g] = r.v; }
    let main = null; for (const g of order) if (main === null || count[g] > count[main] || (count[g] === count[main] && (memu[g] || 0) > (memu[main] || 0))) main = g;
    const o = {}, all = [];
    for (const r of rows) {
      if (all.length < 300) all.push(r);
      const nm = r.n.toLowerCase(), un = r.u.toLowerCase(), m = rx.exec(r.n); if (m && m[1] !== main) continue;
      const bare = m ? nm.slice(m[0].length) : nm; let key = null;
      if (m && bare === "temperature") key = "gpuTemp"; else if (m && bare === "usage") key = "gpu"; else if (bare === "memory usage" && un === "mb") key = "vramMB";
      else if (bare === "power" && un === "w") key = "gpuPower"; else if (nm === "cpu temperature") key = "cpuTemp"; else if (nm === "cpu usage") key = "cpu";
      if (key && !(key in o)) o[key] = round(r.v, 1);
    }
    return { o, all, gpu: main === null ? "" : "GPU" + main };
  } catch { return null; } finally { try { if (p) f.UnmapViewOfFile(p); } catch {} try { if (h) f.CloseHandle(h); } catch {} }
}
// antivirus engines that run protected (an app can't read their share): the name people know them by
const AV_NAMES = { msmpeng: "Microsoft Defender", nissrv: "Microsoft Defender", mssense: "Microsoft Defender", avp: "Kaspersky", ekrn: "ESET", bdservicehost: "Bitdefender", vsserv: "Bitdefender",
  avastsvc: "Avast", avgsvc: "AVG", mbamservice: "Malwarebytes", ccsvchst: "Norton", nortonsecurity: "Norton", mcshield: "McAfee", sophoshealth: "Sophos", wrsa: "Webroot" };
let st0 = null, pcTick = 0, pcTopAt = 0; const cpuPrev = new Map();
function cpuFromTimes() {          // when Windows' performance counters are broken on this PC: the system's own clock of busy / idle time
  const i = [0n], k = [0n], u = [0n]; if (!f.GetSystemTimes(i, k, u)) return -1;
  const cur = { i: BigInt(i[0]), k: BigInt(k[0]), u: BigInt(u[0]) }, prev = st0; st0 = cur; if (!prev) return -1;
  const tot = Number(cur.k - prev.k + cur.u - prev.u), idle = Number(cur.i - prev.i); return tot > 0 ? round(Math.max(0, Math.min(100, (tot - idle) * 100 / tot)), 1) : -1;
}
function pc(top, mon) {
  const m = mem(); counters.collect();
  let cpu = counters.one("cpu"); cpu = cpu >= 0 ? round(cpu, 1) : -1; const ct = cpuFromTimes(); if (cpu < 0) cpu = ct;
  let gUse = -1, gMem = -1; const busy = watched.size > 0;
  try { if (!busy) { if (pcTick % 4 === 0) gpuRefresh(); if (pcTick % 2 === 0) smiRead(); } pcTick++; if (!busy && pcTick % 4 !== 1) gpuEng = counters.many("eng"); gUse = gpuUse(-1); gMem = gpuMemMB(-1); } catch {}
  const winCpu = cpu, winGUse = gUse, winGMem = gMem;
  if (smi.use >= 0) gUse = Math.round(smi.use); if (smi.mem >= 0) gMem = Math.round(smi.mem);
  let gT = smi.temp, gP = smi.power, cT = -1; const monUsed = []; let monSrc = "", M = null;
  if (mon) { M = mahm(); if (M) { monSrc = "MSI Afterburner";
    if (cpu < 0 && M.o.cpu != null) { cpu = M.o.cpu; monUsed.push("cpu"); } if (gUse < 0 && M.o.gpu != null) { gUse = Math.round(M.o.gpu); monUsed.push("gpu"); }
    if (gMem < 0 && M.o.vramMB != null) { gMem = Math.round(M.o.vramMB); monUsed.push("vramMB"); } if (gT < 0 && M.o.gpuTemp != null) { gT = M.o.gpuTemp; monUsed.push("gpuTemp"); }
    if (gP < 0 && M.o.gpuPower != null) { gP = Math.round(M.o.gpuPower); monUsed.push("gpuPower"); } if (M.o.cpuTemp != null) cT = M.o.cpuTemp; } }
  const drv = "the graphics driver's own tool (nvidia-smi)", src = {};
  if (cpu >= 0) src.cpu = "Windows"; if (gUse >= 0) src.gpu = smi.use >= 0 ? drv : "Windows"; if (gMem >= 0) src.vramMB = smi.mem >= 0 ? drv : "Windows";
  if (gT >= 0) src.gpuTemp = drv; if (gP >= 0) src.gpuPower = drv; for (const k of monUsed) src[k] = monSrc;
  const alt = {}, A = (k, s, v) => { if (!(v >= 0)) return; (alt[k] = alt[k] || []).push({ s, v }); };
  A("cpu", "Windows", winCpu); A("gpu", "Windows", winGUse); A("gpu", drv, smi.use >= 0 ? Math.round(smi.use) : -1); A("vramMB", "Windows", winGMem); A("vramMB", drv, smi.mem >= 0 ? Math.round(smi.mem) : -1);
  A("gpuTemp", drv, smi.temp); A("gpuPower", drv, smi.power); if (M) for (const k of Object.keys(M.o)) A(k, monSrc, M.o[k]);
  const drives = drivesList().map((d) => ({ name: d.root.replace(/\\$/, ""), label: d.label, free: d.free, total: d.total }));
  const nets = [], ads = adapters(); let rx = 0, tx = 0;
  for (const a of ads) { if (isVirtual(a.desc)) continue; if (a.up && a.gateway) { rx += a.rx; tx += a.tx; } nets.push({ name: a.name, desc: a.desc, wifi: a.wifi, up: a.up, mbps: a.mbps, ip: a.ip, gateway: a.gateway }); }
  const r = { t: now(), cpu, cores: CPUS, ramTotal: Number(m.ullTotalPhys), ramFree: Number(m.ullAvailPhys), commitTotal: Number(m.ullTotalPageFile), commitFree: Number(m.ullAvailPageFile),
    gpu: gUse, vramMB: gMem, vramTotalMB: smi.memTotal, gpuFan: smi.fan, gpuName: smi.name, gpuTemp: gT, gpuPower: gP, monSrc, monUsed, src, alt, monAll: M ? M.all : [], monGpu: M ? M.gpu : "", monCpuTemp: cT,
    drives, nets, rx, tx, upMs: Number(f.GetTickCount64()) };
  if (top) {
    const t = now(), dt = pcTopAt > 0 ? (t - pcTopAt) / 1000 : 0, rows = [], alive = new Set(), locked = []; pcTopAt = t;
    const used = (pid, sec) => { let c = 0; if (sec >= 0 && dt > 0 && cpuPrev.has(pid)) c = Math.max(0, round((sec - cpuPrev.get(pid)) / dt / CPUS * 100, 1)); if (sec >= 0) cpuPrev.set(pid, sec); return c; };
    let sys; for (const e of snapshot()) {
      if (e.pid < 4) continue; alive.add(e.pid);
      const h = e.pid === 4 ? null : f.OpenProcess(QUERY_LIMITED, false, e.pid);
      if (isBad(h)) {          // Windows doesn't let an app open it: what it uses is still in Windows' own list
        const name = e.name.replace(/\.exe$/i, ""), av = AV_NAMES[name.toLowerCase()]; if (sys === undefined) sys = allUse(); const u = sys && sys.get(e.pid);
        if (!u) { if (e.pid !== 4) locked.push(name); continue; }
        rows.push({ name: e.pid === 4 ? "Windows itself (System)" : av ? name + " (" + av + ")" : name, pid: e.pid, cpu: used(e.pid, u.sec), mem: u.mem }); continue;
      }
      try {
        const tm = times(h), sec = tm ? Number(tm.cpu) / 1e7 : -1;
        rows.push({ name: e.name.replace(/\.exe$/i, ""), pid: e.pid, cpu: used(e.pid, sec), mem: memOf(h) });
      } finally { f.CloseHandle(h); }
    }
    for (const p of [...cpuPrev.keys()]) if (!alive.has(p)) cpuPrev.delete(p);
    // what still isn't in the rows (Windows' own work between programs, or all protected programs when Windows didn't give
    // its list): its share is the total minus what was read, shown as its own row so the list adds up (5% or more)
    const hidden = dt > 0 && cpu >= 0 ? Math.round(cpu - rows.reduce((a, x) => a + x.cpu, 0)) : 0;
    const av = locked.map((n) => AV_NAMES[n.toLowerCase()]).find(Boolean);
    const extra = hidden >= 5 ? [{ name: av ? "Windows itself and " + av + " (protected)" : "Windows itself and protected programs", pid: 0, cpu: hidden, mem: 0, hidden: true }] : [];
    r.topCpu = byName(rows.concat(extra), "cpu"); r.topMem = byName(rows, "mem"); r.procs = rows.length;
  }
  return r;
}
/* temperatures Windows gives without a driver: each drive's own sensor, and the motherboard's ACPI thermal zones */
function storageQuery(h, prop) { const q = Buffer.alloc(12); q.writeInt32LE(prop, 0); const o = Buffer.alloc(4096), n = [0]; return f.DeviceIoControl(h, 0x2d1400, q, 12, o, o.length, n, null) && n[0] >= 8 ? o : null; }
const asciiAt = (b, off) => { if (off <= 0 || off >= b.length) return ""; const e = b.indexOf(0, off); return b.toString("ascii", off, e < 0 ? b.length : e).trim(); };
function temps() {
  const letters = new Map();
  for (const d of drivesList()) {
    const h = f.CreateFileW("\\\\.\\" + d.root.replace(/\\$/, ""), 0, 3, null, 3, 0, null); if (isBad(h)) continue;
    try { const o = Buffer.alloc(12), n = [0]; if (f.DeviceIoControl(h, 0x2d1080, null, 0, o, 12, n, null) && n[0] >= 8) { const num = o.readInt32LE(4), l = letters.get(num); letters.set(num, (l ? l + " " : "") + d.root.replace(/\\$/, "")); } } finally { f.CloseHandle(h); }
  }
  const drives = [];
  for (let i = 0; i < 16; i++) {
    const h = f.CreateFileW("\\\\.\\PhysicalDrive" + i, 0, 3, null, 3, 0, null); if (isBad(h)) continue;
    try {
      const dd = storageQuery(h, 0), model = dd ? (asciiAt(dd, dd.readInt32LE(12)) + " " + asciiAt(dd, dd.readInt32LE(16))).trim() : "";          // the product name (never the serial number)
      const t = storageQuery(h, 52); if (!t || t.readUInt16LE(12) < 1) continue;
      const crit = t.readInt16LE(8), warn = t.readInt16LE(10), c = t.readInt16LE(26); if (c <= 0 || c > 120) continue;
      drives.push({ n: "PhysicalDrive" + i, model, c, warn: warn > 0 && warn < 150 ? warn : 0, crit: crit > 0 && crit < 150 ? crit : 0, letters: letters.get(i) || "" });
    } catch {} finally { f.CloseHandle(h); }
  }
  counters.collect(); const acpi = counters.many("tz").filter((x) => x.v > 200 && x.v < 400).map((x) => ({ name: x.name, c: round(x.v - 273.15, 1) }));
  return { ok: true, drives, acpi };
}
function sysinfo() {
  const m = mem(), gpus = [], CLS = "SYSTEM\\CurrentControlSet\\Control\\Class\\{4d36e968-e325-11ce-bfc1-08002be10318}";
  for (const sub of regSubkeys(HKLM, CLS)) {
    if (sub.length !== 4) continue; const k = regOpen(HKLM, CLS + "\\" + sub); if (!k) continue;
    try {
      const desc = regValue(k, "DriverDesc"); if (!desc) continue; const q = regValue(k, "HardwareInformation.qwMemorySize");
      const vram = typeof q === "number" ? Math.round(q / 1048576) : Buffer.isBuffer(q) && q.length >= 8 ? Math.round(Number(q.readBigUInt64LE(0)) / 1048576) : 0;
      gpus.push({ name: desc, driver: regValue(k, "DriverVersion") || "", driverDate: regValue(k, "DriverDate") || "", vramMB: vram, provider: regValue(k, "ProviderName") || "" });
    } finally { f.RegCloseKey(k); }
  }
  const disks = drivesList().map((d) => ({ name: d.root, freeGB: round(d.free / 1073741824, 1), totalGB: round(d.total / 1073741824, 1) }));
  const CV = "SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion", build = parseInt(regGet(HKLM, CV, "CurrentBuild") || "0", 10) || 0;
  let product = regGet(HKLM, CV, "ProductName") || "Windows"; if (build >= 22000) product = product.replace("Windows 10", "Windows 11");
  return { cpu: String(regGet(HKLM, "HARDWARE\\DESCRIPTION\\System\\CentralProcessor\\0", "ProcessorNameString") || "").trim(), threads: CPUS,
    ramMB: Math.round(Number(m.ullTotalPhys) / 1048576), commitLimitMB: Math.round(Number(m.ullTotalPageFile) / 1048576), pagefileMB: Math.round((Number(m.ullTotalPageFile) - Number(m.ullTotalPhys)) / 1048576),
    os: product, osVersion: regGet(HKLM, CV, "DisplayVersion") || "", osBuild: build + "." + (regGet(HKLM, CV, "UBR") ?? ""),
    gpus, disks, screen: f.GetSystemMetrics(0) + " x " + f.GetSystemMetrics(1), uptimeMin: Math.round(Number(f.GetTickCount64()) / 60000),
    board: regGet(HKLM, "HARDWARE\\DESCRIPTION\\System\\BIOS", "BaseBoardProduct") || "", bios: regGet(HKLM, "HARDWARE\\DESCRIPTION\\System\\BIOS", "BIOSVersion") || "" };
}
function modules(pid) {          // the DLLs loaded in the game (overlays and mods show up here); Windows refuses for protected games
  const h = f.OpenProcess(QUERY_INFO | VM_READ, false, pid); if (isBad(h)) return { ok: false, error: "Windows doesn't allow looking inside this game (it is protected)." };
  try {
    const b = Buffer.alloc(2048 * 8), need = [0]; if (!f.EnumProcessModulesEx(h, b, b.length, need, 3)) return { ok: false, error: "the list couldn't be read" };
    const list = [], n = Math.min(2048, need[0] / 8);
    for (let i = 0; i < n; i++) { const nb = Buffer.alloc(1200), len = f.GetModuleFileNameExW(h, b.readBigUInt64LE(i * 8), nb, 600); if (len > 0) list.push(w16(nb, len * 2)); }
    return { ok: true, list };
  } finally { f.CloseHandle(h); }
}
function verStrings(file) {          // the file's own details (Properties → Details)
  const size = f.GetFileVersionInfoSizeW(file, null); if (!size) return null;
  const b = Buffer.alloc(size); if (!f.GetFileVersionInfoW(file, 0, size, b)) return null;
  const p = [null], len = [0]; let lang = "040904b0";
  if (f.VerQueryValueW(b, "\\VarFileInfo\\Translation", p, len) && len[0] >= 4) { const t = readBytes(p[0], 4); lang = t.readUInt16LE(0).toString(16).padStart(4, "0") + t.readUInt16LE(2).toString(16).padStart(4, "0"); }
  const get = (k) => { const q = [null], l = [0]; if (!f.VerQueryValueW(b, "\\StringFileInfo\\" + lang + "\\" + k, q, l) || !l[0]) return ""; return w16(readBytes(q[0], l[0] * 2)).trim(); };
  return { product: get("ProductName"), company: get("CompanyName"), description: get("FileDescription"), version: get("ProductVersion") || get("FileVersion"), fileVersion: get("FileVersion") };
}
/* One program of the "Using the processor most" / "Using the most memory" lists: its file's details, and how many copies run. */
/* A program's own memory, as the Task Manager counts it (Windows 10 22H2 and 11): what copies share isn't counted for each
   of them again, so the copies of one program can be added up. Older Windows: all of it, as before. */
function memOf(h) {
  const p = { cb: koffi.sizeof(PMC2) }; if (f.MemInfo2(h, p, p.cb)) return Number(p.PrivateWorkingSetSize);
  const pm = { cb: koffi.sizeof(PMC) }; return f.GetProcessMemoryInfo(h, pm, pm.cb) ? Number(pm.WorkingSetSize) : 0;
}
/* What each program uses, from the list Windows keeps of all of them (the Task Manager's own source): also those an app may
   not open, like the antivirus. pid -> { mem, sec }; null when Windows doesn't answer. */
f.NtQuerySystemInformation = NT.func("int32_t __stdcall NtQuerySystemInformation(int32_t what, _Out_ uint8_t *out, uint32_t size, _Out_ uint32_t *need)");
let sysBuf = null;
function allUse() {
  try {
    for (let i = 0; i < 4; i++) {
      if (!sysBuf) sysBuf = Buffer.alloc(1 << 20); const need = [0], st = f.NtQuerySystemInformation(5, sysBuf, sysBuf.length, need);
      if (st === -1073741820) { sysBuf = Buffer.alloc(Math.min(1 << 26, Math.max(need[0], sysBuf.length) + (1 << 18))); continue; }          // too small: the list grew
      if (st !== 0) return null;
      const m = new Map(); for (let at = 0; at + 88 <= sysBuf.length;) {
        const next = sysBuf.readUInt32LE(at); m.set(Number(sysBuf.readBigUInt64LE(at + 80)), { mem: Number(sysBuf.readBigInt64LE(at + 8)), sec: Number(sysBuf.readBigInt64LE(at + 40) + sysBuf.readBigInt64LE(at + 48)) / 1e7 });
        if (!next) break; at += next;
      }
      return m;
    }
  } catch { } return null;
}
/* One line per program: its copies added up (n), with the copy that uses the most as the one to look at */
function byName(rows, key) {
  const m = new Map(); for (const x of rows) { const k = x.name.toLowerCase(), g = m.get(k); if (!g) m.set(k, Object.assign({ n: 1, top: x[key] }, x)); else { g.n++; g.cpu = round(g.cpu + x.cpu, 1); g.mem += x.mem; if (x[key] > g.top) { g.top = x[key]; g.pid = x.pid; } } }
  return [...m.values()].sort((a, b) => b[key] - a[key]).slice(0, 6).map(({ top, ...x }) => x);
}
function progOf(pid, name) {
  const want = name.toLowerCase(), base = (n) => String(n).replace(/\.exe$/i, "").toLowerCase(), same = snapshot().filter((e) => e.pid > 4 && base(e.name) === want);
  const it = same.find((e) => e.pid === pid) || same[0], file = it ? pathOf(it.pid) : ""; if (!file) return { ok: false, error: "it closed, or Windows protects it" };
  let mem = 0; for (const e of same) { const h = f.OpenProcess(QUERY_LIMITED, false, e.pid); if (isBad(h)) continue; try { mem += memOf(h); } finally { f.CloseHandle(h); } }
  return Object.assign({}, verinfo(file), { ok: true, path: file, count: same.length, mem });
}
function verinfo(file) {
  try { const st = fs.statSync(file), v = verStrings(file) || { product: "", company: "", description: "", version: "", fileVersion: "" };
    return Object.assign({ ok: true }, v, { sizeMB: round(st.size / 1048576, 1), modified: Math.round(st.mtimeMs) }); } catch (e) { return { ok: false, error: e.message }; }
}

/* ------------------------------------------------------------------ is the internet there? */
f.IcmpCreateFile = IPH.func("void * __stdcall IcmpCreateFile()");
f.IcmpCloseHandle = IPH.func("bool __stdcall IcmpCloseHandle(void *h)");
f.IcmpSendEcho = IPH.func("uint32_t __stdcall IcmpSendEcho(void *h, uint32_t dest, uint8_t *data, uint16_t size, void *opts, _Out_ uint8_t *reply, uint32_t replySize, uint32_t timeout)");
function pingMs(host, timeout) {
  return new Promise((res) => {
    dns.lookup(host, { family: 4 }, (e, ip) => {
      if (e || !ip) return res(-1);
      const p = ip.split(".").map(Number), dest = ((p[3] << 24) | (p[2] << 16) | (p[1] << 8) | p[0]) >>> 0, data = Buffer.from("aGoldenDiagnose"), reply = Buffer.alloc(28 + data.length + 8 + 64);
      let h = null; try { h = f.IcmpCreateFile(); } catch { return res(-1); }
      f.IcmpSendEcho.async(h, dest, data, data.length, null, reply, reply.length, timeout, (err, n) => {
        try { f.IcmpCloseHandle(h); } catch {}
        if (err || !n) return res(-1); const status = reply.readUInt32LE(4), rtt = reply.readUInt32LE(8); res(status === 0 ? Math.max(1, rtt) : -1);
      });
    });
  });
}
function dnsMs(server, name, timeout) {          // asked directly with a small question, so Windows' memory of names doesn't hide a name server that stopped
  return new Promise((res) => {
    const parts = []; for (const p of name.split(".")) parts.push(Buffer.from([p.length]), Buffer.from(p, "ascii"));
    const q = Buffer.concat([Buffer.from([0x5a, 0x7e, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0]), ...parts, Buffer.from([0, 0, 1, 0, 1])]), s = dgram.createSocket("udp4"), t0 = now();
    let done = false; const end = (v) => { if (done) return; done = true; clearTimeout(t); try { s.close(); } catch {} res(v); }, t = setTimeout(() => end(-1), timeout);
    s.on("error", () => end(-1)); s.on("message", (a) => end(a.length >= 12 && a[0] === 0x5a && a[1] === 0x7e ? Math.max(1, now() - t0) : -1));
    try { s.send(q, 53, server, (e) => { if (e) end(-1); }); } catch { end(-1); }
  });
}
async function netCheck(hosts, name) {
  const up = adapters().find((a) => a.up && a.gateway);
  const gw = up ? up.gateway : "", d = up ? up.dns : "";
  const [gwMs, dMs, ...ps] = await Promise.all([gw ? pingMs(gw, 1000) : -1, d ? dnsMs(d, name || "example.com", 1800) : -1, ...hosts.map((h) => pingMs(h, 1500))]);
  return { t: now(), link: !!up, adapter: up ? up.name : "", wifi: up ? up.wifi : false, mbps: up ? up.mbps : 0, gateway: gw, gatewayMs: gwMs, dns: d, dnsMs: dMs, pings: hosts.map((h, i) => ({ host: h, ms: ps[i] })) };
}

/* ------------------------------------------------------------------ Check my PC, the network card page and what games need
 * What Windows keeps in its management data (WMI) is read by one Windows PowerShell, started by the app only when you
 * open those pages or press Check my PC (no administrator rights); the registry, files and event log are read here. */
const PSEXE = path.join(SYS32, "WindowsPowerShell", "v1.0", "powershell.exe");
function psJson(script, timeout) {
  return new Promise((res) => {
    try {
      const p = execFile(PSEXE, ["-NoProfile", "-NonInteractive", "-Command", "$s = [Console]::In.ReadToEnd(); & ([scriptblock]::Create($s))"], { windowsHide: true, timeout: timeout || 60000, maxBuffer: 8 << 20, encoding: "utf8" }, (e, out) => {
        const t = String(out || ""), i = t.indexOf("{"); try { res(i >= 0 ? JSON.parse(t.slice(i)) : null); } catch { res(null); }
      });
      p.stdin.end("$ProgressPreference='SilentlyContinue';$ErrorActionPreference='SilentlyContinue';[Console]::OutputEncoding=New-Object System.Text.UTF8Encoding $false;" + script);
    } catch { res(null); }
  });
}
/* who signed a program, and whether the file is still the one they signed (Windows checks it, on this PC only): ok, changed
 * (altered after it was signed), none (no signature) or bad (signed, but Windows doesn't trust it); "" = couldn't be read */
async function signedBy(file) {
  if (!path.isAbsolute(file) || !fs.existsSync(file)) return { ok: false, error: "not found" };
  const r = await psJson("$s = Get-AuthenticodeSignature -LiteralPath '" + file.replace(/['\u2018-\u201b]/g, "$&$&") + "'; @{ st = [string]$s.Status; who = $(if ($s.SignerCertificate) { $s.SignerCertificate.GetNameInfo('SimpleName', $false) } else { '' }) } | ConvertTo-Json -Compress", 15000);
  if (!r || !r.st) return { ok: false, error: "couldn't be read" };
  return { ok: true, state: r.st === "Valid" ? "ok" : r.st === "HashMismatch" ? "changed" : r.st === "NotSigned" ? "none" : r.st === "UnknownError" && !r.who ? "" : "bad", who: String(r.who || "").slice(0, 120) };
}
const HEALTH_PS = `$o = @{}
$m=@{0='Unspecified';3='HDD';4='SSD';5='SCM'}; $b=@{0='Unknown';1='SCSI';2='ATAPI';3='ATA';4='1394';5='SSA';6='Fibre Channel';7='USB';8='RAID';9='iSCSI';10='SAS';11='SATA';12='SD';13='MMC';17='NVMe'}; $h=@{0='Healthy';1='Warning';2='Unhealthy';5='Unknown'}
$st=@{0='Unknown';1='Other';2='OK';3='Degraded';4='Stressed';5='Predictive Failure';6='Error';7='Non-Recoverable Error';8='Starting';9='Stopping';10='Stopped';11='In Service';12='No Contact';13='Lost Communication'}
$o.disks = @(Get-CimInstance -Namespace root\\Microsoft\\Windows\\Storage -ClassName MSFT_PhysicalDisk | ForEach-Object { @{ name=$_.FriendlyName; media=$m[[int]$_.MediaType]; bus=$b[[int]$_.BusType]; health=$h[[int]$_.HealthStatus]; status=(@($_.OperationalStatus | ForEach-Object { $st[[int]$_] }) -join ','); size=[double]$_.Size } })
$o.ram = @(Get-CimInstance Win32_PhysicalMemory | ForEach-Object { @{ size=[double]$_.Capacity; speed=$_.Speed; running=$_.ConfiguredClockSpeed; maker=$_.Manufacturer; part=("" + $_.PartNumber).Trim(); slot=$_.DeviceLocator } })
$last = Get-CimInstance Win32_QuickFixEngineering | Where-Object { $_.InstalledOn } | Sort-Object InstalledOn -Descending | Select-Object -First 1
if ($last) { $o.lastUpdate = $last.InstalledOn.ToString('yyyy-MM-dd') }
$o.startup = @(Get-CimInstance Win32_StartupCommand | ForEach-Object { $_.Name })
$mp = Get-CimInstance -Namespace root\\Microsoft\\Windows\\Defender -ClassName MSFT_MpComputerStatus; if ($mp) { $o.defender = @{ realtime=$mp.RealTimeProtectionEnabled; enabled=$mp.AntivirusEnabled; age=$mp.AntivirusSignatureAge } }
$pf = Get-CimInstance Win32_PageFileUsage | Select-Object -First 1; if ($pf) { $o.pagefile = @{ size=$pf.AllocatedBaseSize; peak=$pf.PeakUsage } }
$c = Get-CimInstance Win32_Processor | Select-Object -First 1; if ($c) { $o.cpu = @{ name=("" + $c.Name).Trim(); cores=$c.NumberOfCores; threads=$c.NumberOfLogicalProcessors } }
$bb = Get-CimInstance Win32_BaseBoard | Select-Object -First 1; $bi = Get-CimInstance Win32_BIOS | Select-Object -First 1
$o.board = @{ maker=$bb.Manufacturer; model=$bb.Product; bios=$bi.SMBIOSBIOSVersion; biosDate=$(if ($bi.ReleaseDate) { $bi.ReleaseDate.ToString('yyyy-MM-dd') } else { '' }) }
$os = Get-CimInstance Win32_OperatingSystem; if ($os) { $o.os = @{ name=$os.Caption; build=$os.BuildNumber; boot=$os.LastBootUpTime.ToString('o') } }
$o | ConvertTo-Json -Depth 5 -Compress`;
function power(o) {
  const g = [null]; if (f.PowerGetActiveScheme(null, g) !== 0 || !g[0]) return;
  try {
    const b = readBytes(g[0], 16), hex = (x, a, n) => x.subarray(a, a + n).toString("hex");
    o.powerGuid = [b.readUInt32LE(0).toString(16).padStart(8, "0"), b.readUInt16LE(4).toString(16).padStart(4, "0"), b.readUInt16LE(6).toString(16).padStart(4, "0"), hex(b, 8, 2), hex(b, 10, 6)].join("-");
    const nb = Buffer.alloc(1024), size = [1024]; if (f.PowerReadFriendlyName(null, g[0], null, null, nb, size) === 0) o.power = w16(nb, size[0]);
  } finally { f.LocalFree(g[0]); }
}
async function health() {
  const o = (await psJson(HEALTH_PS, 60000)) || {};
  const r1 = regOpen(HKLM, "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update\\RebootRequired"), r2 = regOpen(HKLM, "SOFTWARE\\Microsoft\\Windows\\Component Based Servicing\\RebootPending");
  o.reboot = !!(r1 || r2); if (r1) f.RegCloseKey(r1); if (r2) f.RegCloseKey(r2);
  try { const dir = path.join(SYS, "Minidump"); o.minidumps = fs.readdirSync(dir).filter((n) => /\.dmp$/i.test(n)).map((n) => fs.statSync(path.join(dir, n)).mtime).sort((a, b) => b - a).slice(0, 10).map(stamp); } catch {}
  try { power(o); } catch {}
  return o;
}
const stamp = (d) => { const p = (n) => String(n).padStart(2, "0"); return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes()); };

/* Fixes you can undo (only these, only in your own part of the registry, HKCU): see the list in the app (Fixes you can undo).
 * mode get: how it is now; on: change it and answer what was there before; undo: put back what was there before.
 * A game's line can hold several of these: turning one on or undoing it changes only its own word or setting. */
function regFix(fix, exe, mode, prevExists, prevValue) {
  const LAYERS = "Software\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Layers", GPUPREF = "Software\\Microsoft\\DirectX\\UserGpuPreferences", GAMEBAR = "Software\\Microsoft\\GameBar";
  const T = { fso: ["layer", LAYERS, "DISABLEDXMAXIMIZEDWINDOWEDMODE"], admin: ["layer", LAYERS, "RUNASADMIN"], dpi: ["layer", LAYERS, "HIGHDPIAWARE"], win8: ["layer", LAYERS, "WIN8RTM"], win7: ["layer", LAYERS, "WIN7RTM"],
    gpu: ["kv", GPUPREF, "GpuPreference=2"], autohdr: ["kv", GPUPREF, "AutoHDREnable=0"], winopt: ["kv", GPUPREF, "SwapEffectUpgradeEnable=0"], vrr: ["kv", GPUPREF, "VRROptimizeEnable=0", "DirectXUserGlobalSettings"],
    dvr: ["dword", "System\\GameConfigStore", "", "GameDVR_Enabled"], gamebar: ["dword", "Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR", "", "AppCaptureEnabled"], xboxbtn: ["dword", GAMEBAR, "", "UseNexusForGameBarEnabled"], gamemode: ["dword", GAMEBAR, "", "AutoGameModeEnabled"] }[fix];
  if (!T) return { ok: false, error: "unknown fix" };
  const [kind, key, token, fixedName] = T, perGame = !fixedName, name = fixedName || exe;
  if (perGame && (!exe || !/\.exe$/i.test(exe) || (mode !== "undo" && !fs.existsSync(exe)))) return { ok: false, error: "The game's program isn't there any more." };
  const kvKey = kind === "kv" ? token.slice(0, token.indexOf("=")) : "", kvWant = kind === "kv" ? token.slice(token.indexOf("=") + 1) : "";
  const kvOf = (t) => { const m = new RegExp("(?:^|;)\\s*" + kvKey + "\\s*=\\s*(\\d+)", "i").exec(t || ""); return m ? m[1] : ""; };
  const kvCut = (t) => String(t || "").replace(new RegExp("(^|;)\\s*" + kvKey + "\\s*=\\s*\\d+\\s*;?", "i"), "$1").trim();
  const hasWord = (t) => new RegExp("(^|\\s)" + token + "(\\s|$)", "i").test(t || "");
  const cutWord = (t) => String(t || "").replace(new RegExp("(^|\\s)" + token + "(?=\\s|$)", "i"), "$1").replace(/\s+/g, " ").trim();
  const o = [0], disp = [0]; if (f.RegCreateKeyExW(HKCU, key, 0, null, 0, KEY_READ | KEY_WRITE, null, o, disp) !== 0) return { ok: false, error: "Windows refused to open that setting." };
  const k = o[0];
  try {
    const cur = regValue(k, name), curS = cur == null ? "" : String(cur);
    const isOn = () => { const v = regValue(k, name), t = v == null ? "" : String(v); return kind === "layer" ? hasWord(t) : kind === "kv" ? kvOf(t) === kvWant : v != null && Number(v) === 0; };
    const setS = (s) => { const b = sz(s); return f.RegSetValueExW(k, name, 0, 1, b, b.length) === 0; }, setD = (n) => f.RegSetValueExW(k, name, 0, 4, dword(n), 4) === 0, del = () => f.RegDeleteValueW(k, name);
    if (mode === "get") return { ok: true, on: isOn(), exists: cur != null, value: curS };
    if (mode === "on") {
      if (isOn()) return { ok: true, on: true, same: true };
      if (kind === "layer") { let t = curS.trim(); if (!t) t = "~"; else if (!t.startsWith("~")) t = "~ " + t; setS(t + " " + token); }
      else if (kind === "kv") setS(token + ";" + kvCut(curS)); else setD(0);
      return { ok: true, on: isOn(), prevExists: cur != null, prevValue: curS };
    }
    if (mode === "undo") {
      if (kind === "layer") { if (hasWord(prevValue)) return { ok: true, on: isOn() }; const t = cutWord(curS); if (!t || t === "~") { if (cur != null) del(); } else setS(t); }
      else if (kind === "kv") { const was = kvOf(prevValue); let t = kvCut(curS); if (was) t = kvKey + "=" + was + ";" + t; if (!t) { if (cur != null) del(); } else setS(t); }
      else { const n = parseInt(prevValue, 10); if (prevExists !== "1" || !isFinite(n)) { if (cur != null) del(); } else setD(n); }
      return { ok: true, on: isOn() };
    }
  } catch (e) { return { ok: false, error: e.message }; } finally { f.RegCloseKey(k); }
  return { ok: false, error: "unknown mode" };
}
async function gameCheck() {
  const o = {};
  for (const [a, k] of [["x64", "SOFTWARE\\Microsoft\\VisualStudio\\14.0\\VC\\Runtimes\\x64"], ["x86", "SOFTWARE\\WOW6432Node\\Microsoft\\VisualStudio\\14.0\\VC\\Runtimes\\x86"]]) {
    const inst = regGet(HKLM, k, "Installed"), ver = regGet(HKLM, k, "Version"); o["vc_" + a] = inst === 1 ? String(ver || "installed").replace(/^v/, "") : "";
  }
  o.dx9 = fs.existsSync(path.join(SYS, "SysWOW64", "d3dx9_43.dll")) || fs.existsSync(path.join(SYS32, "d3dx9_43.dll"));
  const gd = "SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers";
  o.tdrDelay = regGet(HKLM, gd, "TdrDelay"); o.tdrLevel = regGet(HKLM, gd, "TdrLevel"); o.hags = regGet(HKLM, gd, "HwSchMode");
  o.hvci = regGet(HKLM, "SYSTEM\\CurrentControlSet\\Control\\DeviceGuard\\Scenarios\\HypervisorEnforcedCodeIntegrity", "Enabled");
  o.gameMode = regGet(HKCU, "Software\\Microsoft\\GameBar", "AutoGameModeEnabled"); o.bgRecord = regGet(HKCU, "Software\\Microsoft\\Windows\\CurrentVersion\\GameDVR", "HistoricalCaptureEnabled");
  const bsods = [];
  try {
    const dir = path.join(SYS, "Minidump"), list = fs.readdirSync(dir).filter((n) => /\.dmp$/i.test(n)).map((n) => ({ n, t: fs.statSync(path.join(dir, n)).mtime })).sort((a, b) => b.t - a.t).slice(0, 10);
    for (const x of list) {
      const one = { when: stamp(x.t) };
      try { const fd = fs.openSync(path.join(dir, x.n), "r"), b = Buffer.alloc(0x80); fs.readSync(fd, b, 0, b.length, 0); fs.closeSync(fd);
        const sig = b.readUInt32LE(0), valid = b.readUInt32LE(4);
        if (sig === 0x45474150 && valid === 0x34365544) { one.code = b.readUInt32LE(0x38); one.params = [0, 1, 2, 3].map((i) => "0x" + b.readBigUInt64LE(0x40 + i * 8).toString(16).toUpperCase()); }
        else if (sig === 0x45474150 && valid === 0x504d5544) one.code = b.readUInt32LE(0x20);
      } catch (e) { if (e && (e.code === "EPERM" || e.code === "EACCES")) one.locked = true; }
      bsods.push(one);
    }
  } catch {}
  o.bsodDumps = bsods;
  const since = Date.now() - 60 * 86400000, progs = [];
  for (const root of [HKLM, HKCU]) for (const p of ["SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall", "SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall"]) {
    for (const sub of regSubkeys(root, p)) {
      const k = regOpen(root, p + "\\" + sub); if (!k) continue;
      try { const name = String(regValue(k, "DisplayName") || ""), d = String(regValue(k, "InstallDate") || ""); if (!name || regValue(k, "SystemComponent") === 1) continue;
        const m = /^(\d{4})(\d{2})(\d{2})$/.exec(d); if (!m) continue; const when = new Date(+m[1], +m[2] - 1, +m[3]); if (when.getTime() < since) continue;
        progs.push({ name, version: String(regValue(k, "DisplayVersion") || ""), date: m[1] + "-" + m[2] + "-" + m[3] }); } finally { f.RegCloseKey(k); }
    }
  }
  o.installed = progs;
  const hf = await psJson("$o = @{ updates = @(Get-CimInstance Win32_QuickFixEngineering | Where-Object { $_.InstalledOn -and $_.InstalledOn -ge (Get-Date).AddDays(-60) } | ForEach-Object { @{ id=$_.HotFixID; date=$_.InstalledOn.ToString('yyyy-MM-dd') } }) }\n$o | ConvertTo-Json -Depth 4 -Compress", 30000);
  o.updates = (hf && hf.updates) || [];
  return o;
}
// the network card in use, its power-saving settings, and what the System log says about it
const NETPROV = /e1[a-z]*express|e2f|e1i|rt6[0-9]+|rtl|realtek|intel|netwtw|netwlv|ndis|tcpip|dhcp|wlan|mlx|aqnic|aqtion|marvell|b57|killer|netadapter|netvsc|bcm|broadcom|qcwlan|athw|mrvl/i;
const NETIDS = [27, 32, 4202, 10400, 10317], NETDOWN = /disconnect|link (is )?down/i, NETMSG = /network link|link (is )?(down|disconnected)|disconnected from the network|has begun resetting/i;
function sysEvents(fromMs, toMs, max, anyId) {
  const ids = anyId ? "" : "(" + [27, 32, 10400, 10317, 4202, 7021].map((i) => "EventID=" + i).join(" or ") + ") and ";
  const q = "*[System[" + ids + "TimeCreated[@SystemTime>='" + isoMs(fromMs) + "' and @SystemTime<='" + isoMs(toMs, true) + "']]]";
  return evtRead("System", q, max, anyId ? null : (r) => NETPROV.test(r.provider))
    .map((r) => ({ t: r.t, p: r.provider, id: r.id, m: clip(String(r.message || "").replace(/\s+/g, " "), 1200) }))
    .filter((r) => NETPROV.test(r.p) || (anyId && (NETIDS.includes(r.id) || NETMSG.test(r.m))));
}
const NETDIAG_PS = `$o = @{}
$a = @(Get-NetAdapter -Physical | Sort-Object @{e={$_.Status -ne 'Up'}}, @{e={-[double]$_.Speed}}) | Select-Object -First 1
if ($a) {
  $o.adapter = @{ name=$a.Name; desc=$a.InterfaceDescription; speed=$a.LinkSpeed; driver=$a.DriverVersionString; date=("" + $a.DriverDate); provider=$a.DriverProvider; wifi=($a.NdisPhysicalMedium -eq 9 -or $a.InterfaceDescription -match 'Wi-?Fi|Wireless|802\\.11') }
  $o.settings = @(Get-NetAdapterAdvancedProperty -Name $a.Name | Where-Object { $_.RegistryKeyword -match 'EEE|Green|PowerSav|SavePower|PowerDown|SelectiveSuspend|ULP|GigaLite|AutoDisableGigabit|SpeedDuplex|FlowControl|Roam|WakeOn|InterruptModeration' -or $_.DisplayName -match 'Energy|EEE|Green|Power Sav|Saving|Idle|Gigabit Lite|Speed|Duplex|Flow Control|Roaming|Wake on|Interrupt Moderation|Selective Suspend' } | ForEach-Object { @{ n=$_.DisplayName; v=$_.DisplayValue; k=$_.RegistryKeyword; rv=("" + @($_.RegistryValue)[0]); vals=@($_.ValidDisplayValues); rvals=@($_.ValidRegistryValues) } })
  $pm = Get-NetAdapterPowerManagement -Name $a.Name; if ($pm) { $o.allowOff = "" + $pm.AllowComputerToTurnOffDevice }
}
$o | ConvertTo-Json -Depth 5 -Compress`;
async function netDiag(fromMs, toMs) {
  const o = (await psJson(NETDIAG_PS, 30000)) || {};
  o.events = sysEvents(fromMs, toMs, 400, true).slice(0, 25);
  const wk = sysEvents(now() - 7 * 86400000, now(), 500, false);
  o.week = { down: wk.filter((e) => [27, 32, 4202].includes(e.id) || NETDOWN.test(e.m)).length, resets: wk.filter((e) => [10400, 10317].includes(e.id) || /resetting/i.test(e.m)).length, all: wk.length };
  return o;
}

/* ------------------------------------------------------------------ Windows' own tools, crash dumps per game, keep alive */
// The PC tab's "Open ..." buttons: Windows' own tools, by a fixed name (nothing else can be opened through this)
const TOOLS = { devmgmt: ["devmgmt.msc", ""], taskmgr: ["taskmgr.exe", "/0 /startup"], taskmgrnow: ["taskmgr.exe", ""], sysadv: ["SystemPropertiesAdvanced.exe", ""], diskclean: ["cleanmgr.exe", ""], netconn: ["ncpa.cpl", ""],
  eventvwr: ["eventvwr.msc", ""], reliability: ["perfmon.exe", "/rel"], resmon: ["resmon.exe", ""], diskmgmt: ["diskmgmt.msc", ""], mdsched: ["MdSched.exe", ""] };
function openTool(key) {
  const t = TOOLS[key]; if (!t) return { ok: false, error: "unknown tool" };
  try { const r = koffi.address(f.ShellExecuteW(null, "open", path.join(SYS32, t[0]), t[1] || null, SYS32, 1)); return r > 32n ? { ok: true } : { ok: false, error: "Windows couldn't open it (" + r + ")" }; } catch (e) { return { ok: false, error: e.message }; }
}
// Windows can save a small crash dump whenever a given program crashes (Windows Error Reporting "LocalDumps").
// Only a plain program name ("Game.exe"), only "get" / "on" / "off", and for "on" a full folder path without quotes or
// wildcards: anything else is refused before Windows is asked for anything.
const LD = "SOFTWARE\\Microsoft\\Windows\\Windows Error Reporting\\LocalDumps";
const EXE_NAME = /^[\w][\w .()+[\]-]{0,120}\.exe$/i;
const goodDir = (d) => d.length >= 4 && d.length <= 400 && !/["*?<>|%\r\n]/.test(d) && path.win32.isAbsolute(d) && !d.includes("..") && path.win32.resolve(d).toLowerCase() === d.replace(/\\+$/, "").toLowerCase();
async function localDumps(exe, mode, dir, elevate) {
  if (!EXE_NAME.test(exe)) return { ok: false, error: "bad name" };
  if (!["get", "on", "off"].includes(mode)) return { ok: false, error: "bad mode" };
  if (mode === "on" && !goodDir(dir)) return { ok: false, error: "bad folder" };
  if (mode === "get") { const k = regOpen(HKLM, LD + "\\" + exe); if (!k) return { ok: true, on: false, dir: "" }; try { return { ok: true, on: true, dir: String(regValue(k, "DumpFolder") || "") }; } finally { f.RegCloseKey(k); } }
  if (mode === "on") try { fs.mkdirSync(dir, { recursive: true }); } catch {}
  // writing under HKLM needs administrator rights: Windows' own reg.exe does it, started through Windows' "run as
  // administrator" prompt (only when the app asked for it after your click), with a .reg file holding only these values
  if (!elevate) return { ok: false, needAdmin: true };
  const reg = path.join(os.tmpdir(), "agd-localdumps-" + process.pid + ".reg"), esc = (s) => s.replace(/\\/g, "\\\\");
  const body = mode === "on" ? "Windows Registry Editor Version 5.00\r\n\r\n[HKEY_LOCAL_MACHINE\\" + LD + "\\" + exe + "]\r\n\"DumpFolder\"=\"" + esc(dir.replace(/\\+$/, "")) + "\"\r\n\"DumpType\"=dword:00000001\r\n\"DumpCount\"=dword:00000005\r\n"
    : "Windows Registry Editor Version 5.00\r\n\r\n[-HKEY_LOCAL_MACHINE\\" + LD + "\\" + exe + "]\r\n";
  try { fs.writeFileSync(reg, "\ufeff" + body, "utf16le"); } catch (e) { return { ok: false, error: e.message }; }
  const r = await new Promise((res) => execFile(PSEXE, ["-NoProfile", "-NonInteractive", "-Command", "try { $p = Start-Process -FilePath '" + path.join(SYS32, "reg.exe") + "' -ArgumentList 'import','\"" + reg.replace(/'/g, "''") + "\"' -Verb RunAs -WindowStyle Hidden -PassThru -Wait; exit $p.ExitCode } catch { exit 5 }"], { windowsHide: true, timeout: 60000 }, (e) => res(e ? (e.code || 1) : 0)));
  try { fs.unlinkSync(reg); } catch {}
  return r === 0 ? { ok: true, on: mode === "on", dir } : { ok: false, error: "Administrator rights were not given." };
}
// Keep alive: if the app is ended any other way than its own Quit (Task Manager, a crash), this reader is still there for a
// moment, sees its line to the app close, and starts the app again in the tray. Only aGoldenDiagnose itself is ever
// started again: a full path to an .exe whose own details say it is aGoldenDiagnose, with two fixed arguments.
let kaExe = "", kaOn = false;
function isTheApp(exe) { try { if (!path.win32.isAbsolute(exe) || !/\.exe$/i.test(exe) || !fs.existsSync(exe)) return false; const v = verStrings(exe); return !!(v && /^aGoldenDiagnose/.test(v.product)); } catch { return false; } }
function appRunning(exe) { const n = path.basename(exe).toLowerCase(); return snapshot().some((e) => e.name.toLowerCase() === n && e.pid !== process.pid); }

/* ------------------------------------------------------------------ commands */
async function handle(c) {
  switch (c.cmd) {
    case "hello": return { ok: true, version: 2, pid: process.pid, system: "windows" };
    case "procs": return { ok: true, list: procs() };
    case "allprocs": { const set = new Map(); for (const e of snapshot()) if (e.name && !set.has(e.name.toLowerCase())) set.set(e.name.toLowerCase(), e.name); return { ok: true, list: [...set.values()] }; }
    case "watch": watchNames = new Set((c.names || []).map((x) => String(x).toLowerCase())); ignoreNames = new Set((c.ignore || []).map((x) => String(x).toLowerCase())); autoGames = c.auto !== 0 && c.auto !== false;
      interval = Math.max(1000, Math.min(10000, +c.interval || 2000)); seen.clear(); restart(); return { ok: true };
    case "attach": { const pid = c.pid | 0, ok = attach(pid, "picked"); if (ok) seen.add(pid); return ok ? { ok: true } : { ok: false, error: "Windows didn't allow watching that program (try running aGoldenDiagnose as administrator)." }; }
    case "detach": detach(c.pid | 0); return { ok: true };
    case "events": return { ok: true, list: events(+c.from || 0, +c.to || now()) };
    case "scan": return { ok: true, result: scan(c.roots, (c.tokens || []).map((x) => String(x).toLowerCase()).filter((x) => x.length >= 3), +c.from || 0, +c.to || now()) };
    case "copy": return { ok: true, files: copyFiles(c.files, String(c.dest || ""), +c.maxBytes || 3e8, +c.tailBytes || 4e6) };
    case "dump": try { return dump(String(c.path || "")); } catch (e) { return { ok: false, error: e.message }; }
    case "sysinfo": return { ok: true, info: sysinfo() };
    case "health": return { ok: true, data: await health() };
    case "gamecheck": return { ok: true, data: await gameCheck() };
    case "netdiag": return { ok: true, data: await netDiag(+c.from || now() - 1000, +c.to || now()) };
    case "pc": return { ok: true, pc: pc(!!c.top, !!c.mon) };
    case "firewall": { const list = firewallRules(); return list ? { ok: true, list } : { ok: false, error: "the firewall rules couldn't be read" }; }
    case "temps": return temps();
    case "net": return { ok: true, net: await netCheck((c.hosts || []).map(String), String(c.name || "")) };
    case "keepalive": { const ke = String(c.exe || ""), on = !!c.on; if (on && !isTheApp(ke)) return { ok: false, error: "keep alive only starts aGoldenDiagnose itself" }; kaExe = ke; kaOn = on; return { ok: true }; }
    case "open": return openTool(String(c.tool || ""));
    case "modules": return modules(c.pid | 0);
    case "progof": return progOf(c.pid | 0, String(c.name || ""));
    case "signed": return signedBy(String(c.path || ""));
    case "verinfo": return verinfo(String(c.path || ""));
    case "regfix": return regFix(String(c.fix || ""), String(c.exe || ""), String(c.mode || ""), String(c.prevExists || ""), String(c.prevValue || ""));
    case "localdumps": return localDumps(String(c.exe || ""), String(c.mode || ""), String(c.dir || ""), !!c.elevate);
    case "zip": try { try { fs.unlinkSync(String(c.out)); } catch {} return { ok: true, size: zipDir(String(c.dir), String(c.out)) }; } catch (e) { return { ok: false, error: e.message }; }
    default: return { ok: false, error: "unknown command" };
  }
}
let timer = null;
function restart() { if (timer) clearInterval(timer); timer = setInterval(() => { try { tick(); } catch (e) { send({ ev: "error", message: e.message }); } }, interval); }

if (require.main === module) {
  process.on("uncaughtException", (e) => send({ ev: "error", message: "fatal: " + (e && e.stack ? e.stack : e) }));
  restart();
  let buf = "", quit = false;
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (d) => {
    buf += d; let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!line) continue;
      let c; try { c = JSON.parse(line); } catch { continue; }
      if (c.cmd === "quit") { quit = true; kaOn = false; process.exit(0); }
      Promise.resolve().then(() => handle(c)).then((r) => { r.re = c.id; send(r); }, (e) => send({ re: c.id, ok: false, error: e.message }));
    }
  });
  process.stdin.on("end", () => {
    if (!quit && kaOn && kaExe && fs.existsSync(kaExe)) setTimeout(() => { if (!appRunning(kaExe) && isTheApp(kaExe)) { try { spawn(kaExe, ["--hidden", "--revived=ended"], { detached: true, stdio: "ignore", cwd: path.dirname(kaExe) }).unref(); } catch {} } process.exit(0); }, 2500);
    else process.stdout.write("", () => process.exit(0)); // on Windows a pipe is written later: let the last answers out first
  });
}
module.exports = { handle };
