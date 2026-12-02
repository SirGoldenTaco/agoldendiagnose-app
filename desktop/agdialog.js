/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* The app's own pop-ups, drawn by the app in its own colours (never Windows' or Linux's grey message boxes).
 *   const r = await require("./agdialog").box(win, { type, title, message, detail, buttons, defaultId, cancelId,
 *                                                    checkboxLabel, checkboxChecked })
 *   -> { response: <index of the button pressed>, checkboxChecked }      (the same answer as dialog.showMessageBox)
 * A small window of the app's own, centred on the app's window (or on the screen when it has none yet), that stays on
 * top of it until it's answered. Enter presses the default button, Esc the cancel one. Nothing in it can run code:
 * every text is put in as plain text. */
"use strict";
const { BrowserWindow, screen } = require("electron");

const PAGE = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<style>
:root{--bg:#14161a;--panel:#1c1f25;--line:#2c3038;--text:#e8e6df;--dim:#9a9aa0;--gold:#e3b341;--bad:#e5534b}
html.light{--bg:#f3f4f6;--panel:#ffffff;--line:#d9dce1;--text:#1d2026;--dim:#5d636e;--gold:#b8860b}
html.amoled{--bg:#000;--panel:#0b0b0d;--line:#24262b}
html,body{margin:0;background:var(--bg);color:var(--text);font:14px/1.5 "Segoe UI",system-ui,sans-serif;overflow:hidden;user-select:none}
[hidden]{display:none!important}
.b{border:1px solid var(--gold);background:var(--panel);margin:0;padding:20px 22px 18px;box-sizing:border-box;min-height:100vh;display:flex;flex-direction:column}
.h{display:flex;gap:8px;align-items:center;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);font-weight:700;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid var(--line);-webkit-app-region:drag}
h1{font-size:18px;line-height:1.3;margin:0 0 8px;font-weight:700}
.d{word-wrap:break-word;color:var(--dim);font-size:13.5px;line-height:1.55;margin:0 0 14px;user-select:text;max-height:430px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--gold) transparent}
.d p{margin:0 0 8px;white-space:pre-wrap}.d p:last-child{margin-bottom:0}
.d .p{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;margin:0 0 6px;padding:7px 10px;border:1px solid var(--line);border-left:3px solid var(--gold);border-radius:6px;background:var(--bg);color:var(--text)}
.d .p code{font:12.5px/1.45 ui-monospace,Consolas,"Cascadia Mono",monospace;word-break:break-all;flex:1 1 260px}.d .p span{color:var(--dim);font-size:12.5px;white-space:nowrap}
.d::-webkit-scrollbar{width:8px}.d::-webkit-scrollbar-thumb{background:var(--gold);border-radius:2px}
label{display:flex;gap:10px;align-items:center;font-size:13.5px;margin:0 0 14px;padding:9px 11px;border:1px solid var(--line);border-radius:8px;cursor:pointer}
label:hover{border-color:var(--gold)}
label input{accent-color:var(--gold);width:17px;height:17px;margin:0;flex:0 0 auto}
.r{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:auto;padding-top:4px}
button{font:inherit;font-weight:600;min-width:92px;padding:9px 18px;border-radius:8px;border:1px solid var(--line);background:transparent;color:var(--text);cursor:pointer}
button:hover{border-color:var(--gold)}
button.def{background:var(--gold);border-color:var(--gold);color:#14161a}
button.warn.def{background:var(--bad);border-color:var(--bad);color:#fff}
button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
</style></head><body><div class="b"><div class="h"><span id="t"></span></div><h1 id="m"></h1><div class="d" id="d"></div><label id="cl" hidden><input type="checkbox" id="c"><span id="ct"></span></label><div class="r" id="r"></div></div>
<script>
const O = JSON.parse(decodeURIComponent(location.hash.slice(1)));
document.documentElement.className = O.theme || "";
const $ = (i) => document.getElementById(i);
$("t").textContent = O.title || ""; $("m").textContent = O.message || ""; if (!O.detail) $("d").hidden = true;
else {      // paragraphs; a line that is a file or folder is shown as one (monospace, in its own box), with its note beside it
  let para = []; const flush = () => { if (para.length) { const p = document.createElement("p"); p.textContent = para.join("\\n"); $("d").appendChild(p); para = []; } };
  for (const line of String(O.detail).split("\\n")) {
    const m = /^\\s*((?:[A-Za-z]:\\\\|\\\\\\\\|~[\\\\/]|\\/(?!\\/))\\S(?:[^\\n]*?\\S)?)(?:\\s+\\(([^()]*)\\))?\\s*$/.exec(line);
    if (m) { flush(); const b = document.createElement("div"); b.className = "p"; const c = document.createElement("code"); c.textContent = m[1]; b.appendChild(c); if (m[2]) { const n = document.createElement("span"); n.textContent = m[2]; b.appendChild(n); } $("d").appendChild(b); }
    else if (line.trim() === "") flush(); else para.push(line);
  }
  flush();
}
if (O.checkboxLabel) { $("cl").hidden = false; $("ct").textContent = O.checkboxLabel; $("c").checked = !!O.checkboxChecked; }
const done = (i) => { document.title = "res:" + JSON.stringify({ response: i, checkboxChecked: $("c").checked }); };
(O.buttons || ["OK"]).forEach((t, i) => { const b = document.createElement("button"); b.textContent = t; if (i === O.defaultId) b.className = "def" + (O.type === "warning" ? " warn" : ""); b.onclick = () => done(i); $("r").appendChild(b); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") done(O.cancelId); if (e.key === "Enter" && !(document.activeElement && document.activeElement.tagName === "BUTTON")) done(O.defaultId); });
const def = $("r").children[O.defaultId]; if (def) def.focus();
requestAnimationFrame(() => { document.title = "size:" + Math.ceil(document.querySelector(".b").scrollHeight); });
</script></body></html>`;

async function themeOf(win) {
  try { if (win && !win.isDestroyed()) { const t = await win.webContents.executeJavaScript('(function(){try{return localStorage.getItem("agolden-theme")||""}catch(e){return ""}})()', true); if (t === "light" || t === "amoled") return t; } } catch {}
  return "";
}

exports.box = async function (win, opts) {
  if (win && !(win instanceof BrowserWindow) && typeof win === "object" && !opts) { opts = win; win = null; }
  opts = Object.assign({ buttons: ["OK"], defaultId: 0 }, opts || {});
  const buttons = opts.buttons && opts.buttons.length ? opts.buttons : ["OK"];
  const cancelId = typeof opts.cancelId === "number" ? opts.cancelId : buttons.length - 1;
  const parent = win && !win.isDestroyed() ? win : null;
  const o = { type: opts.type || "info", title: opts.title || "", message: opts.message || "", detail: opts.detail || "", buttons, defaultId: opts.defaultId || 0, cancelId,
    checkboxLabel: opts.checkboxLabel || "", checkboxChecked: !!opts.checkboxChecked, theme: await themeOf(parent) };
  const W = 560;
  const d = new BrowserWindow({ width: W, height: 220, useContentSize: true, parent: parent || undefined, modal: !!parent, show: false, frame: false, resizable: false,
    minimizable: false, maximizable: false, fullscreenable: false, skipTaskbar: !!parent, alwaysOnTop: !parent, title: o.title || o.message, backgroundColor: o.theme === "light" ? "#f3f4f6" : o.theme === "amoled" ? "#000000" : "#14161a",
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, javascript: true } });
  d.setMenu(null);
  return await new Promise((resolve) => {
    let answered = false;
    const finish = (r) => { if (answered) return; answered = true; resolve(r); try { if (!d.isDestroyed()) d.destroy(); } catch {} };
    d.webContents.on("will-navigate", (e) => e.preventDefault());
    d.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    d.on("page-title-updated", (e, title) => {
      e.preventDefault();
      if (title.startsWith("size:")) {
        const h = Math.min(Math.max(140, Number(title.slice(5)) || 220), 760);
        d.setContentSize(W, h);
        const area = parent ? parent.getBounds() : screen.getPrimaryDisplay().workArea;
        d.setPosition(Math.round(area.x + (area.width - W) / 2), Math.round(area.y + (area.height - h) / 2));
        if (!d.isVisible()) { d.show(); d.focus(); }
      } else if (title.startsWith("res:")) {
        let r = { response: cancelId, checkboxChecked: false }; try { r = JSON.parse(title.slice(4)); } catch {}
        finish(r);
      }
    });
    d.on("closed", () => finish({ response: cancelId, checkboxChecked: false }));
    d.loadURL("data:text/html;charset=utf-8," + encodeURIComponent(PAGE) + "#" + encodeURIComponent(JSON.stringify(o)));
  });
};
