/* aGoldenDiagnose: firewall rules left behind by games (and programs) that are gone (PC tab, Windows).
 *
 * A game that goes online gets rules in Windows' firewall, and uninstalling it usually leaves them there. This lists the
 * rules whose program is no longer on the PC, and removes the ones you tick. Rules it never touches:
 *   - Windows' own, Store apps', services', and any rule with something in it this file couldn't write back exactly;
 *   - a program on a drive that isn't connected, or in a folder that can't be read: that isn't the same as "gone".
 * A rule is picked by its own id and its exact content, never by its name (two games can share a name). What is removed is
 * kept first, so Put back writes the same rules again.
 *
 * No Electron in here: firewall-test.js runs all of it for real on a throwaway Windows. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");

const KEY = "HKLM:\\SYSTEM\\CurrentControlSet\\Services\\SharedAccess\\Parameters\\FirewallPolicy\\FirewallRules";
// where launchers keep their games (the same places win-reader.js picks games up from)
const LIBS = ["\\steamapps\\common\\", "\\epic games\\", "\\gog galaxy\\games\\", "\\gog games\\", "\\xboxgames\\", "\\riot games\\", "\\ubisoft game launcher\\games\\", "\\ea games\\", "\\origin games\\", "\\rockstar games\\", "\\itch\\apps\\", "\\battle.net games\\", "\\amazon games\\library\\", "\\games\\"];
const LAUNCHER = /^(launcher|directxredist|epic online services|riot client)$/i;          // in those folders, but not a game

/* One rule as Windows keeps it: "v2.33|Action=Allow|Active=TRUE|Dir=In|Protocol=6|App=C:\...|Name=...|" */
const ONE = ["Action", "Active", "Dir", "Protocol", "App", "Name", "Desc", "EmbedCtxt", "Edge", "Defer"];
const MANY = ["Profile", "LPort", "LPort2_10", "RPort", "RPort2_10", "LA4", "LA6", "RA4", "RA6"];
/** The rule's parts, or null when it holds anything that couldn't be written back exactly. */
function parse(data) {
  const parts = String(data || "").split("|"), r = {};
  if (!/^v\d+\.\d+$/.test(parts[0]) || parts[parts.length - 1] !== "") return null;
  for (const p of parts.slice(1, -1)) {
    const i = p.indexOf("="), k = p.slice(0, i), v = p.slice(i + 1); if (i < 1) return null;
    if (MANY.includes(k)) (r[k] = r[k] || []).push(v);
    else if (ONE.includes(k) && !(k in r)) r[k] = v;
    else return null;
  }
  const port = (v) => /^\d{1,5}(-\d{1,5})?$/.test(v), addr = (v) => /^[0-9a-f.:\/-]+$/i.test(v) || v === "LocalSubnet";
  if (!/^(Allow|Block)$/.test(r.Action) || !/^(TRUE|FALSE)$/.test(r.Active) || !/^(In|Out)$/.test(r.Dir) || !r.App || !r.Name) return null;
  if (r.Name[0] === "@" || (r.Desc || "")[0] === "@" || (r.EmbedCtxt || "")[0] === "@") return null;          // a name Windows looks up in a file
  if (r.Protocol !== undefined && !/^(6|17)$/.test(r.Protocol)) return null;
  if (r.Edge !== undefined && r.Edge !== "TRUE") return null;
  if (r.Defer !== undefined && !/^(App|User)$/.test(r.Defer)) return null;
  if ((r.Profile || []).some((v) => !/^(Domain|Private|Public)$/.test(v))) return null;
  if ([].concat(r.LPort || [], r.LPort2_10 || [], r.RPort || [], r.RPort2_10 || []).some((v) => !port(v))) return null;
  if ([].concat(r.LA4 || [], r.LA6 || [], r.RA4 || [], r.RA6 || []).some((v) => !addr(v))) return null;
  return r;
}
/** The same rule, whatever order its parts are in (Windows may write them back in another order or version). */
const same = (a, b) => { const f = (d) => { const r = parse(d); if (!r) return ""; const o = {}; for (const k of ONE.concat(MANY).sort()) if (r[k] !== undefined) o[k] = Array.isArray(r[k]) ? r[k].slice().sort() : k === "App" ? r[k].toLowerCase() : r[k]; return JSON.stringify(o); }; const x = f(a); return !!x && x === f(b); };

