// aGoldenDiagnose helper: the part that talks to Windows.
//
// It WATCHES a game from the outside. It never injects anything into the game, never attaches a debugger and never
// reads the game's memory: it only asks Windows about the process (is it alive, how much CPU / memory / GPU it uses,
// is its window answering, what exit code it ended with). That is the same kind of access Task Manager uses, so
// anti-cheat systems have nothing to object to.
//
// What can start it and what it listens to (nothing else):
//   - the app starts it once and talks to it over its own stdin / stdout, one JSON object per line. That pipe belongs to
//     the app: no other program can write to it. It opens no network port, no named pipe and no file to take orders from.
//   - "--localdumps <game.exe> on|off <folder>": the one thing it does with administrator rights (Windows asks first):
//     turns Windows' own crash dumps on or off for one game. Every part is checked before use.
// It starts no PowerShell and no cmd. The Windows tools it runs are fixed (nvidia-smi from System32, with fixed
// arguments); the event log is read through Windows' own event-log functions, not by running a program.
// The app (Electron) starts this once and talks to it over stdin / stdout, one JSON object per line.
//   -> {"id":1,"cmd":"procs"}                      <- {"re":1,"ok":true,"list":[...]}
//   <- {"ev":"found",...}  {"ev":"s",...}  {"ev":"exit",...}      (things it reports by itself)
//
// Built with (against the .NET Framework reference, so every call is one Windows really has):
//   mcs -optimize -target:exe -platform:x64 -nostdlib -out:../native/agd-helper.exe AgdHelper.cs  -r:<mono>/4.7.2-api/{mscorlib,System,System.Core,System.Web.Extensions,System.IO.Compression,System.IO.Compression.FileSystem,System.Xml}.dll
//              -r:System.Web.Extensions -r:System.IO.Compression -r:System.IO.Compression.FileSystem -r:System.Xml
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Web.Script.Serialization;
using System.Xml;
using Microsoft.Win32;
using System.Reflection;
using System.Diagnostics.Eventing.Reader;
using System.Management;

// What Windows shows in the file's Properties → Details (and what antivirus programs read about it)
[assembly: AssemblyTitle("aGoldenDiagnose helper")]
[assembly: AssemblyDescription("aGoldenDiagnose helper: watches games from the outside and reads Windows' event log for crash reports")]
[assembly: AssemblyCompany("SirGoldenTaco")]
[assembly: AssemblyProduct("aGoldenDiagnose")]
[assembly: AssemblyCopyright("SirGoldenTaco")]
[assembly: AssemblyVersion("2.0.0.0")]
[assembly: AssemblyFileVersion("2.0.0.0")]
[assembly: AssemblyInformationalVersion("2.0")]

static class W {
  public const uint QUERY_LIMITED = 0x1000, SYNCHRONIZE = 0x00100000, VM_READ = 0x0010, QUERY_INFO = 0x0400;
  [DllImport("kernel32.dll", SetLastError = true)] public static extern IntPtr OpenProcess(uint access, bool inherit, int pid);
  [DllImport("kernel32.dll")] public static extern bool CloseHandle(IntPtr h);
  [DllImport("kernel32.dll")] public static extern uint WaitForSingleObject(IntPtr h, uint ms);
  [DllImport("kernel32.dll")] public static extern bool GetExitCodeProcess(IntPtr h, out uint code);
  [DllImport("kernel32.dll")] public static extern bool GetProcessTimes(IntPtr h, out long create, out long exit, out long kernel, out long user);
  [DllImport("kernel32.dll")] public static extern bool GetProcessHandleCount(IntPtr h, out uint count);
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] public static extern bool QueryFullProcessImageName(IntPtr h, int flags, StringBuilder name, ref int size);
  [DllImport("kernel32.dll")] public static extern ulong GetTickCount64();
  [StructLayout(LayoutKind.Sequential)] public struct PMC { public uint cb; public uint PageFaultCount; public UIntPtr PeakWorkingSetSize, WorkingSetSize, QuotaPeakPagedPoolUsage, QuotaPagedPoolUsage, QuotaPeakNonPagedPoolUsage, QuotaNonPagedPoolUsage, PagefileUsage, PeakPagefileUsage, PrivateUsage; }
  [DllImport("psapi.dll")] public static extern bool GetProcessMemoryInfo(IntPtr h, out PMC c, uint cb);
  [StructLayout(LayoutKind.Sequential)] public struct MEMSTAT { public uint dwLength, dwMemoryLoad; public ulong ullTotalPhys, ullAvailPhys, ullTotalPageFile, ullAvailPageFile, ullTotalVirtual, ullAvailVirtual, ullAvailExtendedVirtual; }
  [DllImport("kernel32.dll")] public static extern bool GlobalMemoryStatusEx(ref MEMSTAT m);
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)] public struct PE32 { public uint dwSize, cntUsage, th32ProcessID; public IntPtr th32DefaultHeapID; public uint th32ModuleID, cntThreads, th32ParentProcessID; public int pcPriClassBase; public uint dwFlags; [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 260)] public string szExeFile; }
  [DllImport("kernel32.dll")] public static extern IntPtr CreateToolhelp32Snapshot(uint flags, uint pid);
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] public static extern bool Process32FirstW(IntPtr snap, ref PE32 e);
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] public static extern bool Process32NextW(IntPtr snap, ref PE32 e);
  public delegate bool EnumProc(IntPtr hwnd, IntPtr l);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc cb, IntPtr l);
  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hwnd, out uint pid);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hwnd);
  [DllImport("user32.dll")] public static extern IntPtr GetWindow(IntPtr hwnd, uint cmd);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern int GetWindowTextW(IntPtr hwnd, StringBuilder s, int max);
  [DllImport("user32.dll")] public static extern bool IsHungAppWindow(IntPtr hwnd);
  [DllImport("user32.dll")] public static extern int GetSystemMetrics(int n);
  [DllImport("psapi.dll")] public static extern bool EnumProcessModulesEx(IntPtr h, [Out] IntPtr[] mods, int cb, out int needed, uint filter);
  [DllImport("psapi.dll", CharSet = CharSet.Unicode)] public static extern uint GetModuleFileNameExW(IntPtr h, IntPtr mod, StringBuilder name, int size);
}

class Watched {
  public int pid; public IntPtr h; public string name, path; public long startMs;
  public long lastCpu100ns; public long lastWall; public IntPtr hwnd; public long hungSince; public long hungTotal;
  public int winTries; public long winLast; public int winFit;
}

