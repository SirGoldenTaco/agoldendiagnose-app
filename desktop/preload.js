const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
  copyText: (t) => ipcRenderer.invoke("copy-text", t),
  openUrl: (u) => ipcRenderer.invoke("open-url", u),
  httpPost: (url, headers, body) => ipcRenderer.invoke("http-post", url, headers, body),
  aiModels: () => ipcRenderer.invoke("ai-models"),
  diag: {
    state: () => ipcRenderer.invoke("diag-state"),
    procs: () => ipcRenderer.invoke("diag-procs"),
    add: (a) => ipcRenderer.invoke("diag-add", a),
    game: (a) => ipcRenderer.invoke("diag-game", a),
    unignore: (key) => ipcRenderer.invoke("diag-unignore", key),
    hide: (exe) => ipcRenderer.invoke("diag-hide", exe),
    pc: (what, a) => (["state", "settings", "check", "clear", "folder", "outages", "outagesave", "ignore", "netdiag", "detail", "open", "dismiss", "netfix", "netundo", "changes", "outchanges", "firewall", "prog"].includes(what) ? ipcRenderer.invoke("pc-" + what, a) : Promise.resolve(null)),
    settings: (v) => ipcRenderer.invoke("diag-settings", v),
    report: (id) => ipcRenderer.invoke("diag-report", id),
    file: (id, name) => ipcRenderer.invoke("diag-file", id, name),
    del: (id) => ipcRenderer.invoke("diag-delete", id),
    folder: (id) => ipcRenderer.invoke("diag-folder", id),
    exportZip: (id) => ipcRenderer.invoke("diag-export", id),
    dumps: (exe, on) => ipcRenderer.invoke("diag-dumps", exe, on),
    tools: (what, a) => ipcRenderer.invoke("diag-tools", what, a),
    fix: (what, a) => ipcRenderer.invoke("diag-fix", what, a),
    sources: (id, what) => ipcRenderer.invoke("diag-sources", id, what),
    fixlist: (what) => ipcRenderer.invoke("diag-fixlist", what),
    steamfind: (term) => ipcRenderer.invoke("diag-steamfind", term),
    art: (key) => ipcRenderer.invoke("diag-art", key),
    cover: (a) => ipcRenderer.invoke("diag-cover", a),
    pcgwfind: (term) => ipcRenderer.invoke("diag-pcgwfind", term),
    gset: (what, a) => ipcRenderer.invoke("diag-gset", what, a),
    linux: (what, a) => ipcRenderer.invoke("diag-linux", what, a),
    on: (ch, cb) => { if (/^diag-(update|live|report-ready|open|building|log|closed|note)$|^pc-(update|live|open)$/.test(ch)) ipcRenderer.on(ch, (_e, a) => cb(a)); },
  },
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
contextBridge.exposeInMainWorld("agVault", { get: (k) => ipcRenderer.sendSync("ag-vault", "get", String(k)), set: (k, v) => ipcRenderer.sendSync("ag-vault", "set", String(k), v == null ? "" : String(v)), safe: () => ipcRenderer.sendSync("ag-vault", "safe") });      // secrets, kept encrypted (home.js)
// the PC's name, only so an update problem report can blank it before it is copied or saved
try { contextBridge.exposeInMainWorld("agPcName", String(ipcRenderer.sendSync("ag-pcname") || "")); } catch (e) {}
/* Settings → Text size (kit zoom-preload.txt, 12-19): the window's real zoom, so the page lays out like a smaller window and
   its rules for narrow windows see the bigger text; without this the page falls back to CSS zoom */
try { const { contextBridge: cbZm, webFrame: wfZm } = require("electron"); cbZm.exposeInMainWorld("agPageZoom", (z) => { const n = Number(z); if (!(n >= 0.5 && n <= 3)) return false; wfZm.setZoomFactor(n); return true; }); } catch (e) {}