/** "there", "gone", "unplugged" (its drive isn't here) or "unknown" (it can't be read, so nothing is said about it). */
function whereIs(p) {
  try { fs.statSync(p); return "there"; } catch (e) { if (e.code !== "ENOENT" && e.code !== "ENOTDIR") return "unknown"; }
  try { fs.readdirSync(p.slice(0, 3)); } catch (e) { return e.code === "EPERM" || e.code === "EACCES" ? "unknown" : "unplugged"; }
  // the nearest folder that is still there must be readable, or "not found" can't be trusted
  for (let d = path.win32.dirname(p); d.length > 3; d = path.win32.dirname(d)) {
    try { fs.readdirSync(d); return "gone"; } catch (e) { if (e.code !== "ENOENT" && e.code !== "ENOTDIR") return "unknown"; }
  }
  return "gone";
}
const expand = (s) => String(s).replace(/%([^%]+)%/g, (m, n) => { const k = Object.keys(process.env).find((x) => x.toLowerCase() === n.toLowerCase()); return k ? process.env[k] : m; });

/** Which game (or program) a path belongs to: { game, name, dir }. known: the exe names of the games this app watches. */
function owner(p, rule, known) {
  const low = p.toLowerCase();
  for (const l of LIBS) {
    const i = low.indexOf(l); if (i < 0) continue;
    const rest = p.slice(i + l.length).split("\\"); if (rest.length < 2 || LAUNCHER.test(rest[0])) continue;
    return { game: true, name: rest[0], dir: p.slice(0, i + l.length) + rest[0] };
  }
  const exe = path.win32.basename(p);
  return { game: known.has(exe.toLowerCase()), name: rule.Name || exe, dir: path.win32.dirname(p) };
}

/** The rules whose program is gone, a line per game. raw: [{ id, data }] as Windows keeps them. */
function look(raw, knownExes, where) {
  where = where || whereIs;
  const known = new Set((knownExes || []).map((x) => path.win32.basename(String(x)).toLowerCase())), groups = new Map(), seen = new Map(), win = (process.env.SystemRoot || "C:\\Windows").toLowerCase() + "\\";
  const out = { ok: true, total: raw.length, groups: [], unplugged: 0, special: 0 };
  for (const it of raw) {
    const app = /\|App=([^|]*)\|/i.exec(it.data); if (!app) continue;          // no program in it (a port, a Store app): never listed
    const p = expand(app[1]); if (!/^[a-z]:\\/i.test(p) || p.toLowerCase().startsWith(win)) continue;
    const key = p.toLowerCase(); if (!seen.has(key)) seen.set(key, where(p));
    const w = seen.get(key); if (w === "unplugged") out.unplugged++; if (w !== "gone") continue;
    const r = parse(it.data); if (!r) { out.special++; continue; }
    const o = owner(p, r, known), g = (o.game ? "g|" : "p|") + o.dir.toLowerCase();
    if (!groups.has(g)) groups.set(g, { key: g, game: o.game, name: o.name, dir: o.dir, folderThere: where(o.dir) === "there", rules: [] });
    groups.get(g).rules.push({ id: it.id, name: r.Name, exe: path.win32.basename(p), action: r.Action, dir: r.Dir, on: r.Active === "TRUE", proto: r.Protocol === "6" ? "TCP" : r.Protocol === "17" ? "UDP" : "" });
  }
  out.groups = [...groups.values()].sort((a, b) => (a.game === b.game ? a.name.localeCompare(b.name) : a.game ? -1 : 1));
  return out;
}