static class Program {
  static readonly object outLock = new object();
  static readonly JavaScriptSerializer js = new JavaScriptSerializer { MaxJsonLength = int.MaxValue };
  static readonly Dictionary<int, Watched> watched = new Dictionary<int, Watched>();
  static HashSet<string> watchNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
  static HashSet<string> ignoreNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
  static bool autoGames = true; static int interval = 2000;
  // games the user asked to keep in a window (by program name), and of those, the ones to stretch borderless over the screen
  static HashSet<string> winNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
  static HashSet<string> borderNames = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
  static readonly HashSet<int> seen = new HashSet<int>();          // pids already looked at (reported or not a game)
  static readonly DateTime Epoch = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc);
  static long Now() { return (long)(DateTime.UtcNow - Epoch).TotalMilliseconds; }
  static long ToMs(DateTime utc) { return (long)(utc - Epoch).TotalMilliseconds; }

  static void Send(Dictionary<string, object> o) { string s = js.Serialize(o); lock (outLock) { Console.Out.WriteLine(s); Console.Out.Flush(); } }
  static Dictionary<string, object> D(params object[] kv) { var d = new Dictionary<string, object>(); for (int i = 0; i + 1 < kv.Length; i += 2) d[(string)kv[i]] = kv[i + 1]; return d; }

  // ------------------------------------------------------------------ processes
  // Where game launchers keep their games: a program started from one of these is treated as a game.
  static readonly string[] LIBS = { "\\steamapps\\common\\", "\\epic games\\", "\\gog galaxy\\games\\", "\\gog games\\", "\\xboxgames\\", "\\riot games\\", "\\ubisoft game launcher\\games\\", "\\ea games\\", "\\origin games\\", "\\rockstar games\\", "\\itch\\apps\\", "\\battle.net games\\", "\\amazon games\\library\\", "\\games\\" };
  // Helpers that live in those folders but are not the game itself.
  static readonly string[] NOT_GAMES = { "crash", "report", "launcher", "anticheat", "easyanticheat", "beservice", "battleye", "webhelper", "cefprocess", "cefsubprocess", "qtwebengine", "redist", "vc_redist", "dxsetup", "dotnet", "installer", "uninstall", "unins", "setup", "overlay", "updater", "update", "helper", "bootstrap", "prereq", "socialclub", "steamservice", "steamerrorreporter", "epicwebhelper", "ucsvc", "upc.exe", "gamebar", "touchup", "cleanup", "config", "diagnos", "benchmark", "server", "editor", "sdk", "activation", "language", "subprocess", "nvngx", "amd", "dlss", "vrserver", "vrmonitor", "vrcompositor", "vrdashboard", "vrwebhelper", "steamvr", "wallpaper" };

  static string PathOf(int pid) {
    IntPtr h = W.OpenProcess(W.QUERY_LIMITED, false, pid); if (h == IntPtr.Zero) return "";
    try { var sb = new StringBuilder(1024); int n = sb.Capacity; return W.QueryFullProcessImageName(h, 0, sb, ref n) ? sb.ToString() : ""; } finally { W.CloseHandle(h); }
  }
  static List<W.PE32> Snapshot() {
    var list = new List<W.PE32>(); IntPtr s = W.CreateToolhelp32Snapshot(2, 0); if (s == IntPtr.Zero || s == new IntPtr(-1)) return list;
    try { var e = new W.PE32(); e.dwSize = (uint)Marshal.SizeOf(typeof(W.PE32)); if (W.Process32FirstW(s, ref e)) do { list.Add(e); } while (W.Process32NextW(s, ref e)); } finally { W.CloseHandle(s); }
    return list;
  }
  static Dictionary<int, KeyValuePair<IntPtr, string>> Windows() {       // pid -> its main visible window and title
    var map = new Dictionary<int, KeyValuePair<IntPtr, string>>();
    W.EnumWindows((hwnd, l) => {
      if (!W.IsWindowVisible(hwnd) || W.GetWindow(hwnd, 4) != IntPtr.Zero) return true;
      uint pid; W.GetWindowThreadProcessId(hwnd, out pid);
      var sb = new StringBuilder(300); W.GetWindowTextW(hwnd, sb, 300);
      string t = sb.ToString(); if (t.Length == 0) return true;
      if (!map.ContainsKey((int)pid)) map[(int)pid] = new KeyValuePair<IntPtr, string>(hwnd, t);
      return true;
    }, IntPtr.Zero);
    return map;
  }
  static bool LooksLikeGame(string path, string name) {
    string p = path.ToLowerInvariant(), n = name.ToLowerInvariant();
    if (p.Length == 0 || p.Contains("\\windows\\") || p.Contains("\\program files\\windowsapps\\microsoft.")) return false;
    foreach (string bad in NOT_GAMES) if (n.Contains(bad)) return false;
    foreach (string m in LIBS) if (p.Contains(m)) return true;
    return EngineFolder(path, n);
  }
  // A game installed anywhere else (its own folder, another drive, a repack) is recognised by what sits next to it:
  // the files game engines and game stores always ship. Looked up once per folder.
  static readonly Dictionary<string, bool> engineDirs = new Dictionary<string, bool>(StringComparer.OrdinalIgnoreCase);
  static readonly string[] ENGINE_FILES = { "UnityPlayer.dll", "GameAssembly.dll", "UnityCrashHandler64.exe", "steam_api64.dll", "steam_api.dll", "steam_appid.txt", "EOSSDK-Win64-Shipping.dll", "Galaxy64.dll", "Galaxy.dll", "GFSDK_Aftermath_Lib.x64.dll", "fmod.dll", "fmodstudio.dll", "bink2w64.dll", "PhysX3_x64.dll", "nvngx_dlss.dll", "amd_fidelityfx_dx12.dll", "libScePad.dll", "oo2core_9_win64.dll", "D3D12Core.dll", "libGodot.dll", "data.win", "nw.pak" };
  static bool EngineFolder(string path, string nameLower) {
    string dir; try { dir = Path.GetDirectoryName(path) ?? ""; } catch { return false; }
    if (dir.Length == 0) return false;
    string d = dir.ToLowerInvariant();
    if (d.Contains("\\appdata\\") || d.Contains("\\program files\\windowsapps\\") || d.Contains("\\programdata\\") || d.Contains("\\common files\\") || d.Contains("\\microsoft\\")) return false;      // apps and their helpers live there, games don't
    bool yes;
    lock (engineDirs) if (engineDirs.TryGetValue(dir, out yes)) return yes;
    yes = nameLower.Contains("-win64-shipping") || nameLower.Contains("-wingdk-shipping") || d.EndsWith("\\binaries\\win64") || d.EndsWith("\\binaries\\wingdk");       // Unreal Engine
    try {
      if (!yes) foreach (string f in ENGINE_FILES) if (File.Exists(Path.Combine(dir, f))) { yes = true; break; }
      if (!yes) yes = Directory.Exists(Path.Combine(dir, Path.GetFileNameWithoutExtension(path) + "_Data"));                 // Unity
      if (!yes) yes = Directory.Exists(Path.Combine(dir, "Engine", "Binaries")) || Directory.GetFiles(dir, "*.pck").Length > 0 || Directory.GetFiles(dir, "*.rpa").Length > 0;      // Unreal's small starter next to Engine\, Godot, Ren'Py
    } catch { }
    lock (engineDirs) engineDirs[dir] = yes;
    return yes;
  }
  static readonly Dictionary<int, int> noPath = new Dictionary<int, int>();       // pid -> times its path couldn't be read yet

  static object Procs(bool all) {
    var wins = Windows(); var list = new List<object>(); int me = Process.GetCurrentProcess().Id;
    foreach (var e in Snapshot()) {
      int pid = (int)e.th32ProcessID; if (pid <= 4 || pid == me) continue;
      bool hasWin = wins.ContainsKey(pid);
      if (!all && !hasWin) continue;
      string path = all && !hasWin ? "" : PathOf(pid);
      if (!all && (path.Length == 0 || path.ToLowerInvariant().Contains("\\windows\\"))) continue;
      list.Add(D("pid", pid, "name", e.szExeFile, "path", path, "title", hasWin ? wins[pid].Value : "", "threads", (int)e.cntThreads, "game", path.Length > 0 && LooksLikeGame(path, e.szExeFile), "watched", watched.ContainsKey(pid)));
    }
    return list;
  }

  static bool Attach(int pid, string why) {
    lock (watched) {
      if (watched.ContainsKey(pid)) return true;
      IntPtr h = W.OpenProcess(W.QUERY_LIMITED | W.SYNCHRONIZE, false, pid);
      if (h == IntPtr.Zero) return false;
      var sb = new StringBuilder(1024); int n = sb.Capacity; string path = W.QueryFullProcessImageName(h, 0, sb, ref n) ? sb.ToString() : "";
      long c, x, k, u; long start = Now(); if (W.GetProcessTimes(h, out c, out x, out k, out u)) { try { start = ToMs(DateTime.FromFileTimeUtc(c)); } catch { } W.GetProcessTimes(h, out c, out x, out k, out u); }
      var w = new Watched { pid = pid, h = h, path = path, name = Path.GetFileName(path), startMs = start, lastCpu100ns = k + u, lastWall = Now() };
      watched[pid] = w;
      var wins = Windows();
      Send(D("ev", "found", "pid", pid, "name", w.name, "path", path, "startMs", start, "title", wins.ContainsKey(pid) ? wins[pid].Value : "", "why", why));
      return true;
    }
  }
  static void Detach(int pid) { lock (watched) { Watched w; if (watched.TryGetValue(pid, out w)) { W.CloseHandle(w.h); watched.Remove(pid); } } }

  // ------------------------------------------------------------------ GPU (the same counters Task Manager shows)
  static readonly Dictionary<string, PerformanceCounter> gpuEng = new Dictionary<string, PerformanceCounter>();
  static readonly Dictionary<string, PerformanceCounter> gpuMem = new Dictionary<string, PerformanceCounter>();
  static readonly Dictionary<string, PerformanceCounter> gpuAda = new Dictionary<string, PerformanceCounter>();
  static int gpuTick = 0; static bool gpuOk = true;
  static void SyncCounters(string cat, string counter, Dictionary<string, PerformanceCounter> map, Func<string, bool> keep) {
    string[] names; try { names = new PerformanceCounterCategory(cat).GetInstanceNames(); } catch { return; }
    var want = new HashSet<string>(names.Where(keep));
    foreach (string old in map.Keys.Where(k => !want.Contains(k)).ToList()) { try { map[old].Dispose(); } catch { } map.Remove(old); }
    foreach (string n in want) if (!map.ContainsKey(n)) { try { var pc = new PerformanceCounter(cat, counter, n, true); pc.NextValue(); map[n] = pc; } catch { } }
  }
  static void GpuRefresh() {
    if (!gpuOk) return;
    try {
      SyncCounters("GPU Engine", "Utilization Percentage", gpuEng, n => n.Contains("engtype_3D") || n.Contains("engtype_Compute") || n.Contains("engtype_VideoDecode"));
      SyncCounters("GPU Process Memory", "Dedicated Usage", gpuMem, n => true);
      SyncCounters("GPU Adapter Memory", "Dedicated Usage", gpuAda, n => true);
    } catch { gpuOk = false; }
  }
  static double GpuUse(int pid) {      // pid < 0: the whole PC
    double sum = 0; string key = "pid_" + pid + "_";
    foreach (var kv in gpuEng) { if (!kv.Key.Contains("engtype_3D")) continue; if (pid >= 0 && !kv.Key.StartsWith(key)) continue; try { sum += kv.Value.NextValue(); } catch { } }
    return Math.Min(100, Math.Round(sum, 1));
  }
  static double GpuMemMB(int pid) {
    double sum = 0; string key = "pid_" + pid + "_";
    foreach (var kv in (pid >= 0 ? gpuMem : gpuAda)) { if (pid >= 0 && !kv.Key.StartsWith(key)) continue; try { sum += kv.Value.NextValue(); } catch { } }
    return Math.Round(sum / 1048576.0);
  }
  // NVIDIA cards: temperature and power, from the driver's own tool
  static int smiFails = 0; static double gpuTemp = -1, gpuPower = -1; static string smiPath = null;
  static double smiUse = -1, smiMem = -1, smiMemTotal = -1, smiFan = -1; static string smiName = "";      // also from the driver's tool: how busy the card is, its video memory, its fan, its name
  static void Smi() {
    if (smiFails > 2) return;
    try {
      if (smiPath == null) { smiPath = Path.Combine(Environment.SystemDirectory, "nvidia-smi.exe"); if (!File.Exists(smiPath)) { smiFails = 99; return; } }
      var psi = new ProcessStartInfo(smiPath, "--query-gpu=temperature.gpu,power.draw,utilization.gpu,memory.used,memory.total,fan.speed,name --format=csv,noheader,nounits") { UseShellExecute = false, RedirectStandardOutput = true, CreateNoWindow = true };
      using (var p = Process.Start(psi)) {
        if (!p.WaitForExit(1500)) { try { p.Kill(); } catch { } smiFails++; return; }
        string[] f = (p.StandardOutput.ReadLine() ?? "").Split(',');
        double t, w; if (f.Length >= 1 && double.TryParse(f[0].Trim(), System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture, out t)) gpuTemp = t;
        if (f.Length >= 2 && double.TryParse(f[1].Trim(), System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture, out w)) gpuPower = Math.Round(w);
        Func<int, double> num = (i) => { double v; return f.Length > i && double.TryParse(f[i].Trim(), System.Globalization.NumberStyles.Float, System.Globalization.CultureInfo.InvariantCulture, out v) ? v : -1; };
        smiUse = num(2); smiMem = num(3); smiMemTotal = num(4); smiFan = num(5); if (f.Length > 6) smiName = f[6].Trim();
        smiFails = 0;
      }
    } catch { smiFails++; }
  }

  // ------------------------------------------------------------------ the sampler: one pass every `interval`
  static PerformanceCounter cpuAll;
  static void Tick() {
    long now = Now();
    // new games
    if (autoGames || watchNames.Count > 0) {
      var alive = new HashSet<int>();
      foreach (var e in Snapshot()) {
        int pid = (int)e.th32ProcessID; alive.Add(pid);
        if (pid <= 4 || seen.Contains(pid)) continue;
        string name = e.szExeFile ?? "";
        if (ignoreNames.Contains(name)) { seen.Add(pid); continue; }
        bool named = watchNames.Contains(name);
        if (!named && !autoGames) { seen.Add(pid); continue; }
        if (!named) {
          string p = PathOf(pid);
          if (p.Length == 0) { int tries; noPath.TryGetValue(pid, out tries); if (tries < 5) { noPath[pid] = tries + 1; continue; } }      // just started, or not readable yet: look again on the next passes
          noPath.Remove(pid);
          if (!LooksLikeGame(p, name)) { seen.Add(pid); continue; }
        }
        seen.Add(pid); Attach(pid, named ? "listed" : "library");
      }
      seen.RemoveWhere(p => !alive.Contains(p));
    }
    List<Watched> list; lock (watched) list = watched.Values.ToList();
    if (list.Count == 0) return;
    if (gpuTick++ % 5 == 0) GpuRefresh();
    if (gpuTick % 3 == 1) Smi();
    double sysCpu = -1; try { if (cpuAll == null) { cpuAll = new PerformanceCounter("Processor", "% Processor Time", "_Total", true); cpuAll.NextValue(); } else sysCpu = Math.Round(cpuAll.NextValue(), 1); } catch { }
    var ms = new W.MEMSTAT(); ms.dwLength = (uint)Marshal.SizeOf(typeof(W.MEMSTAT)); W.GlobalMemoryStatusEx(ref ms);
    double sysGpu = GpuUse(-1), sysVram = GpuMemMB(-1);
    var wins = Windows();
    foreach (var w in list) {
      if (W.WaitForSingleObject(w.h, 0) == 0) {          // it ended
        uint code; W.GetExitCodeProcess(w.h, out code);
        long c, x, k, u; long endMs = now; if (W.GetProcessTimes(w.h, out c, out x, out k, out u) && x > 0) { try { endMs = ToMs(DateTime.FromFileTimeUtc(x)); } catch { } }
        Send(D("ev", "exit", "pid", w.pid, "code", (long)code, "t", endMs, "hungMs", w.hungSince > 0 ? now - w.hungSince : 0, "hungTotalMs", w.hungTotal));
        Detach(w.pid); continue;
      }
      var o = D("ev", "s", "pid", w.pid, "t", now);
      long c2, x2, k2, u2;
      if (W.GetProcessTimes(w.h, out c2, out x2, out k2, out u2)) { long cpu = k2 + u2; double dt = Math.Max(1, now - w.lastWall) * 10000.0; o["cpu"] = Math.Round(Math.Min(100.0, (cpu - w.lastCpu100ns) / dt / Environment.ProcessorCount * 100.0), 1); w.lastCpu100ns = cpu; w.lastWall = now; }
      W.PMC pmc; if (W.GetProcessMemoryInfo(w.h, out pmc, (uint)Marshal.SizeOf(typeof(W.PMC)))) { o["ws"] = Math.Round((double)pmc.WorkingSetSize.ToUInt64() / 1048576.0); o["pm"] = Math.Round((double)pmc.PrivateUsage.ToUInt64() / 1048576.0); }
      uint hc; if (W.GetProcessHandleCount(w.h, out hc)) o["hnd"] = (int)hc;
      o["gpu"] = GpuUse(w.pid); o["vram"] = GpuMemMB(w.pid);
      bool hung = false;
      if (wins.ContainsKey(w.pid)) { w.hwnd = wins[w.pid].Key; o["title"] = wins[w.pid].Value; try { hung = W.IsHungAppWindow(w.hwnd); } catch { } }
      if (hung) { if (w.hungSince == 0) w.hungSince = now; w.hungTotal += interval; } else w.hungSince = 0;
      o["hung"] = hung ? now - w.hungSince + interval : 0;
      o["sc"] = sysCpu; o["sm"] = (int)ms.dwMemoryLoad; o["ramFree"] = Math.Round(ms.ullAvailPhys / 1048576.0);
      o["commit"] = ms.ullTotalPageFile > 0 ? Math.Round(100.0 - ms.ullAvailPageFile * 100.0 / ms.ullTotalPageFile, 1) : -1;
      o["sg"] = sysGpu; o["sv"] = sysVram; o["gt"] = gpuTemp; o["gp"] = gpuPower;
      Send(o);
    }
  }

  // ------------------------------------------------------------------ Windows event log (what Windows wrote down about the crash)
  static readonly string[] APP_PROVIDERS = { "Application Error", "Application Hang", "Windows Error Reporting", ".NET Runtime", "SideBySide", "Application Popup", "ESENT" };
  static readonly string[] SYS_PROVIDERS = { "Display", "nvlddmkm", "amdkmdag", "amdwddmg", "igfx", "Microsoft-Windows-WHEA-Logger", "Microsoft-Windows-Kernel-Power", "Microsoft-Windows-Resource-Exhaustion-Detector", "BugCheck", "Microsoft-Windows-WER-SystemErrorReporting", "volmgr", "disk", "Ntfs", "Microsoft-Windows-Kernel-Processor-Power", "Application Popup", "Microsoft-Windows-DxgKrnl", "EventLog", "Microsoft-Windows-Kernel-Boot", "nvme", "stornvme", "Microsoft-Windows-Kernel-PnP" };
  static List<object> Events(long fromMs, long toMs) {
    var outp = new List<object>();
    foreach (string log in new[] { "Application", "System" }) {
      string f = Epoch.AddMilliseconds(fromMs).ToString("yyyy-MM-ddTHH:mm:ss.000Z"), t = Epoch.AddMilliseconds(toMs).ToString("yyyy-MM-ddTHH:mm:ss.999Z");
      string[] provs = log == "Application" ? APP_PROVIDERS : SYS_PROVIDERS;
      // the query is made only from the fixed names above and two dates: no text from anywhere else
      string q = "*[System[(" + string.Join(" or ", provs.Select(p => "Provider[@Name='" + p + "']")) + ") and TimeCreated[@SystemTime>='" + f + "' and @SystemTime<='" + t + "']]]";
      try {
        using (var rd = new EventLogReader(new EventLogQuery(log, PathType.LogName, q) { ReverseDirection = true })) {
          for (int count = 0; count < 120; count++) {
            EventRecord ev; try { ev = rd.ReadEvent(); } catch { break; }
            if (ev == null) break;
            using (ev) {
              var data = new List<string>();
              try {
                var doc = new XmlDocument(); doc.LoadXml(ev.ToXml());
                XmlNode ed = Child(doc.DocumentElement, "EventData") ?? Child(doc.DocumentElement, "UserData");
                if (ed != null) foreach (XmlNode dn in ed.ChildNodes) { if (dn.ChildNodes.Count > 1 || (dn.FirstChild != null && dn.FirstChild.NodeType == XmlNodeType.Element)) foreach (XmlNode dd in dn.ChildNodes) data.Add(Clip(dd.InnerText, 600)); else data.Add(Clip(dn.InnerText, 600)); }
              } catch { }
              string msg = ""; try { msg = Clip(ev.FormatDescription() ?? "", 2500); } catch { }
              long when = ev.TimeCreated.HasValue ? ToMs(ev.TimeCreated.Value.ToUniversalTime()) : 0;
              outp.Add(D("log", log, "provider", ev.ProviderName ?? "", "id", ev.Id, "level", (int)(ev.Level ?? 4), "t", when, "message", msg, "data", data));
            }
          }
        }
      } catch { }
    }
    return outp;
  }

  // ------------------------------------------------------------------ Check my PC and the network card (no PowerShell)
  // Read from Windows' own management data (WMI), the registry and the event log, the same things the PowerShell
  // scripts read before. Nothing is changed; the two steps that need administrator rights are elsewhere.
  static List<ManagementObject> Wmi(string scope, string q) {
    var outp = new List<ManagementObject>();
    try { using (var s = new ManagementObjectSearcher(new ManagementScope(scope), new ObjectQuery(q))) foreach (ManagementObject o in s.Get()) outp.Add(o); } catch { }
    return outp;
  }
  static object P(ManagementObject o, string n) { try { return o[n]; } catch { return null; } }
  static string PS_(ManagementObject o, string n) { object v = P(o, n); return v == null ? "" : Convert.ToString(v, System.Globalization.CultureInfo.InvariantCulture); }
  static string Dmtf(object v, string fmt) { try { if (v == null) return ""; var d = ManagementDateTimeConverter.ToDateTime(Convert.ToString(v)); return fmt == "o" ? d.ToString("o", System.Globalization.CultureInfo.InvariantCulture) : d.ToString(fmt, System.Globalization.CultureInfo.InvariantCulture); } catch { return ""; } }
  static string Code(object v, Dictionary<int, string> names) { if (v == null) return ""; int i; try { i = Convert.ToInt32(v); } catch { return Convert.ToString(v); } string n; return names.TryGetValue(i, out n) ? n : i.ToString(); }
  static readonly Dictionary<int, string> MEDIA = new Dictionary<int, string> { { 0, "Unspecified" }, { 3, "HDD" }, { 4, "SSD" }, { 5, "SCM" } };
  static readonly Dictionary<int, string> BUS = new Dictionary<int, string> { { 0, "Unknown" }, { 1, "SCSI" }, { 2, "ATAPI" }, { 3, "ATA" }, { 4, "1394" }, { 5, "SSA" }, { 6, "Fibre Channel" }, { 7, "USB" }, { 8, "RAID" }, { 9, "iSCSI" }, { 10, "SAS" }, { 11, "SATA" }, { 12, "SD" }, { 13, "MMC" }, { 14, "Virtual" }, { 15, "File Backed Virtual" }, { 16, "Storage Spaces" }, { 17, "NVMe" } };
  static readonly Dictionary<int, string> HEALTH = new Dictionary<int, string> { { 0, "Healthy" }, { 1, "Warning" }, { 2, "Unhealthy" }, { 5, "Unknown" } };
  static readonly Dictionary<int, string> OPSTAT = new Dictionary<int, string> { { 0, "Unknown" }, { 1, "Other" }, { 2, "OK" }, { 3, "Degraded" }, { 4, "Stressed" }, { 5, "Predictive Failure" }, { 6, "Error" }, { 7, "Non-Recoverable Error" }, { 8, "Starting" }, { 9, "Stopping" }, { 10, "Stopped" }, { 11, "In Service" }, { 12, "No Contact" }, { 13, "Lost Communication" }, { 14, "Aborted" }, { 15, "Dormant" }, { 16, "Supporting Entity in Error" }, { 17, "Completed" }, { 18, "Power Mode" }, { 0xD010, "Online" }, { 0xD011, "Not Ready" }, { 0xD012, "No Media" }, { 0xD013, "Offline" }, { 0xD014, "Failed" } };

  [DllImport("powrprof.dll")] static extern uint PowerGetActiveScheme(IntPtr root, out IntPtr guid);
  [DllImport("powrprof.dll", CharSet = CharSet.Unicode)] static extern uint PowerReadFriendlyName(IntPtr root, IntPtr scheme, IntPtr sub, IntPtr setting, StringBuilder buf, ref uint size);
  [DllImport("kernel32.dll")] static extern IntPtr LocalFree(IntPtr h);
  static void Power(Dictionary<string, object> o) {
    IntPtr g; if (PowerGetActiveScheme(IntPtr.Zero, out g) != 0) return;
    try {
      o["powerGuid"] = ((Guid)Marshal.PtrToStructure(g, typeof(Guid))).ToString();
      uint size = 1024; var b = new StringBuilder(512);
      if (PowerReadFriendlyName(IntPtr.Zero, g, IntPtr.Zero, IntPtr.Zero, b, ref size) == 0) o["power"] = b.ToString();
    } finally { LocalFree(g); }
  }
  static Dictionary<string, object> Health() {
    var o = new Dictionary<string, object>();
    o["disks"] = Wmi(@"\\.\root\Microsoft\Windows\Storage", "SELECT FriendlyName, MediaType, BusType, HealthStatus, OperationalStatus, Size FROM MSFT_PhysicalDisk").Select(d => (object)D(
      "name", PS_(d, "FriendlyName"), "media", Code(P(d, "MediaType"), MEDIA), "bus", Code(P(d, "BusType"), BUS), "health", Code(P(d, "HealthStatus"), HEALTH),
      "status", string.Join(",", ((P(d, "OperationalStatus") as Array) ?? new object[0]).Cast<object>().Select(x => Code(x, OPSTAT)).ToArray()), "size", Convert.ToDouble(P(d, "Size") ?? 0))).ToList();
    o["ram"] = Wmi(@"\\.\root\cimv2", "SELECT Capacity, Speed, ConfiguredClockSpeed, Manufacturer, PartNumber, DeviceLocator FROM Win32_PhysicalMemory").Select(m => (object)D(
      "size", Convert.ToDouble(P(m, "Capacity") ?? 0), "speed", P(m, "Speed"), "running", P(m, "ConfiguredClockSpeed"), "maker", PS_(m, "Manufacturer"), "part", PS_(m, "PartNumber").Trim(), "slot", PS_(m, "DeviceLocator"))).ToList();
    try {
      bool r1, r2;
      using (var k = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Microsoft\Windows\CurrentVersion\WindowsUpdate\Auto Update\RebootRequired")) r1 = k != null;
      using (var k = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(@"SOFTWARE\Microsoft\Windows\Component Based Servicing\RebootPending")) r2 = k != null;
      o["reboot"] = r1 || r2;
    } catch { }
    DateTime last = DateTime.MinValue;
    foreach (var h in Wmi(@"\\.\root\cimv2", "SELECT InstalledOn FROM Win32_QuickFixEngineering")) {
      DateTime d; string t = PS_(h, "InstalledOn");
      if (DateTime.TryParseExact(t, new[] { "M/d/yyyy", "MM/dd/yyyy", "yyyyMMdd", "yyyy-MM-dd" }, System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out d) && d > last) last = d;
    }
    if (last > DateTime.MinValue) o["lastUpdate"] = last.ToString("yyyy-MM-dd");
    o["startup"] = Wmi(@"\\.\root\cimv2", "SELECT Name FROM Win32_StartupCommand").Select(x => (object)PS_(x, "Name")).ToList();
    var mp = Wmi(@"\\.\root\Microsoft\Windows\Defender", "SELECT RealTimeProtectionEnabled, AntivirusEnabled, AntivirusSignatureAge FROM MSFT_MpComputerStatus").FirstOrDefault();
    if (mp != null) o["defender"] = D("realtime", P(mp, "RealTimeProtectionEnabled"), "enabled", P(mp, "AntivirusEnabled"), "age", P(mp, "AntivirusSignatureAge"));
    try {
      var dir = new DirectoryInfo(Path.Combine(Environment.GetEnvironmentVariable("SystemRoot") ?? @"C:\Windows", "Minidump"));
      if (dir.Exists) o["minidumps"] = dir.GetFiles("*.dmp").OrderByDescending(f => f.LastWriteTime).Take(10).Select(f => (object)f.LastWriteTime.ToString("yyyy-MM-dd HH:mm")).ToList();
    } catch { }
    var pf = Wmi(@"\\.\root\cimv2", "SELECT AllocatedBaseSize, PeakUsage FROM Win32_PageFileUsage").FirstOrDefault();
    if (pf != null) o["pagefile"] = D("size", P(pf, "AllocatedBaseSize"), "peak", P(pf, "PeakUsage"));
    try { Power(o); } catch { }
    var cpu = Wmi(@"\\.\root\cimv2", "SELECT Name, NumberOfCores, NumberOfLogicalProcessors FROM Win32_Processor").FirstOrDefault();
    if (cpu != null) o["cpu"] = D("name", PS_(cpu, "Name").Trim(), "cores", P(cpu, "NumberOfCores"), "threads", P(cpu, "NumberOfLogicalProcessors"));
    var bb = Wmi(@"\\.\root\cimv2", "SELECT Manufacturer, Product FROM Win32_BaseBoard").FirstOrDefault(); var bi = Wmi(@"\\.\root\cimv2", "SELECT SMBIOSBIOSVersion, ReleaseDate FROM Win32_BIOS").FirstOrDefault();
    if (bb != null || bi != null) o["board"] = D("maker", bb != null ? PS_(bb, "Manufacturer") : "", "model", bb != null ? PS_(bb, "Product") : "", "bios", bi != null ? PS_(bi, "SMBIOSBIOSVersion") : "", "biosDate", bi != null ? Dmtf(P(bi, "ReleaseDate"), "yyyy-MM-dd") : "");
    var os = Wmi(@"\\.\root\cimv2", "SELECT Caption, BuildNumber, LastBootUpTime FROM Win32_OperatingSystem").FirstOrDefault();
    if (os != null) o["os"] = D("name", PS_(os, "Caption"), "build", PS_(os, "BuildNumber"), "boot", Dmtf(P(os, "LastBootUpTime"), "o"));
    return o;
  }

  // ------------------------------------------------------------------ what games need, and Windows settings that matter when they crash
  // Only reads (registry values, whether two runtime files exist, the header of blue-screen dumps when readable).

  /* Fixes you can undo (only these, only in your own part of the registry, HKCU):
   * for one game, in AppCompatFlags\Layers (one word added to that game's line):
   *   fso    fullscreen optimizations off (DISABLEDXMAXIMIZEDWINDOWEDMODE)     admin  run as administrator (RUNASADMIN)
   *   dpi    the game does its own high-DPI scaling (HIGHDPIAWARE)             win8 / win7  compatibility mode (WIN8RTM / WIN7RTM)
   * for one game, in DirectX\UserGpuPreferences (one setting in that game's line):
   *   gpu    high-performance graphics card (GpuPreference=2)                  autohdr  Auto HDR off (AutoHDREnable=0)
   *   winopt optimizations for windowed games off (SwapEffectUpgradeEnable=0)
   * for every game:
   *   dvr      Game Bar's background recording off (GameConfigStore: GameDVR_Enabled = 0)
   *   gamebar  Game Bar's captures off (CurrentVersion\GameDVR: AppCaptureEnabled = 0)
   *   xboxbtn  the controller's Xbox button no longer opens Game Bar (GameBar: UseNexusForGameBarEnabled = 0)
   *   gamemode Game Mode off (GameBar: AutoGameModeEnabled = 0)
   *   vrr      variable refresh rate for windowed games off (UserGpuPreferences\DirectXUserGlobalSettings: VRROptimizeEnable=0)
   *   power    Windows' High performance power plan in use (undo: the plan that was in use before); done by the app
   *            itself with Windows' own powercfg tool, not here
   * mode get: how it is now; on: change it and answer what was there before; undo: put back what was there before.
   * A game's line can hold several of these: turning one on or undoing it changes only its own word or setting. */
  static object RegFix(string fix, string exe, string mode, string prevExists, string prevValue) {
    const string LAYERS = @"Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers", GPUPREF = @"Software\Microsoft\DirectX\UserGpuPreferences", GAMEBAR = @"Software\Microsoft\GameBar";
    string kind, key, name = exe, token = ""; bool perGame = true;
    switch (fix) {
      case "fso": kind = "layer"; key = LAYERS; token = "DISABLEDXMAXIMIZEDWINDOWEDMODE"; break;
      case "admin": kind = "layer"; key = LAYERS; token = "RUNASADMIN"; break;
      case "dpi": kind = "layer"; key = LAYERS; token = "HIGHDPIAWARE"; break;
      case "win8": kind = "layer"; key = LAYERS; token = "WIN8RTM"; break;
      case "win7": kind = "layer"; key = LAYERS; token = "WIN7RTM"; break;
      case "gpu": kind = "kv"; key = GPUPREF; token = "GpuPreference=2"; break;
      case "autohdr": kind = "kv"; key = GPUPREF; token = "AutoHDREnable=0"; break;
      case "winopt": kind = "kv"; key = GPUPREF; token = "SwapEffectUpgradeEnable=0"; break;
      case "vrr": kind = "kv"; key = GPUPREF; token = "VRROptimizeEnable=0"; name = "DirectXUserGlobalSettings"; perGame = false; break;
      case "dvr": kind = "dword"; key = @"System\GameConfigStore"; name = "GameDVR_Enabled"; perGame = false; break;
      case "gamebar": kind = "dword"; key = @"Software\Microsoft\Windows\CurrentVersion\GameDVR"; name = "AppCaptureEnabled"; perGame = false; break;
      case "xboxbtn": kind = "dword"; key = GAMEBAR; name = "UseNexusForGameBarEnabled"; perGame = false; break;
      case "gamemode": kind = "dword"; key = GAMEBAR; name = "AutoGameModeEnabled"; perGame = false; break;
      default: return D("ok", false, "error", "unknown fix");
    }
    if (perGame && (string.IsNullOrEmpty(exe) || !exe.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) || (mode != "undo" && !File.Exists(exe)))) return D("ok", false, "error", "The game's program isn't there any more.");
    string kvKey = kind == "kv" ? token.Substring(0, token.IndexOf('=')) : "", kvWant = kind == "kv" ? token.Substring(token.IndexOf('=') + 1) : "";
    var RX = System.Text.RegularExpressions.RegexOptions.IgnoreCase;
    Func<string, string> kvOf = (t) => { var m = System.Text.RegularExpressions.Regex.Match(t ?? "", @"(?:^|;)\s*" + kvKey + @"\s*=\s*(\d+)", RX); return m.Success ? m.Groups[1].Value : ""; };
    Func<string, string> kvCut = (t) => System.Text.RegularExpressions.Regex.Replace(t ?? "", @"(^|;)\s*" + kvKey + @"\s*=\s*\d+\s*;?", "$1", RX).Trim();
    Func<string, bool> hasWord = (t) => System.Text.RegularExpressions.Regex.IsMatch(t ?? "", @"(^|\s)" + token + @"(\s|$)", RX);
    Func<string, string> cutWord = (t) => System.Text.RegularExpressions.Regex.Replace(System.Text.RegularExpressions.Regex.Replace(t ?? "", @"(^|\s)" + token + @"(?=\s|$)", "$1", RX), @"\s+", " ").Trim();
    try {
      using (var k = Registry.CurrentUser.CreateSubKey(key)) {
        object cur = k.GetValue(name);
        string curS = cur == null ? "" : Convert.ToString(cur);
        Func<bool> isOn = () => { object v = k.GetValue(name); string t = v == null ? "" : Convert.ToString(v);
          return kind == "layer" ? hasWord(t) : kind == "kv" ? kvOf(t) == kvWant : (v != null && Convert.ToInt64(v) == 0); };
        if (mode == "get") return D("ok", true, "on", isOn(), "exists", cur != null, "value", curS);
        if (mode == "on") {
          if (isOn()) return D("ok", true, "on", true, "same", true);
          if (kind == "layer") { string t = curS.Trim(); if (t.Length == 0) t = "~"; else if (!t.StartsWith("~")) t = "~ " + t; k.SetValue(name, t + " " + token, RegistryValueKind.String); }
          else if (kind == "kv") { string rest = kvCut(curS); k.SetValue(name, token + ";" + rest, RegistryValueKind.String); }
          else k.SetValue(name, 0, RegistryValueKind.DWord);
          return D("ok", true, "on", isOn(), "prevExists", cur != null, "prevValue", curS);
        }
        if (mode == "undo") {
          // only this fix's own word or setting goes back to what it was (prevValue is the line as it was before the fix)
          if (kind == "layer") {
            if (hasWord(prevValue)) return D("ok", true, "on", isOn());          // it was already there before: nothing of ours to take out
            string t = cutWord(curS);
            if (t == "" || t == "~") { if (cur != null) k.DeleteValue(name, false); } else k.SetValue(name, t, RegistryValueKind.String);
          } else if (kind == "kv") {
            string was = kvOf(prevValue), t = kvCut(curS);
            if (was != "") t = kvKey + "=" + was + ";" + t;
            if (t == "") { if (cur != null) k.DeleteValue(name, false); } else k.SetValue(name, t, RegistryValueKind.String);
          } else {
            int n; if (prevExists != "1" || !int.TryParse(prevValue, out n)) { if (cur != null) k.DeleteValue(name, false); } else k.SetValue(name, n, RegistryValueKind.DWord);
          }
          return D("ok", true, "on", isOn());
        }
      }
    } catch (Exception e) { return D("ok", false, "error", e.Message); }
    return D("ok", false, "error", "unknown mode");
  }
  static object RegV(RegistryKey root, string path, string name) { try { using (var k = root.OpenSubKey(path)) return k == null ? null : k.GetValue(name); } catch { return null; } }
  static Dictionary<string, object> GameCheck() {
    var o = new Dictionary<string, object>();
    string sys = Environment.GetEnvironmentVariable("SystemRoot") ?? @"C:\Windows";
    // Microsoft Visual C++ 2015-2022 runtimes (64-bit and 32-bit): almost every game needs one of them
    foreach (var a in new[] { new[] { "x64", @"SOFTWARE\Microsoft\VisualStudio\14.0\VC\Runtimes\x64" }, new[] { "x86", @"SOFTWARE\WOW6432Node\Microsoft\VisualStudio\14.0\VC\Runtimes\x86" } }) {
      object inst = RegV(Registry.LocalMachine, a[1], "Installed"), ver = RegV(Registry.LocalMachine, a[1], "Version");
      o["vc_" + a[0]] = inst != null && Convert.ToInt32(inst) == 1 ? (object)Convert.ToString(ver ?? "installed").TrimStart('v') : "";
    }
    // the old DirectX 9-11 extra files (DirectX End-User Runtime), which older games need besides Windows' own DirectX
    o["dx9"] = File.Exists(Path.Combine(sys, "SysWOW64", "d3dx9_43.dll")) || File.Exists(Path.Combine(sys, "System32", "d3dx9_43.dll"));
    // the graphics driver's time-out (TDR) and hardware-accelerated GPU scheduling
    const string gd = @"SYSTEM\CurrentControlSet\Control\GraphicsDrivers";
    o["tdrDelay"] = RegV(Registry.LocalMachine, gd, "TdrDelay"); o["tdrLevel"] = RegV(Registry.LocalMachine, gd, "TdrLevel"); o["hags"] = RegV(Registry.LocalMachine, gd, "HwSchMode");
    // Core isolation → Memory integrity
    o["hvci"] = RegV(Registry.LocalMachine, @"SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity", "Enabled");
    // Game Mode and Xbox Game Bar's background recording
    o["gameMode"] = RegV(Registry.CurrentUser, @"Software\Microsoft\GameBar", "AutoGameModeEnabled");
    o["bgRecord"] = RegV(Registry.CurrentUser, @"Software\Microsoft\Windows\CurrentVersion\GameDVR", "HistoricalCaptureEnabled");
    // blue-screen dumps: the stop code of each (from the dump's own header; Windows may keep them readable only by administrators)
    var bsods = new List<object>();
    try {
      var dir = new DirectoryInfo(Path.Combine(sys, "Minidump"));
      if (dir.Exists) foreach (var f in dir.GetFiles("*.dmp").OrderByDescending(x => x.LastWriteTime).Take(10)) {
        var one = D("when", f.LastWriteTime.ToString("yyyy-MM-dd HH:mm"));
        try { using (var fs = new FileStream(f.FullName, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete)) using (var br = new BinaryReader(fs)) {
          uint sig = br.ReadUInt32(), valid = br.ReadUInt32();
          if (sig == 0x45474150 && valid == 0x34365544) { fs.Position = 0x38; uint code = br.ReadUInt32(); br.ReadUInt32(); var ps = new List<object>(); for (int i = 0; i < 4; i++) ps.Add("0x" + br.ReadUInt64().ToString("X")); one["code"] = (long)code; one["params"] = ps; }       // PAGEDU64
          else if (sig == 0x45474150 && valid == 0x504D5544) { fs.Position = 0x20; uint code = br.ReadUInt32(); one["code"] = (long)code; }                              // PAGEDUMP (32-bit)
        } } catch (UnauthorizedAccessException) { one["locked"] = true; } catch { }
        bsods.Add(one);
      }
    } catch { }
    o["bsodDumps"] = bsods;
    // what changed on this PC lately (to put next to when crashes started): programs and drivers installed (their
    // uninstall entries' install date) and Windows updates, the last 60 days
    var since = DateTime.Now.AddDays(-60); var progs = new List<object>();
    foreach (var root in new[] { Registry.LocalMachine, Registry.CurrentUser })
      foreach (var path in new[] { @"SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall", @"SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall" }) {
        try { using (var k = root.OpenSubKey(path)) { if (k == null) continue; foreach (var sub in k.GetSubKeyNames()) { try { using (var e = k.OpenSubKey(sub)) {
          string name = Convert.ToString(e.GetValue("DisplayName") ?? ""), d = Convert.ToString(e.GetValue("InstallDate") ?? ""); DateTime when;
          if (name.Length == 0 || Convert.ToInt32(e.GetValue("SystemComponent") ?? 0) == 1) continue;
          if (DateTime.TryParseExact(d, "yyyyMMdd", System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out when) && when >= since)
            progs.Add(D("name", name, "version", Convert.ToString(e.GetValue("DisplayVersion") ?? ""), "date", when.ToString("yyyy-MM-dd")));
        } } catch { } } } } catch { }
      }
    o["installed"] = progs;
    var fixes = new List<object>();
    foreach (var h in Wmi(@"\\.\root\cimv2", "SELECT HotFixID, InstalledOn FROM Win32_QuickFixEngineering")) {
      DateTime d; string t = PS_(h, "InstalledOn");
      if (DateTime.TryParseExact(t, new[] { "M/d/yyyy", "MM/dd/yyyy", "yyyyMMdd", "yyyy-MM-dd" }, System.Globalization.CultureInfo.InvariantCulture, System.Globalization.DateTimeStyles.None, out d) && d >= since) fixes.Add(D("id", PS_(h, "HotFixID"), "date", d.ToString("yyyy-MM-dd")));
    }
    o["updates"] = fixes;
    return o;
  }

  // the network card in use (the fastest one that's connected, else the first), its power-saving settings, and what the
  // System log says about it between two times, plus its link drops and resets over the last 7 days
  static readonly System.Text.RegularExpressions.Regex NETPROV = new System.Text.RegularExpressions.Regex("e1[a-z]*express|e2f|e1i|rt6[0-9]+|rtl|realtek|intel|netwtw|netwlv|ndis|tcpip|dhcp|wlan|mlx|aqnic|aqtion|marvell|b57|killer|netadaptercx|ixgbe|igc|i225|i226|mediatek|qualcomm", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
  static readonly System.Text.RegularExpressions.Regex NETKEY = new System.Text.RegularExpressions.Regex("EEE|Green|PowerSav|SavePower|PowerDown|SelectiveSuspend|ULP|GigaLite|AutoDisableGigabit|SpeedDuplex|FlowControl|Roam|WakeOn|InterruptModeration", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
  static readonly System.Text.RegularExpressions.Regex NETNAME = new System.Text.RegularExpressions.Regex("Energy|EEE|Green|Power Sav|Saving|Idle|Gigabit Lite|Speed|Duplex|Flow Control|Roaming|Wake on|Interrupt Moderation|Selective Suspend", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
  static readonly int[] NETIDS = { 27, 32, 4202, 10400, 10317 };
  static readonly System.Text.RegularExpressions.Regex NETDOWN = new System.Text.RegularExpressions.Regex("disconnect|link (is )?down", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
  static readonly System.Text.RegularExpressions.Regex NETMSG = new System.Text.RegularExpressions.Regex("network link|link (is )?(down|disconnected)|disconnected from the network|has begun resetting", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
  static string Speed(object bps) {
    double b; try { b = Convert.ToDouble(bps); } catch { return ""; }
    if (b <= 0 || b > 1e13) return "";
    return b >= 1e9 ? (b / 1e9).ToString("0.#", System.Globalization.CultureInfo.InvariantCulture) + " Gbps" : (b / 1e6).ToString("0", System.Globalization.CultureInfo.InvariantCulture) + " Mbps";
  }
  static string[] Strs(object v) { var a = v as Array; return a == null ? (v == null ? new string[0] : new[] { Convert.ToString(v) }) : a.Cast<object>().Select(x => Convert.ToString(x)).ToArray(); }
  static Dictionary<string, object> NetDiag(long fromMs, long toMs) {
    var o = new Dictionary<string, object>();
    const string NS = @"\\.\root\StandardCimv2";
    var ads = Wmi(NS, "SELECT Name, InterfaceDescription, Speed, DriverVersionString, DriverDate, DriverProvider, NdisPhysicalMedium, InterfaceOperationalStatus, InterfaceIndex, HardwareInterface, ConnectorPresent FROM MSFT_NetAdapter")
      .Where(a => Convert.ToBoolean(P(a, "HardwareInterface") ?? false) || Convert.ToBoolean(P(a, "ConnectorPresent") ?? false)).ToList();
    var up = ads.Where(a => Convert.ToInt32(P(a, "InterfaceOperationalStatus") ?? 0) == 1).OrderByDescending(a => Convert.ToDouble(P(a, "Speed") ?? 0)).FirstOrDefault()
          ?? ads.OrderBy(a => Convert.ToInt64(P(a, "InterfaceIndex") ?? 0)).FirstOrDefault();
    if (up != null) {
      string name = PS_(up, "Name"), desc = PS_(up, "InterfaceDescription");
      o["adapter"] = D("name", name, "desc", desc, "speed", Speed(P(up, "Speed")), "driver", PS_(up, "DriverVersionString"), "date", PS_(up, "DriverDate"), "provider", PS_(up, "DriverProvider"),
        "wifi", Convert.ToInt32(P(up, "NdisPhysicalMedium") ?? 0) == 9 || System.Text.RegularExpressions.Regex.IsMatch(desc, @"Wi-?Fi|Wireless|802\.11", System.Text.RegularExpressions.RegexOptions.IgnoreCase));
      o["settings"] = Wmi(NS, "SELECT Name, DisplayName, DisplayValue, RegistryKeyword, RegistryValue, ValidDisplayValues, ValidRegistryValues FROM MSFT_NetAdapterAdvancedPropertySettingData")
        .Where(x => PS_(x, "Name") == name && (NETKEY.IsMatch(PS_(x, "RegistryKeyword")) || NETNAME.IsMatch(PS_(x, "DisplayName"))))
        .Select(x => (object)D("n", PS_(x, "DisplayName"), "v", PS_(x, "DisplayValue"), "k", PS_(x, "RegistryKeyword"), "rv", Strs(P(x, "RegistryValue")).FirstOrDefault() ?? "",
          "vals", Strs(P(x, "ValidDisplayValues")), "rvals", Strs(P(x, "ValidRegistryValues")))).ToList();
      var pm = Wmi(NS, "SELECT Name, AllowComputerToTurnOffDevice FROM MSFT_NetAdapterPowerManagementSettingData").FirstOrDefault(x => PS_(x, "Name") == name);
      if (pm != null) { object v = P(pm, "AllowComputerToTurnOffDevice"); o["allowOff"] = v == null ? "" : Convert.ToInt32(v) == 2 ? "Enabled" : Convert.ToInt32(v) == 1 ? "Disabled" : "Unsupported"; }
    }
    o["events"] = SysEvents(fromMs, toMs, 400, true).Take(25).ToList();
    var wk = SysEvents(Now() - 7L * 86400000, Now(), 500, false);
    Func<object, int> eid = e => (int)((Dictionary<string, object>)e)["id"];
    Func<object, string> emsg = e => (string)((Dictionary<string, object>)e)["m"];
    o["week"] = D("down", wk.Count(e => eid(e) == 27 || eid(e) == 32 || eid(e) == 4202 || NETDOWN.IsMatch(emsg(e))),
                  "resets", wk.Count(e => eid(e) == 10400 || eid(e) == 10317 || emsg(e).IndexOf("resetting", StringComparison.OrdinalIgnoreCase) >= 0), "all", wk.Count);
    return o;
  }
  // System log events from the network card's drivers (or the link / reset event IDs), newest first
  static List<object> SysEvents(long fromMs, long toMs, int max, bool anyId) {
    var outp = new List<object>();
    string f = Epoch.AddMilliseconds(fromMs).ToString("yyyy-MM-ddTHH:mm:ss.000Z"), t = Epoch.AddMilliseconds(toMs).ToString("yyyy-MM-ddTHH:mm:ss.999Z");
    string ids = anyId ? "" : "(" + string.Join(" or ", new[] { 27, 32, 10400, 10317, 4202, 7021 }.Select(i => "EventID=" + i)) + ") and ";
    string q = "*[System[" + ids + "TimeCreated[@SystemTime>='" + f + "' and @SystemTime<='" + t + "']]]";
    try {
      using (var rd = new EventLogReader(new EventLogQuery("System", PathType.LogName, q) { ReverseDirection = true })) {
        for (int n = 0; n < max; n++) {
          EventRecord ev; try { ev = rd.ReadEvent(); } catch { break; }
          if (ev == null) break;
          using (ev) {
            string prov = ev.ProviderName ?? "";
            string msg = ""; try { msg = System.Text.RegularExpressions.Regex.Replace(ev.FormatDescription() ?? "", @"\s+", " "); } catch { }
            if (!NETPROV.IsMatch(prov) && !(anyId && (NETIDS.Contains(ev.Id) || NETMSG.IsMatch(msg)))) continue;
            outp.Add(D("t", ev.TimeCreated.HasValue ? ToMs(ev.TimeCreated.Value.ToUniversalTime()) : 0, "p", prov, "id", ev.Id, "m", Clip(msg, 1200)));
          }
        }
      }
    } catch { }
    return outp;
  }
  static XmlNode Child(XmlNode n, string local) { foreach (XmlNode c in n.ChildNodes) if (c.LocalName == local) return c; return null; }
  static string Clip(string s, int max) { if (s == null) return ""; return s.Length > max ? s.Substring(0, max) + "…" : s; }

  // ------------------------------------------------------------------ files the game (or Windows) wrote during the session
  static readonly HashSet<string> LOG_EXT = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { ".log", ".txt", ".dmp", ".mdmp", ".hdmp", ".crash", ".rpt", ".wer", ".err", ".out", ".trace", ".xml", ".json", ".ips", ".stacktrace", ".runtimexml", ".runtime-xml" };
  static readonly string[] LOG_WORDS = { "log", "crash", "error", "dump", "report", "trace", "output", "player", "exception", "debug", "stderr", "stdout", "diagnos", "fatal" };
  static readonly string[] SKIP_DIRS = { "node_modules", "\\cache", "shadercache", "shader_cache", "pipelinecaches", "\\webcache", "\\gpucache", "code cache", "\\temp\\", "\\assets", "\\content\\paks", "\\movies", "\\__pycache__", "\\.git", "\\workshop\\", "\\screenshots", "\\replays", "\\savegames", "\\saves\\" };
  static void ScanDir(string dir, int depth, int maxDepth, long fromMs, long toMs, string[] tokens, bool needToken, string kind, List<object> found, Stopwatch sw, int budgetMs, ref int dirs) {
    if (found.Count >= 400 || sw.ElapsedMilliseconds > budgetMs || dirs > 60000) return;
    dirs++;
    string low = dir.ToLowerInvariant() + "\\";
    bool inToken = !needToken || tokens.Any(t => low.Contains(t));
    try {
      foreach (string f in Directory.GetFiles(dir)) {
        string ext = Path.GetExtension(f); if (!LOG_EXT.Contains(ext)) continue;
        string nameLow = Path.GetFileName(f).ToLowerInvariant();
        bool dumpy = ext.Equals(".dmp", StringComparison.OrdinalIgnoreCase) || ext.Equals(".mdmp", StringComparison.OrdinalIgnoreCase) || ext.Equals(".hdmp", StringComparison.OrdinalIgnoreCase) || ext.Equals(".wer", StringComparison.OrdinalIgnoreCase) || ext.Equals(".crash", StringComparison.OrdinalIgnoreCase);
        if (!inToken && !tokens.Any(t => nameLow.Contains(t))) continue;
        if (!dumpy && !ext.Equals(".log", StringComparison.OrdinalIgnoreCase) && !LOG_WORDS.Any(wd => nameLow.Contains(wd) || low.Contains("\\" + wd)) ) continue;
        FileInfo fi; try { fi = new FileInfo(f); } catch { continue; }
        long m = ToMs(fi.LastWriteTimeUtc); if (m < fromMs || m > toMs) continue;
        if (fi.Length == 0) continue;
        found.Add(D("path", f, "size", fi.Length, "mtime", m, "kind", dumpy ? (kind == "game" ? "game-dump" : "dump") : kind == "game" ? "game-log" : "log"));
        if (found.Count >= 400) return;
      }
      if (depth >= maxDepth) return;
      foreach (string sub in Directory.GetDirectories(dir)) {
        string sl = sub.ToLowerInvariant();
        if (SKIP_DIRS.Any(s => (sl + "\\").Contains(s))) continue;
        try { if ((File.GetAttributes(sub) & FileAttributes.ReparsePoint) != 0) continue; } catch { continue; }
        ScanDir(sub, depth + 1, maxDepth, fromMs, toMs, tokens, needToken, kind, found, sw, budgetMs, ref dirs);
      }
    } catch { }
  }
  /// roots: [{path, depth, needToken, kind}]  tokens: lower-case words that tie a folder or file to this game
  static object Scan(object[] roots, string[] tokens, long fromMs, long toMs) {
    var found = new List<object>(); var sw = Stopwatch.StartNew(); int dirs = 0;
    foreach (object r in roots) {
      var d = r as Dictionary<string, object>; if (d == null) continue;
      string path = Environment.ExpandEnvironmentVariables(Convert.ToString(d["path"])); if (!Directory.Exists(path)) continue;
      ScanDir(path.TrimEnd('\\'), 0, Convert.ToInt32(d["depth"]), fromMs, toMs, tokens, Convert.ToBoolean(d["needToken"]), Convert.ToString(d["kind"]), found, sw, 20000, ref dirs);
    }
    return D("files", found, "dirs", dirs, "ms", sw.ElapsedMilliseconds);
  }
  /// Copies the found files into the report's folder. Text files over tailBytes keep their beginning and their end.
  static object CopyFiles(object[] files, string dest, long maxBytes, long tailBytes) {
    Directory.CreateDirectory(dest); var done = new List<object>(); var used = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
    foreach (object fo in files) {
      var d = fo as Dictionary<string, object>; if (d == null) continue;
      string src = Convert.ToString(d["path"]), name = Path.GetFileName(src);
      try {
        var fi = new FileInfo(src); if (!fi.Exists) continue;
        string ext = fi.Extension.ToLowerInvariant(); bool binary = ext == ".dmp" || ext == ".mdmp" || ext == ".hdmp";
        if (binary && fi.Length > maxBytes) { done.Add(D("orig", src, "name", "", "size", fi.Length, "skipped", "too big to copy (" + (fi.Length / 1048576) + " MB): left where it is")); continue; }
        string target = name; int i = 2; while (used.Contains(target)) target = Path.GetFileNameWithoutExtension(name) + " (" + (i++) + ")" + Path.GetExtension(name);
        used.Add(target); string full = Path.Combine(dest, target); bool cut = false;
        using (var inp = new FileStream(src, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
        using (var outp = new FileStream(full, FileMode.Create, FileAccess.Write)) {
          if (!binary && fi.Length > tailBytes) {
            cut = true; long head = Math.Min(200000, tailBytes / 5);
            Pump(inp, outp, head);
            byte[] note = Encoding.UTF8.GetBytes("\r\n\r\n[... aGoldenDiagnose left out the middle of this file (" + ((fi.Length - tailBytes) / 1024) + " KB) ...]\r\n\r\n"); outp.Write(note, 0, note.Length);
            inp.Seek(-(tailBytes - head), SeekOrigin.End); Pump(inp, outp, tailBytes - head);
          } else Pump(inp, outp, long.MaxValue);
        }
        try { File.SetLastWriteTimeUtc(full, fi.LastWriteTimeUtc); } catch { }
        done.Add(D("orig", src, "name", target, "size", fi.Length, "mtime", ToMs(fi.LastWriteTimeUtc), "cut", cut, "kind", d.ContainsKey("kind") ? d["kind"] : "log"));
      } catch (Exception e) { done.Add(D("orig", src, "name", "", "size", 0, "skipped", "couldn't be read: " + e.Message)); }
    }
    return done;
  }
  static void Pump(Stream a, Stream b, long max) { var buf = new byte[81920]; long left = max; int n; while (left > 0 && (n = a.Read(buf, 0, (int)Math.Min(buf.Length, left))) > 0) { b.Write(buf, 0, n); left -= n; } }

  // ------------------------------------------------------------------ crash dumps: what kind of error, and inside which file
  public static Dictionary<string, object> Dump(string path) {
    using (var fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete))
    using (var br = new BinaryReader(fs)) {
      if (fs.Length < 32 || br.ReadUInt32() != 0x504D444D) return D("ok", false, "error", "not a Windows crash dump");
      br.ReadUInt32(); uint count = br.ReadUInt32(), dirRva = br.ReadUInt32();
      ulong exAddr = 0; uint exCode = 0; bool hasEx = false; uint modRva = 0; var prm = new List<string>();
      for (uint i = 0; i < count && i < 200; i++) {
        fs.Position = dirRva + i * 12; uint type = br.ReadUInt32(); br.ReadUInt32(); uint rva = br.ReadUInt32();
        if (type == 6) { fs.Position = rva + 8; exCode = br.ReadUInt32(); br.ReadUInt32(); br.ReadUInt64(); exAddr = br.ReadUInt64(); uint np = br.ReadUInt32(); br.ReadUInt32(); for (uint k = 0; k < np && k < 4; k++) prm.Add("0x" + br.ReadUInt64().ToString("X")); hasEx = true; }
        else if (type == 4) modRva = rva;
      }
      string module = "", modulePath = ""; ulong offset = 0; var mods = new List<string>();
      if (modRva != 0) {
        fs.Position = modRva; uint n = br.ReadUInt32();
        for (uint i = 0; i < n && i < 2000; i++) {
          fs.Position = modRva + 4 + i * 108; ulong b = br.ReadUInt64(); uint size = br.ReadUInt32(); br.ReadUInt32(); br.ReadUInt32(); uint nameRva = br.ReadUInt32();
          long keep = fs.Position; fs.Position = nameRva; uint len = br.ReadUInt32(); string name = len > 0 && len < 4000 ? Encoding.Unicode.GetString(br.ReadBytes((int)len)) : ""; fs.Position = keep;
          mods.Add(Leaf(name));
          if (hasEx && exAddr >= b && exAddr < b + size) { modulePath = name; module = Leaf(name); offset = exAddr - b; }
        }
      }
      return D("ok", true, "hasException", hasEx, "code", (long)exCode, "codeHex", "0x" + exCode.ToString("X8"), "address", "0x" + exAddr.ToString("X"), "module", module, "modulePath", modulePath, "offset", "0x" + offset.ToString("X"), "params", prm, "modules", mods, "size", fs.Length);
    }
  }

  static string Leaf(string p) { int i = Math.Max(p.LastIndexOf('\\'), p.LastIndexOf('/')); return i >= 0 ? p.Substring(i + 1) : p; }

  // ------------------------------------------------------------------ the PC
  static object Reg(RegistryKey root, string path, string name) { try { using (var k = root.OpenSubKey(path)) return k == null ? null : k.GetValue(name); } catch { return null; } }
  static object SysInfo() {
    var ms = new W.MEMSTAT(); ms.dwLength = (uint)Marshal.SizeOf(typeof(W.MEMSTAT)); W.GlobalMemoryStatusEx(ref ms);
    var gpus = new List<object>();
    try {
      using (var cls = Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}")) {
        if (cls != null) foreach (string sub in cls.GetSubKeyNames()) {
          if (sub.Length != 4) continue;
          try { using (var k = cls.OpenSubKey(sub)) {
            string desc = Convert.ToString(k.GetValue("DriverDesc") ?? ""); if (desc.Length == 0) continue;
            object q = k.GetValue("HardwareInformation.qwMemorySize"); double vram = 0; try { if (q != null) vram = Math.Round(Convert.ToDouble(q) / 1048576.0); } catch { }
            gpus.Add(D("name", desc, "driver", Convert.ToString(k.GetValue("DriverVersion") ?? ""), "driverDate", Convert.ToString(k.GetValue("DriverDate") ?? ""), "vramMB", vram, "provider", Convert.ToString(k.GetValue("ProviderName") ?? "")));
          } } catch { }
        }
      }
    } catch { }
    var disks = new List<object>();
    try { foreach (var d in DriveInfo.GetDrives()) { if (d.DriveType != DriveType.Fixed || !d.IsReady) continue; disks.Add(D("name", d.Name, "freeGB", Math.Round(d.AvailableFreeSpace / 1073741824.0, 1), "totalGB", Math.Round(d.TotalSize / 1073741824.0, 1))); } } catch { }
    const string cv = @"SOFTWARE\Microsoft\Windows NT\CurrentVersion";
    int build = 0; int.TryParse(Convert.ToString(Reg(Registry.LocalMachine, cv, "CurrentBuild") ?? "0"), out build);
    string product = Convert.ToString(Reg(Registry.LocalMachine, cv, "ProductName") ?? "Windows"); if (build >= 22000) product = product.Replace("Windows 10", "Windows 11");
    return D("cpu", Convert.ToString(Reg(Registry.LocalMachine, @"HARDWARE\DESCRIPTION\System\CentralProcessor\0", "ProcessorNameString") ?? "").Trim(), "threads", Environment.ProcessorCount,
      "ramMB", Math.Round(ms.ullTotalPhys / 1048576.0), "commitLimitMB", Math.Round(ms.ullTotalPageFile / 1048576.0), "pagefileMB", Math.Round((ms.ullTotalPageFile - (double)ms.ullTotalPhys) / 1048576.0),
      "os", product, "osVersion", Convert.ToString(Reg(Registry.LocalMachine, cv, "DisplayVersion") ?? ""), "osBuild", build + "." + Convert.ToString(Reg(Registry.LocalMachine, cv, "UBR") ?? ""),
      "gpus", gpus, "disks", disks, "screen", W.GetSystemMetrics(0) + " x " + W.GetSystemMetrics(1), "uptimeMin", Math.Round(W.GetTickCount64() / 60000.0),
      "board", Convert.ToString(Reg(Registry.LocalMachine, @"HARDWARE\DESCRIPTION\System\BIOS", "BaseBoardProduct") ?? ""), "bios", Convert.ToString(Reg(Registry.LocalMachine, @"HARDWARE\DESCRIPTION\System\BIOS", "BIOSVersion") ?? ""));
  }
  static object Modules(int pid) {       // the DLLs loaded in the game (overlays and mods show up here); Windows refuses for protected games
    IntPtr h = W.OpenProcess(W.QUERY_INFO | W.VM_READ, false, pid); if (h == IntPtr.Zero) return D("ok", false, "error", "Windows doesn't allow looking inside this game (it is protected).");
    try {
      var mods = new IntPtr[2048]; int need; if (!W.EnumProcessModulesEx(h, mods, mods.Length * IntPtr.Size, out need, 3)) return D("ok", false, "error", "the list couldn't be read");
      var list = new List<string>(); int n = Math.Min(mods.Length, need / IntPtr.Size);
      for (int i = 0; i < n; i++) { var sb = new StringBuilder(600); if (W.GetModuleFileNameExW(h, mods[i], sb, 600) > 0) list.Add(sb.ToString()); }
      return D("ok", true, "list", list);
    } finally { W.CloseHandle(h); }
  }
  static object VerInfo(string path) {
    try { var v = FileVersionInfo.GetVersionInfo(path); var fi = new FileInfo(path);
      return D("ok", true, "product", v.ProductName ?? "", "company", v.CompanyName ?? "", "description", v.FileDescription ?? "", "version", v.ProductVersion ?? v.FileVersion ?? "", "fileVersion", v.FileVersion ?? "", "sizeMB", Math.Round(fi.Length / 1048576.0, 1), "modified", ToMs(fi.LastWriteTimeUtc));
    } catch (Exception e) { return D("ok", false, "error", e.Message); }
  }
  // Windows can save a small crash dump whenever a given program crashes (Windows Error Reporting "LocalDumps").
  const string LD = @"SOFTWARE\Microsoft\Windows\Windows Error Reporting\LocalDumps";
  // Only a plain program name ("Game.exe"), only "get" / "on" / "off", and for "on" a full folder path without quotes
  // or wildcards: anything else is refused before Windows is asked for anything.
  static readonly System.Text.RegularExpressions.Regex EXE_NAME = new System.Text.RegularExpressions.Regex(@"^[\w][\w .()+\[\]-]{0,120}\.exe$", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
  static bool GoodDir(string dir) {
    if (dir.Length < 4 || dir.Length > 400 || dir.IndexOfAny(new[] { '"', '*', '?', '<', '>', '|', '%', '\n', '\r' }) >= 0 || !Path.IsPathRooted(dir) || dir.Contains("..")) return false;
    try { return Path.GetFullPath(dir).Equals(dir.TrimEnd('\\'), StringComparison.OrdinalIgnoreCase) || Path.GetFullPath(dir).Equals(dir, StringComparison.OrdinalIgnoreCase); } catch { return false; }
  }
  static object LocalDumps(string exe, string mode, string dir) {
    if (!EXE_NAME.IsMatch(exe)) return D("ok", false, "error", "bad name");
    if (mode != "get" && mode != "on" && mode != "off") return D("ok", false, "error", "bad mode");
    if (mode == "on" && !GoodDir(dir)) return D("ok", false, "error", "bad folder");
    try {
      if (mode == "get") { using (var k = Registry.LocalMachine.OpenSubKey(LD + "\\" + exe)) return D("ok", true, "on", k != null, "dir", k == null ? "" : Convert.ToString(k.GetValue("DumpFolder") ?? "")); }
      if (mode == "on") { Directory.CreateDirectory(dir); using (var k = Registry.LocalMachine.CreateSubKey(LD + "\\" + exe)) { k.SetValue("DumpFolder", dir, RegistryValueKind.ExpandString); k.SetValue("DumpType", 1, RegistryValueKind.DWord); k.SetValue("DumpCount", 5, RegistryValueKind.DWord); } return D("ok", true, "on", true, "dir", dir); }
      using (var k = Registry.LocalMachine.OpenSubKey(LD, true)) { if (k != null) k.DeleteSubKeyTree(exe, false); }
      return D("ok", true, "on", false);
    } catch (UnauthorizedAccessException) { return D("ok", false, "needAdmin", true); }
    catch (System.Security.SecurityException) { return D("ok", false, "needAdmin", true); }
    catch (Exception e) { return D("ok", false, "error", e.Message); }
  }
  static object Elevated(string exe, string mode, string dir) {       // the same, after asking Windows for administrator rights
    try {
      if (!EXE_NAME.IsMatch(exe) || (mode != "on" && mode != "off") || (mode == "on" && !GoodDir(dir))) return D("ok", false, "error", "bad request");
      // the three parts were checked above (no quotes can be in them), so each is one argument, exactly as given
      var psi = new ProcessStartInfo(Process.GetCurrentProcess().MainModule.FileName, "--localdumps \"" + exe + "\" " + mode + " \"" + (mode == "on" ? dir.TrimEnd('\\') : "-") + "\"") { UseShellExecute = true, Verb = "runas", WindowStyle = ProcessWindowStyle.Hidden };
      using (var p = Process.Start(psi)) { p.WaitForExit(20000); return D("ok", p.ExitCode == 0, "on", mode == "on", "dir", dir); }
    } catch (Exception e) { return D("ok", false, "error", "Administrator rights were not given (" + e.Message + ")."); }
  }

  // ------------------------------------------------------------------ commands
  static string S(Dictionary<string, object> c, string k) { object v; return c.TryGetValue(k, out v) && v != null ? Convert.ToString(v) : ""; }
  static long L(Dictionary<string, object> c, string k, long def) { object v; if (!c.TryGetValue(k, out v) || v == null) return def; try { return Convert.ToInt64(v); } catch { return def; } }
  static object[] A(Dictionary<string, object> c, string k) { object v; if (!c.TryGetValue(k, out v) || v == null) return new object[0]; var al = v as System.Collections.ArrayList; if (al != null) return al.ToArray(); var oa = v as object[]; return oa ?? new object[0]; }

  static Dictionary<string, object> Handle(Dictionary<string, object> c) {
    string cmd = S(c, "cmd");
    switch (cmd) {
      case "hello": return D("ok", true, "version", 1, "pid", Process.GetCurrentProcess().Id);
      case "procs": return D("ok", true, "list", Procs(false));
      case "allprocs": return D("ok", true, "list", Snapshot().Select(e => e.szExeFile).Distinct(StringComparer.OrdinalIgnoreCase).ToList());
      case "watch":
        watchNames = new HashSet<string>(A(c, "names").Select(x => Convert.ToString(x)), StringComparer.OrdinalIgnoreCase);
        ignoreNames = new HashSet<string>(A(c, "ignore").Select(x => Convert.ToString(x)), StringComparer.OrdinalIgnoreCase);
        autoGames = L(c, "auto", 1) != 0; interval = (int)Math.Max(1000, Math.Min(10000, L(c, "interval", 2000)));
        lock (seen) seen.Clear();
        return D("ok", true);
      case "attach": { int pid = (int)L(c, "pid", 0); bool ok = Attach(pid, "picked"); if (ok) seen.Add(pid); return ok ? D("ok", true) : D("ok", false, "error", "Windows didn't allow watching that program (try running aGoldenDiagnose as administrator)."); }
      case "detach": Detach((int)L(c, "pid", 0)); return D("ok", true);
      case "events": return D("ok", true, "list", Events(L(c, "from", 0), L(c, "to", Now())));
      case "scan": return D("ok", true, "result", Scan(A(c, "roots"), A(c, "tokens").Select(x => Convert.ToString(x).ToLowerInvariant()).Where(x => x.Length >= 3).ToArray(), L(c, "from", 0), L(c, "to", Now())));
      case "copy": return D("ok", true, "files", CopyFiles(A(c, "files"), S(c, "dest"), L(c, "maxBytes", 300000000), L(c, "tailBytes", 4000000)));
      case "dump": try { return Dump(S(c, "path")); } catch (Exception e) { return D("ok", false, "error", e.Message); }
      case "sysinfo": return D("ok", true, "info", SysInfo());
      case "health": return D("ok", true, "data", Health());
      case "gamecheck": return D("ok", true, "data", GameCheck());
      case "netdiag": return D("ok", true, "data", NetDiag(L(c, "from", Now() - 1000), L(c, "to", Now())));
      case "pc": return D("ok", true, "pc", Pc(L(c, "top", 0) != 0, L(c, "mon", 0) != 0));
      case "temps": return (Dictionary<string, object>)Temps();
      case "net": return D("ok", true, "net", NetCheck(A(c, "hosts").Select(x => Convert.ToString(x)).ToList(), S(c, "name")));
      case "keepalive": { string ke = S(c, "exe"); bool on = L(c, "on", 0) != 0; if (on && !IsTheApp(ke)) return D("ok", false, "error", "keep alive only starts aGoldenDiagnose itself"); kaExe = ke; kaOn = on; return D("ok", true); }
      case "open": return OpenTool(S(c, "tool"));
      case "modules": return (Dictionary<string, object>)Modules((int)L(c, "pid", 0));
      case "verinfo": return (Dictionary<string, object>)VerInfo(S(c, "path"));
      case "regfix": return (Dictionary<string, object>)RegFix(S(c, "fix"), S(c, "exe"), S(c, "mode"), S(c, "prevExists"), S(c, "prevValue"));
      case "localdumps": { var r = (Dictionary<string, object>)LocalDumps(S(c, "exe"), S(c, "mode"), S(c, "dir")); if (r.ContainsKey("needAdmin") && L(c, "elevate", 0) != 0) r = (Dictionary<string, object>)Elevated(S(c, "exe"), S(c, "mode"), S(c, "dir")); return r; }
      case "zip": try { string outp = S(c, "out"); if (File.Exists(outp)) File.Delete(outp); ZipFile.CreateFromDirectory(S(c, "dir"), outp, CompressionLevel.Optimal, false); return D("ok", true, "size", new FileInfo(outp).Length); } catch (Exception e) { return D("ok", false, "error", e.Message); }
      default: return D("ok", false, "error", "unknown command");
    }
  }

  // ------------------------------------------------------------------ the whole PC (the PC tab), asked every few seconds
  static PerformanceCounter pcCpu; static int pcTick = 0; static long pcTopAt = 0;
  static readonly Dictionary<int, double> pcCpuPrev = new Dictionary<int, double>();
  // ---- readings a monitoring tool already publishes on this PC: MSI Afterburner's shared memory ("MAHMSharedMemory").
  // Read-only, and only when the switch for it is on: nothing is started, installed or sent. Used to fill a reading
  // Windows didn't give this app (a temperature, a load, video memory, power), never to replace one it did.
  static string Zs(byte[] b) { int n = Array.IndexOf(b, (byte)0); if (n < 0) n = b.Length; return Encoding.GetEncoding(1252).GetString(b, 0, n).Trim(); }          // Western code page: the degree sign of "°C" is not plain ASCII
  static Dictionary<string, object> Mahm() {
    try {
      using (var mm = System.IO.MemoryMappedFiles.MemoryMappedFile.OpenExisting("MAHMSharedMemory", System.IO.MemoryMappedFiles.MemoryMappedFileRights.Read))
      using (var v = mm.CreateViewAccessor(0, 0, System.IO.MemoryMappedFiles.MemoryMappedFileAccess.Read)) {
        if (v.Capacity < 32 || v.ReadUInt32(0) != 0x4D41484D) return null;          // "MAHM" (another value while the tool is closing)
        uint hdr = v.ReadUInt32(8), n = v.ReadUInt32(12), size = v.ReadUInt32(16);
        if (hdr < 32 || size < 1304 || n == 0 || n > 1024) return null;
        var b = new byte[260]; var names = new List<string>(); var units = new List<string>(); var vals = new List<double>();
        for (uint i = 0; i < n; i++) {
          long at = hdr + (long)i * size; if (at + size > v.Capacity) break;
          v.ReadArray(at, b, 0, 260); string name = Zs(b); v.ReadArray(at + 260, b, 0, 260); string unit = Zs(b);
          float val = v.ReadSingle(at + 1300);          // after the five 260-byte texts (name, units, their translations, format)
          if (name.Length == 0 || float.IsNaN(val) || float.IsInfinity(val) || val > 1e30f || val < -1e30f) continue;          // "no reading" is stored as the largest number
          names.Add(name); units.Add(unit); vals.Add(Math.Round((double)val, 2));
        }
        if (names.Count == 0) return null;
        // With two graphics cards (one built into the processor, one real) the tool numbers them GPU1, GPU2…: the main one is the card
        // with the most readings (fans, power, clocks), and between equals the one using the most video memory.
        var rx = new System.Text.RegularExpressions.Regex(@"^gpu(\d*) ", System.Text.RegularExpressions.RegexOptions.IgnoreCase);
        var count = new Dictionary<string, int>(); var mem = new Dictionary<string, double>();
        for (int i = 0; i < names.Count; i++) { var mt = rx.Match(names[i]); if (!mt.Success) continue; string g = mt.Groups[1].Value;
          count[g] = (count.ContainsKey(g) ? count[g] : 0) + 1; if (names[i].ToLowerInvariant().EndsWith(" memory usage") && units[i].ToLowerInvariant() == "mb") mem[g] = vals[i]; }
        string main = null; foreach (var g in count.Keys) if (main == null || count[g] > count[main] || (count[g] == count[main] && (mem.ContainsKey(g) ? mem[g] : 0) > (mem.ContainsKey(main) ? mem[main] : 0))) main = g;
        var o = new Dictionary<string, object>(); var all = new List<object>();          // "all": everything the tool shows, by its own names
        for (int i = 0; i < names.Count; i++) {
          if (all.Count < 300) all.Add(D("n", names[i], "u", units[i], "v", vals[i]));
          string nm = names[i].ToLowerInvariant(), un = units[i].ToLowerInvariant(), key = null; var mt = rx.Match(names[i]);
          if (mt.Success && mt.Groups[1].Value != main) continue;          // another card's reading: listed, never used for the tile
          string bare = mt.Success ? nm.Substring(mt.Length) : nm;
          if (mt.Success && bare == "temperature") key = "gpuTemp";
          else if (mt.Success && bare == "usage") key = "gpu";
          else if (bare == "memory usage" && un == "mb") key = "vramMB";
          else if (bare == "power" && un == "w") key = "gpuPower";
          else if (nm == "cpu temperature") key = "cpuTemp";
          else if (nm == "cpu usage") key = "cpu";
          if (key != null && !o.ContainsKey(key)) o[key] = Math.Round(vals[i], 1);
        }
        o["_all"] = all; o["_gpu"] = main == null ? "" : "GPU" + main; return o;
      }
    } catch { return null; }          // the tool isn't running (or it doesn't share its readings): nothing to read
  }
  [System.Runtime.InteropServices.DllImport("kernel32.dll")] static extern bool GetSystemTimes(out long idle, out long kernel, out long user);          // kernel time includes idle time
  static long stI, stK, stU;
  static object Pc(bool top, bool mon) {
    var ms = new W.MEMSTAT(); ms.dwLength = (uint)Marshal.SizeOf(typeof(W.MEMSTAT)); W.GlobalMemoryStatusEx(ref ms);
    double cpu = -1; try { if (pcCpu == null) { pcCpu = new PerformanceCounter("Processor", "% Processor Time", "_Total", true); pcCpu.NextValue(); } else cpu = Math.Round(pcCpu.NextValue(), 1); } catch { }
    // Windows' performance counters are broken on some PCs (the counter then throws every time and the tile never got a value):
    // the same number from the system's own clock of idle / busy time, which always works
    try { long i1, k1, u1; if (GetSystemTimes(out i1, out k1, out u1)) { long tot = (k1 - stK) + (u1 - stU), idle = i1 - stI; bool had = stK != 0;
      stI = i1; stK = k1; stU = u1; if (cpu < 0 && had && tot > 0) cpu = Math.Round(Math.Max(0, Math.Min(100, (tot - idle) * 100.0 / tot)), 1); } } catch { }
    bool busy; lock (watched) busy = watched.Count > 0;            // while a game is watched the sampler already keeps the graphics counters fresh
    double gUse = -1, gMem = -1;
    try { if (!busy) { if (pcTick % 4 == 0) GpuRefresh(); if (pcTick % 2 == 0) Smi(); } pcTick++; if (gpuOk) { gUse = GpuUse(-1); gMem = GpuMemMB(-1); } } catch { }
    double winCpu = cpu, winGUse = gUse, winGMem = gMem;          // Windows' own values, kept for the list of sources
    // Windows' own graphics counters don't answer on every PC: the driver's tool is the better source when it is there
    if (smiUse >= 0) gUse = Math.Round(smiUse); if (smiMem >= 0) gMem = Math.Round(smiMem);
    // gaps filled from a monitoring tool that is already running (only with its switch on); "monUsed" says which
    double gT = gpuTemp, gP = gpuPower, cT = -1; var monUsed = new List<object>(); string monSrc = ""; Dictionary<string, object> monAll = null;
    if (mon) { var m = Mahm(); if (m != null) { monSrc = "MSI Afterburner"; monAll = m;
      if (cpu < 0 && m.ContainsKey("cpu")) { cpu = (double)m["cpu"]; monUsed.Add("cpu"); }
      if (gUse < 0 && m.ContainsKey("gpu")) { gUse = Math.Round((double)m["gpu"]); monUsed.Add("gpu"); }
      if (gMem < 0 && m.ContainsKey("vramMB")) { gMem = Math.Round((double)m["vramMB"]); monUsed.Add("vramMB"); }
      if (gT < 0 && m.ContainsKey("gpuTemp")) { gT = (double)m["gpuTemp"]; monUsed.Add("gpuTemp"); }
      if (gP < 0 && m.ContainsKey("gpuPower")) { gP = Math.Round((double)m["gpuPower"]); monUsed.Add("gpuPower"); }
      if (m.ContainsKey("cpuTemp")) cT = (double)m["cpuTemp"];
    } }
    // where each reading shown on the PC tab comes from (the tab says it beside the value)
    string drv = "the graphics driver's own tool (nvidia-smi)";
    var src = new Dictionary<string, object>();
    if (cpu >= 0) src["cpu"] = "Windows"; if (gUse >= 0) src["gpu"] = smiUse >= 0 ? drv : "Windows"; if (gMem >= 0) src["vramMB"] = smiMem >= 0 ? drv : "Windows";
    if (gT >= 0) src["gpuTemp"] = drv; if (gP >= 0) src["gpuPower"] = drv;
    foreach (var k in monUsed) src[(string)k] = monSrc;
    // every source that has a value for a reading, with its value: the PC tab lists them and lets the user choose which one is shown
    var alt = new Dictionary<string, object>();
    Action<string, string, double> A = (k, from, v) => { if (v < 0) return; if (!alt.ContainsKey(k)) alt[k] = new List<object>(); ((List<object>)alt[k]).Add(D("s", from, "v", v)); };
    A("cpu", "Windows", winCpu); A("gpu", "Windows", winGUse); A("gpu", drv, smiUse >= 0 ? Math.Round(smiUse) : -1); A("vramMB", "Windows", winGMem); A("vramMB", drv, smiMem >= 0 ? Math.Round(smiMem) : -1);
    A("gpuTemp", drv, gpuTemp); A("gpuPower", drv, gpuPower);
    if (monAll != null) foreach (var kv in monAll) if (kv.Key[0] != '_') A(kv.Key, monSrc, (double)kv.Value);
    var drives = new List<object>();
    try { foreach (var d in DriveInfo.GetDrives()) { if (d.DriveType != DriveType.Fixed || !d.IsReady) continue; drives.Add(D("name", d.Name.TrimEnd('\\'), "label", d.VolumeLabel, "free", d.AvailableFreeSpace, "total", d.TotalSize)); } } catch { }
    var nets = new List<object>(); long rx = 0, tx = 0;
    try {
      foreach (var ni in NetworkInterface.GetAllNetworkInterfaces()) {
        if (ni.NetworkInterfaceType == NetworkInterfaceType.Loopback || ni.NetworkInterfaceType == NetworkInterfaceType.Tunnel) continue;
        string desc = ni.Description ?? ""; string dl = desc.ToLowerInvariant();
        if (dl.Contains("virtual") || dl.Contains("hyper-v") || dl.Contains("vmware") || dl.Contains("bluetooth") || dl.Contains("loopback") || dl.Contains("wi-fi direct")) continue;
        bool up = ni.OperationalStatus == OperationalStatus.Up; string ip = "", gw = "";
        try { var pr = ni.GetIPProperties(); foreach (var a in pr.UnicastAddresses) if (a.Address.AddressFamily == AddressFamily.InterNetwork) { ip = a.Address.ToString(); break; } foreach (var g in pr.GatewayAddresses) if (g.Address.AddressFamily == AddressFamily.InterNetwork && g.Address.ToString() != "0.0.0.0") { gw = g.Address.ToString(); break; } } catch { }
        if (up && gw.Length > 0) { try { var st = ni.GetIPv4Statistics(); rx += st.BytesReceived; tx += st.BytesSent; } catch { } }
        nets.Add(D("name", ni.Name, "desc", desc, "wifi", ni.NetworkInterfaceType == NetworkInterfaceType.Wireless80211, "up", up, "mbps", up && ni.Speed > 0 ? Math.Round(ni.Speed / 1e6) : 0, "ip", ip, "gateway", gw));
      }
    } catch { }
    var r = D("t", Now(), "cpu", cpu, "cores", Environment.ProcessorCount, "ramTotal", (double)ms.ullTotalPhys, "ramFree", (double)ms.ullAvailPhys, "commitTotal", (double)ms.ullTotalPageFile, "commitFree", (double)ms.ullAvailPageFile,
      "gpu", gUse, "vramMB", gMem, "vramTotalMB", smiMemTotal, "gpuFan", smiFan, "gpuName", smiName, "gpuTemp", gT, "gpuPower", gP, "monSrc", monSrc, "monUsed", monUsed, "src", src, "alt", alt, "monAll", monAll != null ? monAll["_all"] : new List<object>(), "monGpu", monAll != null ? monAll["_gpu"] : "", "monCpuTemp", cT, "drives", drives, "nets", nets, "rx", (double)rx, "tx", (double)tx, "upMs", (double)(Stopwatch.GetTimestamp() * 1000.0 / Stopwatch.Frequency));
    if (top) {
      long now = Now(); double dt = pcTopAt > 0 ? (now - pcTopAt) / 1000.0 : 0; pcTopAt = now;
      var rows = new List<Dictionary<string, object>>(); var seenPids = new HashSet<int>();
      foreach (var p in Process.GetProcesses()) {
        try {
          int pid = p.Id; if (pid <= 4) continue; seenPids.Add(pid);
          double cpuSec = -1; try { cpuSec = p.TotalProcessorTime.TotalSeconds; } catch { }
          double pc = 0; double prev; if (cpuSec >= 0 && dt > 0 && pcCpuPrev.TryGetValue(pid, out prev)) pc = Math.Max(0, Math.Round((cpuSec - prev) / dt / Environment.ProcessorCount * 100, 1));
          if (cpuSec >= 0) pcCpuPrev[pid] = cpuSec;
          rows.Add(D("name", p.ProcessName, "pid", pid, "cpu", pc, "mem", (double)p.WorkingSet64));
        } catch { } finally { try { p.Dispose(); } catch { } }
      }
      foreach (int gone in pcCpuPrev.Keys.Where(k => !seenPids.Contains(k)).ToList()) pcCpuPrev.Remove(gone);
      r["topCpu"] = rows.OrderByDescending(x => (double)x["cpu"]).Take(6).ToList();
      r["topMem"] = rows.OrderByDescending(x => (double)x["mem"]).Take(6).ToList();
      r["procs"] = rows.Count;
    }
    return r;
  }
  // ------------------------------------------------------------------ temperatures Windows gives without a driver
  // Each drive's own sensor (the storage "temperature" query, Windows 10 and later: no administrator rights needed for
  // NVMe and most SATA drives), and the motherboard's ACPI thermal zones (a performance counter; many desktops only
  // report a fixed value there). The processor's own sensor needs a driver, so it isn't read here.
  static class TW {
    [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)] public static extern IntPtr CreateFile(string name, uint access, uint share, IntPtr sec, uint disp, uint flags, IntPtr tmpl);
    [DllImport("kernel32.dll", SetLastError = true)] public static extern bool DeviceIoControl(IntPtr h, uint code, byte[] inBuf, int inSize, byte[] outBuf, int outSize, out int ret, IntPtr ov);
    [DllImport("kernel32.dll")] public static extern bool CloseHandle(IntPtr h);
  }
  static byte[] StorageQuery(IntPtr h, int property) {
    var q = new byte[12]; BitConverter.GetBytes(property).CopyTo(q, 0);      // PropertyId, QueryType 0 (standard)
    var o = new byte[4096]; int n;
    return TW.DeviceIoControl(h, 0x2D1400, q, q.Length, o, o.Length, out n, IntPtr.Zero) && n >= 8 ? o : null;
  }
  static string AsciiAt(byte[] b, int off) { if (off <= 0 || off >= b.Length) return ""; int e = off; while (e < b.Length && b[e] != 0) e++; return Encoding.ASCII.GetString(b, off, e - off).Trim(); }
  static object Temps() {
    var letters = new Dictionary<int, string>();
    try {
      foreach (var d in DriveInfo.GetDrives()) {
        if (d.DriveType != DriveType.Fixed) continue;
        IntPtr h = TW.CreateFile(@"\\.\" + d.Name.TrimEnd('\\'), 0, 3, IntPtr.Zero, 3, 0, IntPtr.Zero); if (h == new IntPtr(-1)) continue;
        try { var o = new byte[12]; int n; if (TW.DeviceIoControl(h, 0x2D1080, null, 0, o, 12, out n, IntPtr.Zero) && n >= 8) { int num = BitConverter.ToInt32(o, 4); string l; letters.TryGetValue(num, out l); letters[num] = (l == null ? "" : l + " ") + d.Name.TrimEnd('\\'); } } finally { TW.CloseHandle(h); }
      }
    } catch { }
    var drives = new List<object>();
    for (int i = 0; i < 16; i++) {
      IntPtr h = TW.CreateFile(@"\\.\PhysicalDrive" + i, 0, 3, IntPtr.Zero, 3, 0, IntPtr.Zero);
      if (h == new IntPtr(-1)) continue;
      try {
        string model = ""; var dd = StorageQuery(h, 0);                      // StorageDeviceProperty: the product name (never the serial number)
        if (dd != null) { model = (AsciiAt(dd, BitConverter.ToInt32(dd, 12)) + " " + AsciiAt(dd, BitConverter.ToInt32(dd, 16))).Trim(); }
        var t = StorageQuery(h, 52);                                         // StorageDeviceTemperatureProperty
        if (t == null) continue;
        int count = BitConverter.ToUInt16(t, 12); if (count < 1) continue;
        short crit = BitConverter.ToInt16(t, 8), warn = BitConverter.ToInt16(t, 10), c = BitConverter.ToInt16(t, 26);
        if (c <= 0 || c > 120) continue;
        string l; letters.TryGetValue(i, out l);
        drives.Add(D("n", "PhysicalDrive" + i, "model", model, "c", (int)c, "warn", warn > 0 && warn < 150 ? (int)warn : 0, "crit", crit > 0 && crit < 150 ? (int)crit : 0, "letters", l ?? ""));
      } catch { } finally { TW.CloseHandle(h); }
    }
    var acpi = new List<object>();
    try {
      if (PerformanceCounterCategory.Exists("Thermal Zone Information")) {
        var cat = new PerformanceCounterCategory("Thermal Zone Information");
        foreach (string inst in cat.GetInstanceNames()) {
          try { using (var pcn = new PerformanceCounter("Thermal Zone Information", "Temperature", inst, true)) { double k = pcn.NextValue(); if (k > 200 && k < 400) acpi.Add(D("name", inst, "c", Math.Round(k - 273.15, 1))); } } catch { }
        }
      }
    } catch { }
    return D("ok", true, "drives", drives, "acpi", acpi);
  }

  // Is the internet there? Answers from the router, from two addresses on the internet, and from the name server (asked
  // directly with a small question, so Windows' own memory of names doesn't hide a name server that stopped answering).
  static double PingMs(string host, int timeout) {
    try { using (var p = new Ping()) { var r = p.Send(host, timeout); return r != null && r.Status == IPStatus.Success ? Math.Max(1, r.RoundtripTime) : -1; } } catch { return -1; }
  }
  static double DnsMs(string server, string name, int timeout) {
    try {
      var q = new List<byte> { 0x5a, 0x7e, 0x01, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00 };
      foreach (string part in name.Split('.')) { q.Add((byte)part.Length); q.AddRange(Encoding.ASCII.GetBytes(part)); }
      q.AddRange(new byte[] { 0, 0, 1, 0, 1 });
      using (var u = new UdpClient(AddressFamily.InterNetwork)) {
        u.Client.ReceiveTimeout = timeout; var sw = Stopwatch.StartNew();
        u.Send(q.ToArray(), q.Count, new IPEndPoint(IPAddress.Parse(server), 53));
        var from = new IPEndPoint(IPAddress.Any, 0); byte[] a = u.Receive(ref from);
        return a.Length >= 12 && a[0] == 0x5a && a[1] == 0x7e ? Math.Max(1, sw.ElapsedMilliseconds) : -1;
      }
    } catch { return -1; }
  }
  static object NetCheck(List<string> hosts, string name) {
    string gw = "", dns = "", adapter = ""; bool wifi = false, anyUp = false; double mbps = 0;
    try {
      foreach (var ni in NetworkInterface.GetAllNetworkInterfaces()) {
        if (ni.OperationalStatus != OperationalStatus.Up || ni.NetworkInterfaceType == NetworkInterfaceType.Loopback || ni.NetworkInterfaceType == NetworkInterfaceType.Tunnel) continue;
        var pr = ni.GetIPProperties(); string g = "";
        foreach (var x in pr.GatewayAddresses) if (x.Address.AddressFamily == AddressFamily.InterNetwork && x.Address.ToString() != "0.0.0.0") { g = x.Address.ToString(); break; }
        if (g.Length == 0) continue;
        anyUp = true; gw = g; adapter = ni.Name; wifi = ni.NetworkInterfaceType == NetworkInterfaceType.Wireless80211; mbps = ni.Speed > 0 ? Math.Round(ni.Speed / 1e6) : 0;
        foreach (var d in pr.DnsAddresses) if (d.AddressFamily == AddressFamily.InterNetwork) { dns = d.ToString(); break; }
        break;
      }
    } catch { }
    var res = new double[hosts.Count + 2]; var th = new List<Thread>();
    for (int i = 0; i < hosts.Count; i++) { int n = i; var t = new Thread(() => { try { res[n] = PingMs(hosts[n], 1500); } catch { res[n] = -1; } }) { IsBackground = true }; t.Start(); th.Add(t); }
    string gwc = gw, dnsc = dns;
    { var t = new Thread(() => { try { res[hosts.Count] = gwc.Length > 0 ? PingMs(gwc, 1000) : -1; } catch { res[hosts.Count] = -1; } }) { IsBackground = true }; t.Start(); th.Add(t); }
    { var t = new Thread(() => { try { res[hosts.Count + 1] = dnsc.Length > 0 ? DnsMs(dnsc, name, 1800) : -1; } catch { res[hosts.Count + 1] = -1; } }) { IsBackground = true }; t.Start(); th.Add(t); }
    foreach (var t in th) t.Join(2500);
    var pings = new List<object>(); for (int i = 0; i < hosts.Count; i++) pings.Add(D("host", hosts[i], "ms", res[i]));
    return D("t", Now(), "link", anyUp, "adapter", adapter, "wifi", wifi, "mbps", mbps, "gateway", gw, "gatewayMs", res[hosts.Count], "dns", dns, "dnsMs", res[hosts.Count + 1], "pings", pings);
  }
  // The PC tab's "Open ..." buttons: Windows' own tools, by a fixed name (nothing else can be opened through this), started
  // the way Win+R does (so the ones that need administrator rights can ask for them).
  static readonly Dictionary<string, string[]> TOOLS = new Dictionary<string, string[]> {
    { "devmgmt", new[] { "devmgmt.msc", "" } }, { "taskmgr", new[] { "taskmgr.exe", "/0 /startup" } }, { "taskmgrnow", new[] { "taskmgr.exe", "" } },
    { "sysadv", new[] { "SystemPropertiesAdvanced.exe", "" } }, { "diskclean", new[] { "cleanmgr.exe", "" } }, { "netconn", new[] { "ncpa.cpl", "" } },
    { "eventvwr", new[] { "eventvwr.msc", "" } }, { "reliability", new[] { "perfmon.exe", "/rel" } }, { "resmon", new[] { "resmon.exe", "" } },
    { "diskmgmt", new[] { "diskmgmt.msc", "" } }, { "mdsched", new[] { "MdSched.exe", "" } } };
  static Dictionary<string, object> OpenTool(string key) {
    string[] t; if (!TOOLS.TryGetValue(key ?? "", out t)) return D("ok", false, "error", "unknown tool");
    try { Process.Start(new ProcessStartInfo(Path.Combine(Environment.SystemDirectory, t[0]), t[1]) { UseShellExecute = true, WorkingDirectory = Environment.SystemDirectory }); return D("ok", true); }
    catch (Exception e) { return D("ok", false, "error", e.Message); }
  }
  // Keep alive: if the app is ended any other way than its own Quit (Task Manager, a crash), this helper is still there for
  // a moment, sees its line to the app close, and starts the app again in the tray.
  static string kaExe = ""; static bool kaOn = false;
  static bool AppRunning(string exe) { try { string n = Path.GetFileNameWithoutExtension(exe); int me = Process.GetCurrentProcess().Id; foreach (var p in Process.GetProcessesByName(n)) { try { if (p.Id != me) return true; } finally { p.Dispose(); } } } catch { } return false; }
  // Only aGoldenDiagnose itself is ever started again: a full path to an .exe whose own details say it is aGoldenDiagnose,
  // started directly (not through the shell), with two fixed arguments.
  static bool IsTheApp(string exe) {
    try {
      if (!Path.IsPathRooted(exe) || !exe.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) || !File.Exists(exe)) return false;
      string prod = FileVersionInfo.GetVersionInfo(exe).ProductName ?? "";
      return prod.StartsWith("aGoldenDiagnose", StringComparison.Ordinal);
    } catch { return false; }
  }
  static void StartApp(string exe, string why) { if (!IsTheApp(exe)) return; try { Process.Start(new ProcessStartInfo(exe, "--hidden --revived=" + (why == "task" ? "task" : "ended")) { UseShellExecute = false, WorkingDirectory = Path.GetDirectoryName(exe) }); } catch { } }

  static int Main(string[] args) {
    AppDomain.CurrentDomain.UnhandledException += (o, e) => { try { Send(D("ev", "error", "message", "fatal: " + e.ExceptionObject)); } catch { } };
    // the one thing it does from its command line (started by itself, as administrator, after Windows asked): crash dumps
    // on or off for one game. Any other command line is refused.
    if (args.Length == 4 && args[0] == "--localdumps" && (args[2] == "on" || args[2] == "off")) { var r = (Dictionary<string, object>)LocalDumps(args[1], args[2], args[2] == "on" ? args[3] : ""); return Convert.ToBoolean(r["ok"]) ? 0 : 1; }
    if (args.Length > 0) return 2;
    // only when the app started it: its stdin must be a pipe (not a console someone types into)
    if (!Console.IsInputRedirected) return 2;
    try { Console.InputEncoding = Encoding.UTF8; Console.OutputEncoding = new UTF8Encoding(false); } catch { }
    var t = new Thread(() => { for (;;) { try { Tick(); } catch (Exception e) { Send(D("ev", "error", "message", e.Message)); } Thread.Sleep(interval); } }) { IsBackground = true };
    t.Start();
    string line;
    while ((line = Console.In.ReadLine()) != null) {
      if (line.Trim().Length == 0) continue;
      Dictionary<string, object> c = null; object id = null;
      try { c = js.Deserialize<Dictionary<string, object>>(line); c.TryGetValue("id", out id); } catch { continue; }
      if (S(c, "cmd") == "quit") { kaOn = false; break; }
      // slow questions (event log, file search) run beside the sampler so watching never pauses
      var cc = c; var cid = id;
      ThreadPool.QueueUserWorkItem(_ => { Dictionary<string, object> r; try { r = Handle(cc); } catch (Exception e) { r = D("ok", false, "error", e.Message); } r["re"] = cid; Send(r); });
    }
    if (kaOn && kaExe.Length > 0 && File.Exists(kaExe)) { Thread.Sleep(2500); if (!AppRunning(kaExe)) StartApp(kaExe, "ended"); }
    return 0;
  }
}
