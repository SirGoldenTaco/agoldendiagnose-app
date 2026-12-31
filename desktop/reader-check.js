/* Build check (Windows): starts the built app's own watcher (win-reader.js, run by the app's exe itself) and asks it
 * the things the app asks it, one after another. The build stops if the watcher stops, or doesn't answer, on any of
 * them. Only reads; nothing on the PC is changed.  Usage: node reader-check.js "<dist\win-unpacked\app>.exe" */
"use strict";
const { spawn } = require("child_process"), path = require("path"), fs = require("fs");
const exe = process.argv[2], js = path.join(path.dirname(exe || ""), "resources", "app.asar.unpacked", "win-reader.js");
if (!exe || !fs.existsSync(exe) || !fs.existsSync(js)) { console.error("reader check: the built app or its win-reader.js isn't there"); process.exit(1); }
const p = spawn(exe, [js], { windowsHide: true, stdio: ["pipe", "pipe", "pipe"], env: Object.assign({}, process.env, { ELECTRON_RUN_AS_NODE: "1" }) });
let out = "", err = "", ended = null; const waiting = new Map();
p.stdout.setEncoding("utf8"); p.stderr.setEncoding("utf8");
p.stderr.on("data", (d) => { err = (err + d).slice(-4000); });
p.stdout.on("data", (d) => { out += d; let i; while ((i = out.indexOf("\n")) >= 0) { const l = out.slice(0, i); out = out.slice(i + 1); let o; try { o = JSON.parse(l); } catch { continue; } if (o.re !== undefined && waiting.has(o.re)) { waiting.get(o.re)(o); waiting.delete(o.re); } } });
p.on("exit", (code) => { ended = code; for (const [, w] of waiting) w(null); waiting.clear(); });
let id = 0;
const ask = (cmd, args, ms) => new Promise((res) => { const n = ++id, t = setTimeout(() => { waiting.delete(n); res(null); }, ms || 30000); waiting.set(n, (o) => { clearTimeout(t); res(o); }); p.stdin.write(JSON.stringify(Object.assign({ id: n, cmd }, args || {})) + "\n"); });
const fail = (what) => { console.error("reader check: " + what + (ended !== null ? " (the watcher stopped, exit code " + ended + ")" : "")); if (err.trim()) console.error(err.trim()); try { p.kill(); } catch {} process.exit(1); };
(async () => {
  const t = Date.now();
  const steps = [["hello"], ["procs"], ["allprocs"], ["watch", { names: ["none-such-game.exe"], ignore: [], auto: 1, interval: 2 }], ["pc", { top: 1, mon: 0 }], ["pc", { top: 1, mon: 1 }],
    ["firewall", {}], ["temps"], ["sysinfo"], ["net", { hosts: ["127.0.0.1"], name: "example.com" }], ["events", { from: t - 600000, to: t }], ["verinfo", { path: exe }], ["progof", { pid: p.pid, name: require("path").basename(exe).replace(/\.exe$/i, "") }], ["signed", { path: exe }], ["modules", { pid: p.pid }], ["keepwin", { names: [], borderless: [] }]];
  for (const [cmd, args] of steps) {
    const r = await ask(cmd, args, 45000);
    if (!r) fail("no answer to \"" + cmd + "\"");
    if (cmd === "keepwin" && r.error === "unknown command") { console.log("reader check: keepwin isn't in this edition"); continue; }          // owner-only, cut from the shared edition
    if (cmd !== "temps" && r.ok === false && !/not found|no such|refused|denied/i.test(String(r.error || ""))) fail("\"" + cmd + "\" answered an error: " + r.error);
    console.log("reader check: " + cmd + " answered");
  }
  await new Promise((r) => setTimeout(r, 5000));          // the watching loop runs a few rounds
  if (ended !== null) fail("the watcher stopped while watching");
  p.stdin.write(JSON.stringify({ cmd: "quit" }) + "\n");
  console.log("reader check: all answered, the watcher kept running");
})();