/* ---------------------------------------------------------------- the two administrator steps
 * What to do is in a file next to the app's settings; the script only takes it when its SHA-256 is the one written in the
 * script itself, so nothing can swap the file between your click and Windows' prompt. */
const psq = (x) => "'" + String(x).replace(/['\u2018\u2019\u201a\u201b]/g, "$&$&") + "'";          // PowerShell also ends a text at a curly quote
const job = (file, rules) => { const b = Buffer.from(JSON.stringify({ rules }), "utf8"); fs.writeFileSync(file, b); return crypto.createHash("sha256").update(b).digest("hex"); };
const READ = (file, sha) => "$o = @{ ok = $false; error = '' }\ntry {\n$b = [IO.File]::ReadAllBytes(" + psq(file) + ")\n" +
  "$h = ([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($b)) -replace '-', '').ToLower()\n" +
  "if ($h -ne '" + sha + "') { throw 'The list changed on the way.' }\n" +
  "$rules = @((ConvertFrom-Json ([Text.Encoding]::UTF8.GetString($b))).rules)\n$n = 0\n";
const END = "$o.ok = $true; $o.n = $n\n} catch { $o.error = [string]$_.Exception.Message }\n$o | ConvertTo-Json -Depth 5 -Compress";
/** Removes the rules in the file: each one only if it is still exactly the same and its program is still gone. */
const removeScript = (file, sha) => READ(file, sha) +
  "$k = Get-Item " + psq(KEY) + "\n$all = @{}\nforeach ($r in Get-NetFirewallRule -PolicyStore PersistentStore) { $all[[string]$r.InstanceID] = $r }\n" +
  "foreach ($x in $rules) {\n  if ([string]$k.GetValue($x.id) -cne $x.data) { continue }\n  if ([IO.File]::Exists($x.app)) { continue }\n" +
  "  $r = $all[$x.id]; if (-not $r) { continue }\n  try { Remove-NetFirewallRule -InputObject $r -ErrorAction Stop; $n++ } catch { $o.error = [string]$_.Exception.Message }\n}\n" + END;
/** Writes the rules in the file again, with the same id. */
const putBackScript = (file, sha) => READ(file, sha) +
  "$k = Get-Item " + psq(KEY) + "\nforeach ($x in $rules) {\n  if ($null -ne $k.GetValue($x.id)) { continue }\n  $a = @{}\n  foreach ($p in $x.set.PSObject.Properties) { $a[$p.Name] = $p.Value }\n" +
  "  try { New-NetFirewallRule @a -PolicyStore PersistentStore -ErrorAction Stop | Out-Null; $n++ } catch { $o.error = [string]$_.Exception.Message }\n}\n" + END;
/** What New-NetFirewallRule needs to write this rule again. */
function setOf(id, data) {
  const r = parse(data); if (!r) return null; const addr = (a, b) => [].concat(a || [], b || []);
  const s = { Name: id, DisplayName: r.Name, Program: r.App, Direction: r.Dir === "In" ? "Inbound" : "Outbound", Action: r.Action, Enabled: r.Active === "TRUE" ? "True" : "False", Profile: r.Profile ? r.Profile.join(",") : "Any", Protocol: r.Protocol === "6" ? "TCP" : r.Protocol === "17" ? "UDP" : "Any" };
  if (r.Desc) s.Description = r.Desc; if (r.EmbedCtxt) s.Group = r.EmbedCtxt;
  if (r.Edge) s.EdgeTraversalPolicy = "Allow"; else if (r.Defer) s.EdgeTraversalPolicy = r.Defer === "User" ? "DeferToUser" : "DeferToApp";
  const lp = addr(r.LPort, r.LPort2_10), rp = addr(r.RPort, r.RPort2_10), la = [...new Set(addr(r.LA4, r.LA6))], ra = [...new Set(addr(r.RA4, r.RA6))];
  if (lp.length) s.LocalPort = lp; if (rp.length) s.RemotePort = rp; if (la.length) s.LocalAddress = la; if (ra.length) s.RemoteAddress = ra;
  return s;
}

/* ---------------------------------------------------------------- see, remove, put back
 * o: { dir: where the kept rules go, read: () => [{ id, data }], admin: (script) => { ok, data, error }, known: () => exe names } */
module.exports = function (o) {
  const KEPT = path.join(o.dir, "firewall-removed.json"), JOB = path.join(o.dir, "firewall-job.json");
  const kept = () => { try { const l = JSON.parse(fs.readFileSync(KEPT, "utf8")); return Array.isArray(l) ? l : []; } catch { return []; } };
  const keep = (l) => { const t = KEPT + ".new"; fs.writeFileSync(t, JSON.stringify(l.slice(0, 30), null, 1)); fs.renameSync(t, KEPT); };
  const admin = async (rules, script) => { const sha = job(JOB, rules); try { const r = await o.admin(script(JOB, sha)); return !r || !r.ok ? { ok: false, error: (r && r.error) || "no answer" } : r.data || {}; } finally { try { fs.unlinkSync(JOB); } catch {} } };
  let busy = false; const one = async (f) => { if (busy) return { ok: false, error: "Still working on the last one." }; busy = true; try { return await f(); } catch (e) { return { ok: false, error: String((e && e.message) || e) }; } finally { busy = false; } };
  const list = async () => {
    const raw = await o.read(); if (!raw) return { ok: false, error: "Windows' firewall rules couldn't be read." };
    return Object.assign(look(raw, o.known ? o.known() : []), { kept: kept().map((k) => ({ id: k.id, t: k.t, names: k.names, n: k.rules.length })) });
  };
  return {
    list,
    remove: (ids) => one(async () => {
      const want = new Set(ids || []), raw = await o.read(); if (!raw) return { ok: false, error: "Windows' firewall rules couldn't be read." };
      const now = look(raw, o.known ? o.known() : []), data = new Map(raw.map((r) => [r.id, r.data])), names = [], rules = [];
      for (const g of now.groups) for (const r of g.rules) if (want.has(r.id)) { rules.push({ id: r.id, data: data.get(r.id), app: expand(parse(data.get(r.id)).App) }); if (!names.includes(g.name)) names.push(g.name); }
      if (!rules.length) return { ok: false, error: "Those rules changed since the list was made. Look at the list again." };
      const e = { id: "f" + Date.now().toString(36), t: Date.now(), names, rules: rules.map((r) => ({ id: r.id, data: r.data })) };
      keep([e].concat(kept()));          // kept first: if this can't be written, nothing is removed
      const a = await admin(rules, removeScript), left = new Set(((await o.read()) || raw).map((r) => r.id)), gone = e.rules.filter((r) => !left.has(r.id));
      keep((gone.length ? [Object.assign(e, { rules: gone })] : []).concat(kept().filter((k) => k.id !== e.id)));
      return gone.length ? { ok: true, n: gone.length, asked: rules.length } : { ok: false, error: a.error || "Windows didn't remove them." };
    }),
    putBack: (id) => one(async () => {
      const e = kept().find((k) => k.id === id); if (!e) return { ok: false, error: "Nothing to put back." };
      const rules = e.rules.map((r) => ({ id: r.id, set: setOf(r.id, r.data) })).filter((r) => r.set);
      const a = await admin(rules, putBackScript), now = await o.read(); if (!now) return { ok: false, error: "Windows' firewall rules couldn't be read." };
      const has = new Set(now.map((r) => r.id)), still = e.rules.filter((r) => !has.has(r.id));
      keep(kept().map((k) => (k.id === id ? Object.assign({}, k, { rules: still }) : k)).filter((k) => k.rules.length));
      return still.length === e.rules.length ? { ok: false, error: a.error || "Windows didn't put them back." } : { ok: true, n: e.rules.length - still.length, left: still.length };
    }),
    forget: (id) => { keep(kept().filter((k) => k.id !== id)); return true; },
  };
};
Object.assign(module.exports, { parse, same, whereIs, look, setOf });
