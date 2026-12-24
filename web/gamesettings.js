/* The Game settings tab (mock-up D, "a map of where games keep their settings"): on the left every place on the PC
 * where games keep settings, each with the games found in it (and, greyed, games that aren't installed: where their
 * files would be); on the right the chosen game: what it is, its files as chips, and each file's settings as plain
 * controls (switches, choices, sliders, numbers) grouped in cards, with "changed" marks, Backups and Save changes.
 * A backup is made before every save; a change waits while the game runs. Nothing is sent anywhere else. */
(function () {
  const N = window.native && window.native.diag;
  const tabBtn = document.querySelector('#tabs [data-tab="gset"]');
  if (!N || !N.gset || (window.native && window.native.android)) { if (tabBtn) tabBtn.remove(); const s = document.getElementById("tab-gset"); if (s) s.remove(); return; }
  const $ = (id) => document.getElementById(id);
  const E = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const T = (s) => (window.tl ? window.tl(s) : s);      // the page's translator (12-22: it asked for a name that never existed, so pop-ups stayed English)
  const say = (t, bad) => { if (window.toast) window.toast(t, bad); };
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const btn = (txt, cls, fn) => { const b = el("button", cls || "ghost small"); b.type = "button"; b.textContent = txt; if (fn) b.onclick = fn; return b; };
  document.head.insertAdjacentHTML("beforeend", `<style id="gt-css">
#tab-gset{display:flex;flex-direction:column;gap:10px}#tab-gset[hidden]{display:none}
.gt-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.gt-q{flex:1 1 300px;min-width:0;display:flex;align-items:center;gap:10px;border:1px solid var(--line,#262a33);background:var(--panel,#0c0e12);border-radius:12px;padding:0 14px}
.gt-q svg{width:17px;height:17px;flex:none;fill:none;stroke:var(--dim,#8a909c);stroke-width:2}.gt-q input{flex:1;min-width:0;border:0!important;background:transparent!important;box-shadow:none!important;padding:11px 0!important;outline:0}
.gt-seg{display:inline-flex;flex-wrap:wrap;gap:6px}.gt-seg button{border:1px solid var(--line,#262a33)!important;background:transparent!important;color:inherit!important;border-radius:9px!important;padding:8px 13px;font-size:13.5px;font-weight:600}.gt-seg button.on{background:var(--panel2,#1b1e25)!important;border-color:#3a3f4b!important}
.gt-cap{color:var(--dim,#8a909c);font-size:13px}
.gt-d{display:flex;flex-direction:column;gap:12px}html.gt-wide .gt-d{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(400px,1fr);align-items:start}
html.gt-wide .gt-side{position:sticky;top:8px;max-height:calc(100vh - 110px);overflow:auto;scrollbar-width:thin}
.gt-left{display:flex;flex-direction:column;gap:10px;min-width:0}.gt-map{display:flex;flex-direction:column;gap:10px}
.gt-pl{border:1px solid var(--line,#262a33);background:var(--panel,#0c0e12);border-radius:12px;padding:10px 14px;display:flex;flex-direction:column;gap:2px;min-width:0;text-align:left}
.gt-pl.e{padding:6px 14px}.gt-pl.e .gt-ph{padding:2px 0}.gt-ph{display:flex;align-items:center;gap:10px;padding:4px 0 6px;min-width:0}.gt-ph b{font-size:15px;flex:1;min-width:0;overflow-wrap:anywhere}.gt-ph small{color:var(--dim,#8a909c);font-size:13px}
.gt-n{flex:none;min-width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:700;background:var(--panel2,#1b1e25);border:1px solid var(--line,#262a33)}
.gt-r{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:8px;cursor:pointer;min-width:0}.gt-r:hover{background:rgba(255,255,255,.04)}.gt-r.on{background:rgba(227,179,65,.16)}
.gt-r .nm{font-weight:700;font-size:15px;flex:none;max-width:45%;overflow-wrap:anywhere}.gt-r code{flex:1;min-width:0;font-size:12.5px;color:var(--dim,#8a909c);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gt-r.miss .nm{color:var(--dim,#8a909c);font-weight:600}.gt-r.ch .nm::after{content:" •";color:var(--gold,#e3b341)}
.gt-b{flex:none;font-size:11.5px;font-weight:700;border-radius:6px;padding:2px 7px;border:1px solid}.gt-b.ok{color:#56d364;border-color:rgba(86,211,100,.45);background:rgba(86,211,100,.08)}.gt-b.no{color:var(--dim,#8a909c);border-color:var(--line,#262a33)}
.gt-chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 0}.gt-chips button{font-size:13px;font-weight:500;padding:5px 11px}
.gt-tools{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.gt-chk{display:flex;align-items:center;gap:6px;color:var(--dim,#8a909c);font-size:13.5px}
.gt-side{display:flex;flex-direction:column;gap:10px;min-width:0}
.gt-head{border:1px solid rgba(227,179,65,.45);background:rgba(227,179,65,.06);border-radius:12px;padding:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.gt-ic{flex:none;width:58px;height:58px;border-radius:12px;display:grid;place-items:center;font-weight:800;font-size:20px;color:#fff;background:linear-gradient(135deg,#5b3fd6,#8a4fe0)}
.gt-ht{flex:1 1 220px;min-width:0}.gt-ht b{display:block;font-size:22px;overflow-wrap:anywhere}.gt-ht small{color:var(--dim,#8a909c);font-size:13.5px;overflow-wrap:anywhere}
.gt-hb{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.gt-pre{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.gt-pre>b{font-size:13.5px;margin-right:4px}.gt-prc{display:inline-flex}.gt-prc>button:first-child{border-top-right-radius:0!important;border-bottom-right-radius:0!important}.gt-prc .gt-prx{border-top-left-radius:0!important;border-bottom-left-radius:0!important;border-left:0!important;padding-left:7px!important;padding-right:7px!important}
.gt-files{display:flex;flex-wrap:wrap;gap:6px}.gt-files button{font-weight:600;font-size:13.5px;padding:7px 12px}.gt-files button span{color:var(--dim,#8a909c);font-weight:400;margin-left:6px}.gt-files button.on{border-color:#4a4f5c!important;background:var(--panel2,#1b1e25)!important}
.gt-sub{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.gt-sub code{flex:1 1 200px;min-width:0;font-size:12px;color:var(--dim,#8a909c);overflow-wrap:anywhere}
.gt-warn{background:rgba(227,179,65,.12);border-left:3px solid var(--gold,#e3b341);border-radius:8px;padding:8px 10px;font-size:13px}
.gt-card{border:1px solid var(--line,#262a33);background:var(--panel,#0c0e12);border-radius:12px;padding:12px 16px}
.gt-ch{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}.gt-ch b{flex:1;font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--gold,#e3b341)}.gt-ch small{color:var(--dim,#8a909c);font-size:13px}
.gt-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:9px 0;border-top:1px solid var(--line,#262a33)}.gt-ch+.gt-row{border-top:0}
.gt-row .l{flex:1 1 140px;min-width:0}.gt-row .l b{display:block;font-size:15px;font-weight:600;overflow-wrap:anywhere}.gt-row .l code{font-size:12px;color:var(--dim,#8a909c);overflow-wrap:anywhere}
.gt-row.ch .l b{color:var(--gold,#e3b341)}
.gt-row .c{flex:0 1 auto;margin-left:auto;display:flex;align-items:center;gap:6px;max-width:100%;min-width:0;flex-wrap:wrap;justify-content:flex-end}
.gt-row input[type=text],.gt-row input[type=number]{width:120px;max-width:100%;padding:6px 10px;font-size:14px;text-align:right}.gt-row input.wide{width:200px;text-align:left}
.gt-row .u{color:var(--dim,#8a909c);font-size:12px}
.gt-opts{display:inline-flex;flex-wrap:wrap;border:1px solid var(--line,#262a33);border-radius:8px;overflow:hidden}.gt-opts button{border:0!important;border-radius:0!important;background:transparent!important;color:inherit!important;padding:6px 12px;font-size:13.5px;font-weight:500}.gt-opts button.on{background:var(--gold,#e3b341)!important;color:#1b1503!important;font-weight:700}
.gt-sl{display:flex;align-items:center;gap:10px;min-width:0}.gt-sl input[type=range]{width:130px;min-width:60px;flex:0 1 130px;accent-color:var(--gold,#e3b341)}.gt-sl b{min-width:72px;font-size:14px}
.gt-raw{width:100%;min-height:340px;font:12.5px/1.45 Consolas,monospace;white-space:pre;overflow:auto;resize:vertical}
.gt-res button{all:unset;box-sizing:border-box;display:flex;gap:10px;width:100%;padding:7px 4px;border-top:1px solid var(--line,#262a33);cursor:pointer}.gt-res button:hover{background:rgba(255,255,255,.04)}.gt-res span{flex:1;min-width:0;overflow-wrap:anywhere}.gt-res small{color:var(--dim,#8a909c)}
</style>`);
  // ---------------------------------------------------------------- state
  let IX = null, SEL = { game: "", file: "" }, VIEW = "set", OPEN = null, EDITS = {}, HIDDEN = null, Q = "", ONLY = false, SHOW = "all", LOOK = null, BAKS = false, NAMES = {};
  const wide = () => { const w = innerWidth / (parseFloat(document.documentElement.style.zoom) || 1) >= 1100; document.documentElement.classList.toggle("gt-wide", w); };
  addEventListener("resize", wide); new MutationObserver(wide).observe(document.documentElement, { attributes: true, attributeFilter: ["style"] }); wide();
  const base = (f) => String(f).split(/[\\/]/).pop();
  const game = () => IX && IX.games.find((g) => g.key === SEL.game);
  const place = (id) => (IX.places.find((p) => p.id === id) || { label: id, path: "" });
  const rel = (f, pl) => { const p = place(pl).path; return p && f.toLowerCase().startsWith(p.toLowerCase() + "\\") ? f.slice(p.length + 1) : f; };
  const dirOf = (r) => r.includes("\\") ? r.slice(0, r.lastIndexOf("\\")) : r;
  const initials = (n) => (String(n).replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).filter((w) => !/^(the|of|and|a)$/i.test(w)).slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase();
  const when = (ms) => { if (!ms) return ""; const d = new Date(ms), now = new Date(), hm = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); if (d.toDateString() === now.toDateString()) return T("today") + " " + hm; const y = new Date(now - 864e5); if (d.toDateString() === y.toDateString()) return T("yesterday") + " " + hm; return d.toLocaleDateString(); };
  const FILEDESC = [[/^GameUserSettings\.ini$/i, "Display and graphics"], [/^Engine\.ini$/i, "Engine tweaks"], [/^Input\.ini$/i, "Controls"], [/^Game\.ini$/i, "Gameplay"], [/^Scalability\.ini$/i, "Quality levels"], [/^(GraphicsSettings|graphics|video|display)/i, "Display and graphics"], [/(input|controls|keybind|bindings)/i, "Controls"], [/(audio|sound)/i, "Sound"], [/autoexec|config\.cfg$/i, "Settings"], [/(settings|config|options|prefs|preferences)/i, "Settings"]];
  const descOf = (f) => { if (f.kind === "reg") return T("Registry"); const n = base(f.file); for (const [re, d] of FILEDESC) if (re.test(n)) return T(d); return ""; };
  // ---------------------------------------------------------------- loading
  async function load(again) {
    $("gtMap").innerHTML = '<div class="gt-pl"><div class="gt-cap">' + E(T("Looking for every game's settings…")) + "</div></div>";
    const r = await N.gset("index", { again: !!again });
    if (!r || r.ok === false) { $("gtMap").innerHTML = '<div class="gt-pl"><div class="gt-cap">' + E((r && r.error) || T("Couldn't look.")) + "</div></div>"; return; }
    IX = r; if (!HIDDEN) HIDDEN = await N.gset("hidden");
    try { const st = (await N.state()) || {}; NAMES = Object.fromEntries((st.games || []).map((g) => [g.key, g.name])); } catch {}
    if (!game() && !LOOK) { const g = IX.games.find((x) => x.files.length); SEL = { game: g ? g.key : "", file: g && g.files[0] ? g.files[0].file : "" }; OPEN = null; }
    draw();
  }
  function draw(pick) { drawMap(); drawSide(); drawHidden(); if (pick && !document.documentElement.classList.contains("gt-wide")) setTimeout(() => $("gtSide").scrollIntoView({ behavior: "smooth", block: "start" }), 60); }
  function choose(key, file) { if (SEL.game !== key) BAKS = false; SEL = { game: key, file: file || "" }; OPEN = null; VIEW = "set"; EDITS = {}; LOOK = null; draw(true); }
  // ---------------------------------------------------------------- the map (left)
  function drawMap() {
    const box = $("gtMap"); if (!IX) return; box.innerHTML = "";
    const q = Q.toLowerCase(), hit = (...a) => !q || a.join(" ").toLowerCase().includes(q);
    // settings that match the search, across every game
    if (q.length >= 2 || ONLY) {
      const rows = [];
      for (const g of IX.games) for (const f of g.files) { if (ONLY && !f.changed) continue; for (const e of f.entries || []) if (!q || (e.key + " " + e.val).toLowerCase().includes(q)) { rows.push([g, f, e]); if (rows.length >= 200) break; } }
      if (rows.length || ONLY) {
        const c = el("div", "gt-pl", '<div class="gt-ph"><span class="gt-n">' + rows.length + "</span><b>" + E(ONLY ? T("What you changed") : T("Settings that match")) + "</b></div>");
        const res = el("div", "gt-res"); for (const [g, f, e] of rows) { const b = el("button", "", "<span>" + E(e.key) + " <small>" + E(e.sect || "") + "</small></span><span>" + E(g.name) + " <small>" + E(base(f.file)) + "</small></span><b>" + E(e.val) + "</b>"); b.type = "button"; b.onclick = () => choose(g.key, f.file); res.appendChild(b); }
        if (!rows.length) res.appendChild(el("div", "gt-cap", E(T("Nothing changed yet."))));
        c.appendChild(res); box.appendChild(c);
      }
    }
    // every place, the games in it
    let shown = 0;
    for (const pl of IX.places) {
      const rows = [];
      if (SHOW !== "missing") for (const g of IX.games) { const fs = g.files.filter((f) => f.place === pl.id && (!ONLY || f.changed)); if (!fs.length) continue; const r0 = rel(fs[0].file, pl.id); if (!hit(g.name, pl.label, r0)) continue; rows.push({ g, fs, path: fs[0].kind === "reg" ? r0 : dirOf(r0), ro: fs.some((f) => f.ro), ch: fs.some((f) => f.changed) }); }
      if (SHOW !== "installed" && !ONLY) for (const g of IX.games) for (const w of (g.would || []).filter((w) => w.place === pl.id)) { if (g.files.some((f) => f.place === pl.id) || !hit(g.name, pl.label, w.path)) continue; rows.push({ g, miss: true, path: rel(w.path, pl.id) }); break; }
      if (!rows.length && (q || ONLY || pl.id === "other")) continue;
      const lbl = pl.id === "gamedir" ? T("Inside the game's own folder") : pl.id === "registry" ? T("Registry") + " (" + pl.path + ")" : pl.id === "steamcloud" ? "Steam\\userdata (" + T("cloud copies") + ")" : T(pl.label);
      const c = el("div", "gt-pl" + (rows.length ? "" : " e"), '<div class="gt-ph"><span class="gt-n">' + rows.filter((r) => !r.miss).length + "</span><b>" + E(lbl) + "</b>" + (rows.length ? "" : "<small>" + E(T("nothing found yet")) + "</small>") + "</div>");
      for (const r of rows.sort((a, b) => ((a.miss ? 1 : 0) - (b.miss ? 1 : 0)) || a.g.name.localeCompare(b.g.name))) {
        const on = !r.miss && r.g.key === SEL.game && r.fs.some((f) => f.file === SEL.file);
        const b = el("button", "gt-r" + (r.miss ? " miss" : "") + (on ? " on" : "") + (r.ch ? " ch" : ""), '<span class="nm">' + E(r.g.name) + "</span><code>" + E(r.path) + (r.fs && r.fs.length > 1 ? " · " + r.fs.length + " " + E(T("files")) : "") + (r.ro ? " · " + E(T("read only")) : "") + "</code>" + (r.miss ? '<span class="gt-b no">' + E(T("would be here")) + "</span>" : '<span class="gt-b ok">' + E(T("found")) + "</span>"));
        b.type = "button"; b.title = r.miss ? T("Not installed: where its files would be") : r.fs[0].file;
        b.onclick = () => r.miss ? choose(r.g.key, "") : choose(r.g.key, r.fs[0].file);
        c.appendChild(b);
      }
      box.appendChild(c); shown += rows.length;
    }
    // games with nothing found anywhere
    const none = IX.games.filter((g) => !g.files.length && !(g.would || []).length && hit(g.name));
    if (none.length && SHOW !== "missing" && !ONLY) {
      const c = el("div", "gt-pl", '<div class="gt-ph"><span class="gt-n">' + none.length + "</span><b>" + E(T("Games with no settings found yet")) + "</b></div>" + '<div class="gt-cap">' + E(T("Add a file or folder by hand for these, or turn on the PCGamingWiki look-up in Settings.")) + "</div>");
      const ch = el("div", "gt-chips"); for (const g of none) ch.appendChild(btn(g.name, "ghost small" + (g.key === SEL.game ? " on" : ""), () => choose(g.key, ""))); c.appendChild(ch); box.appendChild(c);
    }
    // a game that isn't on this PC
    if (q.length >= 2 && !IX.games.some((g) => g.name.toLowerCase().includes(q))) {
      const c = el("div", "gt-pl", '<div class="gt-ph"><b>' + E(T("“{q}” isn't on this PC").replace("{q}", Q)) + "</b></div>");
      c.appendChild(el("div", "gt-chips")).appendChild(btn(T("Look up where it keeps its settings (PCGamingWiki)"), "small", () => lookup(Q))); box.appendChild(c);
    } else if (!shown && !none.length) box.appendChild(el("div", "gt-pl", '<div class="gt-cap">' + E(T("Nothing matches.")) + "</div>"));
  }
  function drawHidden() {
    const box = $("gtHidden"); if (!box || !IX) return; box.hidden = !IX.hidden.length; if (!IX.hidden.length) return;
    box.innerHTML = '<div class="gt-ph"><span class="gt-n">' + IX.hidden.length + "</span><b>" + E(T("Hidden here")) + "</b></div>";
    box.querySelector(".gt-ph").appendChild(btn(T("Show all again"), "ghost small", async () => { await N.gset("hide", { all: true }); load(true); }));
    for (const k of IX.hidden) { const r = el("div", "gt-r"); r.style.cursor = "default"; const nm = el("span", "nm", E(NAMES[k] || k)); nm.style.flex = "1"; nm.style.maxWidth = "none"; r.append(nm, btn(T("Show again"), "ghost small", async () => { await N.gset("hide", { key: k, hide: false }); load(true); })); box.appendChild(r); }
  }
  // ---------------------------------------------------------------- PCGamingWiki look-up (a game that isn't on this PC)
  async function lookup(name) {
    SEL = { game: "", file: "" }; LOOK = { name, busy: true }; draw(true);
    const s = await N.pcgwfind(name);
    if (!s || !s.ok || !s.items.length) { LOOK = { name, err: (s && s.error) || T("PCGamingWiki has no page by that name.") }; drawSide(); return; }
    const it = s.items[0], r = await N.gset("lookup", { title: it.name });
    LOOK = { name: it.name, items: s.items, paths: r && r.ok ? r.paths : [], err: r && !r.ok ? r.error : "" }; drawSide();
  }
  function drawLook(box) {
    const h = el("div", "gt-head"); h.appendChild(el("div", "gt-ic", E(initials(LOOK.name))));
    h.appendChild(el("div", "gt-ht", "<b>" + E(LOOK.name) + "</b><small>" + E(T("Not on this PC · from PCGamingWiki")) + "</small>")); box.appendChild(h);
    const c = el("div", "gt-card"); box.appendChild(c);
    if (LOOK.busy) { c.appendChild(el("div", "gt-cap", E(T("Looking…")))); return; }
    if (LOOK.err) { c.appendChild(el("div", "gt-cap", E(LOOK.err))); return; }
    c.appendChild(el("div", "gt-ch", "<b>" + E(T("Where it keeps its settings")) + "</b><small>" + (LOOK.paths || []).length + "</small>"));
    for (const x of LOOK.paths || []) { const r = el("div", "gt-row", '<div class="l"><code>' + E(x.path) + "</code></div>"); r.appendChild(el("span", "gt-b " + (x.here ? "ok" : "no"), E(x.here ? T("found") : T("would be here")))); c.appendChild(r); }
    if (!(LOOK.paths || []).length) c.appendChild(el("div", "gt-cap", E(T("PCGamingWiki doesn't say where this game keeps its settings."))));
    const row = el("div", "gt-chips"); if ((LOOK.paths || []).length) row.appendChild(btn(T("Copy the paths"), "ghost small", async () => { await N.gset("copy", { text: LOOK.paths.map((x) => x.path).join("\r\n") }); say(T("Copied.")); }));
    for (const it of (LOOK.items || []).slice(1, 6)) row.appendChild(btn(it.name, "ghost small", async () => { const r = await N.gset("lookup", { title: it.name }); LOOK = Object.assign({}, LOOK, { name: it.name, paths: r && r.ok ? r.paths : [], err: r && !r.ok ? r.error : "" }); drawSide(); }));
    c.appendChild(row);
  }
  // ---------------------------------------------------------------- the chosen game (right)
  const LABELS = { ResolutionSizeX: "Resolution", LastUserConfirmedResolutionSizeX: "Last confirmed resolution", DesiredScreenWidth: "Wanted resolution", FullscreenMode: "Window mode", LastConfirmedFullscreenMode: "Last confirmed window mode", PreferredFullscreenMode: "Preferred window mode", bUseVSync: "V-Sync", FrameRateLimit: "Frame rate limit", bUseHDRDisplayOutput: "HDR", HDRDisplayOutputNits: "HDR brightness", bUseDynamicResolution: "Dynamic resolution",
    "sg.ResolutionQuality": "Resolution scale", "sg.ViewDistanceQuality": "View distance", "sg.AntiAliasingQuality": "Anti-aliasing", "sg.ShadowQuality": "Shadows", "sg.GlobalIlluminationQuality": "Global illumination", "sg.ReflectionQuality": "Reflections", "sg.PostProcessQuality": "Post-processing", "sg.TextureQuality": "Textures", "sg.EffectsQuality": "Effects", "sg.FoliageQuality": "Foliage", "sg.ShadingQuality": "Shading",
    "r.MotionBlurQuality": "Motion blur", "r.DepthOfFieldQuality": "Depth of field", "r.SceneColorFringeQuality": "Chromatic aberration", "r.Tonemapper.GrainQuantization": "Film grain", "r.DefaultFeature.MotionBlur": "Motion blur", "Screenmanager Fullscreen mode": "Window mode" };
  const nice = (k) => { const kk = k.replace(/_h\d+$/, ""); if (LABELS[kk]) return T(LABELS[kk]); let s = kk.replace(/^(sg|r|t)\./, "").replace(/^b(?=[A-Z])/, "").replace(/[_.]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").trim().toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1); };
  const QUAL = ["Low", "Medium", "High", "Epic", "Cinematic"];
  const groupOf = (e) => { const s = e.sect || "", k = e.key;
    if (s && !/^\/Script\//.test(s) && !/GameUserSettings|ScalabilityGroups|SystemSettings/i.test(s)) return s;
    if (/^sg\.|quality|shadow|texture|aniso|antialias|anti_alias|smaa|fxaa|taa|bloom|ambient|ssao|reflection|foliage|effects|lod|draw.?distance|view.?distance|upscal|dlss|fsr|xess|renderer|motion.?blur|depth.?of.?field|grain|gamma|bright/i.test(k)) return T("Graphics");
    if (/resolution|fullscreen|window|vsync|v_sync|frame.?rate|fps|hdr|monitor|display|refresh|widescreen|aspect|fov|field.?of.?view/i.test(k)) return T("Display");
    if (/volume|audio|sound|music|voice|subtitle/i.test(k)) return T("Sound");
    if (/sensitiv|invert|mouse|controller|gamepad|key|bind|input|vibrat|rumble|deadzone/i.test(k)) return T("Controls");
    return T("Other"); };
  async function drawSide() {
    const box = $("gtSide"), tick = (drawSide.n = (drawSide.n || 0) + 1);
    if (LOOK) { box.innerHTML = ""; return drawLook(box); }
    const g = game();
    if (!g) { box.innerHTML = ""; box.appendChild(el("div", "gt-card", '<div class="gt-cap">' + E(T("Pick a game on the map to see and change its settings.")) + "</div>")); return; }
    if (SEL.file && !g.files.some((f) => f.file === SEL.file)) SEL.file = "";
    if (!SEL.file && g.files[0]) SEL.file = g.files[0].file;
    const f = g.files.find((y) => y.file === SEL.file);
    if (f && (!OPEN || OPEN.file !== f.file)) { const r = await N.gset("read", { file: f.file }); if (tick !== drawSide.n) return; OPEN = Object.assign({ file: f.file }, r && r.ok ? r : { entries: [], text: "", err: (r && r.error) || "" }); EDITS = {}; }
    box.innerHTML = "";
    // the header: what the game is, and its buttons
    const last = Math.max(0, ...g.files.map((x) => x.mtime || 0));
    const h = el("div", "gt-head"); h.appendChild(el("div", "gt-ic", E(initials(g.name))));
    const sub = [g.engine ? (g.engine === "Unreal" ? "Unreal Engine" : g.engine) : "", g.store || "", g.files.length ? g.files.length + " " + T(g.files.length > 1 ? "settings files" : "settings file") : T("no settings file found"), last ? T("last changed") + " " + when(last) : ""].filter(Boolean).join(" · ");
    h.appendChild(el("div", "gt-ht", "<b>" + E(g.name) + "</b><small>" + E(sub) + "</small>"));
    const hb = el("div", "gt-hb"); h.appendChild(hb);
    if (f && f.kind !== "reg") hb.appendChild(btn(T("Open the folder"), "ghost small", () => N.gset("show", { file: f.file })));
    const nb = OPEN && f && OPEN.backups ? OPEN.backups.length : 0;
    if (f) hb.appendChild(btn(T("Backups") + " (" + nb + ")", "ghost small" + (BAKS ? " on" : ""), () => { BAKS = !BAKS; drawSide(); }));
    const save = btn(T("Save changes"), "small", () => doSave(g, f, save)); save.disabled = true; if (f) hb.appendChild(save);
    const x = btn("✕", "ghost small", async () => { await N.gset("hide", { key: g.key, hide: true }); SEL = { game: "", file: "" }; load(true); }); x.title = T("Hide this game here"); x.setAttribute("aria-label", T("Hide this game here")); hb.appendChild(x);
    box.appendChild(h);
    const mark = () => { save.disabled = !Object.keys(EDITS).length; };
    if (g.running) box.appendChild(el("div", "gt-warn", E(T("The game is running: a change you save waits, and is written as soon as it closes."))));
    if ((IX.pending || []).some((p) => p.game === g.key)) box.appendChild(el("div", "gt-warn", E(T("A change is waiting for the game to close."))));
    // presets (owner 12-11, queue Q007): all this game's settings files under a name, switched in one click
    if (g.files.some((y) => y.kind !== "reg")) {
      const pr = el("div", "gt-pre"); pr.appendChild(el("b", null, E(T("Presets"))));
      const q = await N.gset("presets", { game: g.key }); if (tick !== drawSide.n) return;
      for (const p of (q && q.list) || []) {
        const w = el("span", "gt-prc"), u = btn(p.name, "ghost small", async () => {
          const r = await N.gset("presetUse", { game: g.key, name: p.name }); if (!r || !r.ok) { say((r && r.error) || T("Couldn't save."), true); return; }
          say(r.failed.length ? T("Not done: {l}").replace("{l}", r.failed.join("; ")) : r.waiting ? T("The game is running: {p} is set as soon as it closes.").replace("{p}", p.name) : r.done ? T("{p} is set. A copy of each file as it was is in Backups.").replace("{p}", p.name) : T("{p} is already set.").replace("{p}", p.name), !!r.failed.length);
          OPEN = null; load(true); });
        u.title = T("Use these settings") + " (" + p.n + " " + T(p.n > 1 ? "files" : "file") + ")";
        const d = btn("✕", "ghost small gt-prx", async () => { if (!await (window.agConfirm || window.confirm)(T("Delete the preset {p}? The game's files stay as they are.").replace("{p}", p.name))) return; await N.gset("presetDel", { game: g.key, name: p.name }); drawSide(); });
        d.title = T("Delete the preset {p}").replace("{p}", p.name); d.setAttribute("aria-label", d.title);
        w.appendChild(u); w.appendChild(d); pr.appendChild(w);
      }
      const names = ((q && q.list) || []).map((p) => p.name);
      pr.appendChild(btn("+ " + T("Save as a preset"), "ghost small", async () => {
        const n = await (window.agPrompt || window.prompt)(T("A name for this game's settings as they are now (they can be put back in one click):"), names.includes("Performance") ? (names.includes("Quality") ? "" : "Quality") : "Performance");
        if (n == null || !String(n).trim()) return;
        if (names.includes(String(n).trim()) && !await (window.agConfirm || window.confirm)(T("Replace the preset {p} with the settings as they are now?").replace("{p}", String(n).trim()))) return;
        const r = await N.gset("presetSave", { game: g.key, name: String(n).trim(), files: g.files.map((y) => y.file) });
        say(r && r.ok ? T("Saved the preset {p}.").replace("{p}", String(n).trim()) : (r && r.error) || T("Couldn't save."), !(r && r.ok)); drawSide(); }));
      box.appendChild(pr);
    }
    // the files, as chips
    const fl = el("div", "gt-files");
    for (const y of g.files) { const d = y.kind === "reg" ? "" : descOf(y), b = el("button", "ghost" + (y.file === SEL.file ? " on" : ""), E(y.kind === "reg" ? T("Registry") : base(y.file)) + (y.changed ? " •" : "") + (d ? "<span>" + E(d) + "</span>" : "")); b.type = "button"; b.title = y.file; b.onclick = () => { SEL.file = y.file; OPEN = null; VIEW = "set"; EDITS = {}; drawSide(); }; fl.appendChild(b); }
    fl.appendChild(btn("+ " + T("Add a file"), "ghost", () => add(false, g.key))); fl.appendChild(btn("+ " + T("Add a folder"), "ghost", () => add(true, g.key)));
    box.appendChild(fl);
    if (!f) { const c = el("div", "gt-card"); c.appendChild(el("div", "gt-cap", E((g.would || []).length ? T("Not installed. Where its files would be:") : T("No settings file found for this game.")))); for (const w of g.would || []) c.appendChild(el("div", "gt-row", '<div class="l"><code>' + E(w.path) + '</code></div><span class="gt-b no">' + E(T("would be here")) + "</span>")); box.appendChild(c); return; }
    if (OPEN.err) { box.appendChild(el("div", "gt-card", '<div class="gt-cap">' + E(OPEN.err) + "</div>")); return; }
    // where it is, and how to see it
    const sb = el("div", "gt-sub"); sb.appendChild(el("code", "", E(f.file)));
    if (f.kind !== "reg") { const sg = el("div", "gt-opts"); for (const [v, l] of [["set", T("Settings")], ["raw", T("The file")]]) { const b = btn(l, v === VIEW ? "on" : ""); b.onclick = () => { VIEW = v; drawSide(); }; sg.appendChild(b); } sb.appendChild(sg);
      const ro = el("label", "gt-chk", '<input type="checkbox"> ' + E(T("Read-only"))); ro.firstChild.checked = !!OPEN.ro; ro.firstChild.onchange = async (ev) => { await N.gset("readonly", { file: f.file, on: ev.target.checked }); OPEN.ro = ev.target.checked; say(ev.target.checked ? T("The game can't change this file now.") : T("The game can change this file again.")); }; sb.appendChild(ro); }
    sb.appendChild(btn(T("Undo my edits"), "ghost small", () => { EDITS = {}; drawSide(); }));
    box.appendChild(sb);
    // backups (from the header button)
    if (BAKS) { const c = el("div", "gt-card"); c.appendChild(el("div", "gt-ch", "<b>" + E(T("Backups")) + "</b><small>" + E(T("a copy before every save")) + "</small>"));
      if (!nb) c.appendChild(el("div", "gt-cap", E(T("None yet for this file."))));
      for (const n of (OPEN.backups || []).slice(0, 12)) { const r = el("div", "gt-row", '<div class="l"><b>' + E(n.replace(/\.[^.]+$/, "").replace(/^(\d{4}-\d\d-\d\d)-(\d\d)-(\d\d)-(\d\d)$/, "$1 $2:$3")) + "</b></div>");
        r.appendChild(btn(T("Put back"), "ghost small", async () => { const ok = window.agConfirm ? await agConfirm(T("Put this copy back? The file as it is now is kept as a backup first."), T("Put back"), T("Cancel")) : true; if (!ok) return; const r2 = await N.gset("restore", { file: f.file, name: n, game: g.key }); if (r2 && r2.ok) { say(T("Put back.")); OPEN = null; load(true); } else say((r2 && r2.error) || T("Couldn't put it back."), true); })); c.appendChild(r); }
      box.appendChild(c); }
    if (VIEW === "raw" && f.kind !== "reg") { const ta = el("textarea", "gt-raw"); ta.spellcheck = false; ta.value = OPEN.text; ta.oninput = () => { EDITS = { __raw: ta.value }; mark(); }; box.appendChild(ta); return; }
    // the settings, in cards
    const changed = OPEN.changed || {}, groups = new Map(), es = OPEN.entries || [];
    const pairY = (e) => { const m = /^(.*)X$/.exec(e.key); return m && /Resolution|Size/i.test(e.key) ? es.find((y) => y.key === m[1] + "Y" && (y.sect || "") === (e.sect || "")) : null; };
    const skip = new Set(); for (const e of es) { const y = pairY(e); if (y) skip.add(y); }
    for (const e of es) { if (skip.has(e)) continue; const gname = groupOf(e); if (!groups.has(gname)) groups.set(gname, []); groups.get(gname).push(e); }
    const order = [T("Display"), T("Graphics"), T("Sound"), T("Controls")];
    const gl = [...groups.keys()].sort((a, b) => ((order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99)));
    const setE = (e, v) => { const id = (e.sect || "") + "\u0001" + e.key; if (String(v) === String(e.val)) delete EDITS[id]; else EDITS[id] = { sect: e.sect, key: e.key, val: String(v), type: e.type }; mark(); };
    for (const gn of gl) {
      const list = groups.get(gn), c = el("div", "gt-card"); c.appendChild(el("div", "gt-ch", "<b>" + E(gn) + "</b><small>" + list.length + " " + E(T(list.length > 1 ? "settings" : "setting")) + "</small>"));
      for (const e of list) {
        const was = changed[(e.sect ? e.sect + " / " : "") + e.key], v = String(e.val), y = pairY(e), k = e.key.replace(/_h\d+$/, "");
        const r = el("div", "gt-row" + (was ? " ch" : "")); r.title = was ? T("Changed by you, was {v}").replace("{v}", was.from) : "";
        r.appendChild(el("div", "l", "<b>" + E(nice(e.key)) + (was ? " · " + E(T("changed")) : "") + "</b><code>" + E(y ? e.key + " / Y" : e.key) + "</code>"));
        const c2 = el("div", "c"); r.appendChild(c2);
        const num = (val, on, unit) => { const i = el("input"); i.type = "number"; i.step = "any"; i.value = String(val).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, ""); i.oninput = () => on(i.value); c2.appendChild(i); if (unit) c2.appendChild(el("span", "u", E(unit))); return i; };
        if (y) { num(v, (nv) => setE(e, nv)).style.width = "84px"; c2.appendChild(el("span", "u", "×")); num(y.val, (nv) => setE(y, nv)).style.width = "84px"; }
        else if (/FullscreenMode$|^Screenmanager Fullscreen mode|window.?mode/i.test(k) && /^[0-3]$/.test(v)) {
          const names = /^Screenmanager/.test(k) ? [[0, "Fullscreen"], [1, "Borderless"], [3, "Window"]] : [[0, "Fullscreen"], [1, "Borderless"], [2, "Window"]], o = el("div", "gt-opts");
          for (const [n, l] of names) { const b = btn(T(l), String(n) === v ? "on" : ""); b.onclick = () => { o.querySelectorAll("button").forEach((z) => z.classList.toggle("on", z === b)); setE(e, n); }; o.appendChild(b); } c2.appendChild(o);
        }
        else if (/^(true|false)$/i.test(v) || (/^[01]$/.test(v) && /^b[A-Z]|enable|enabled|vsync|v_sync|show|use|allow|disable|fullscreen|blur|widescreen|smaa|fxaa|hdr|latency|textures|edges|invert|subtitles/i.test(k))) {
          const lb = el("label", "tg", '<input type="checkbox"><i></i>'), cb = lb.firstChild; cb.checked = /^(true|1)$/i.test(v);
          cb.onchange = () => setE(e, /^[01]$/.test(v) ? (cb.checked ? "1" : "0") : (cb.checked ? (/^[TF]/.test(v) ? "True" : "true") : (/^[TF]/.test(v) ? "False" : "false"))); c2.appendChild(lb);
        } else if (/^sg\.(?!Resolution)/.test(k) && /^[0-4]$/.test(v)) {
          const s = el("div", "gt-sl", '<input type="range" min="0" max="4" step="1"><b></b>'), rg = s.firstChild, lb = s.lastChild; rg.value = v; lb.textContent = T(QUAL[+v]);
          rg.oninput = () => { lb.textContent = T(QUAL[+rg.value]); setE(e, rg.value); }; c2.appendChild(s);
        } else if (/^-?\d+(\.\d+)?$/.test(v)) num(v, (nv) => setE(e, nv), /FrameRateLimit|fps|framerate/i.test(k) ? "FPS" : /ResolutionQuality|scale|percent/i.test(k) ? "%" : "");
        else { const i = el("input", "wide"); i.type = "text"; i.value = v; i.spellcheck = false; i.oninput = () => setE(e, i.value); c2.appendChild(i); }
        c.appendChild(r);
      }
      box.appendChild(c);
    }
    if (!es.length) box.appendChild(el("div", "gt-card", '<div class="gt-cap">' + E(T("No settings could be read as a list in this file: open it as The file.")) + "</div>"));
    // hidden settings for its engine
    const hid = ((HIDDEN || {})[g.engine] || []).filter((hh) => (hh.file instanceof RegExp ? hh.file : new RegExp(hh.file.source || hh.file, "i")).test(f.file));
    if (hid.length) { const c = el("div", "gt-card"); c.appendChild(el("div", "gt-ch", "<b>" + E(T("Hidden settings")) + "</b><small>" + E(g.engine) + "</small>"));
      for (const hh of hid) { const now = es.find((e) => e.key === hh.key && (e.sect || "") === (hh.sect || "")), set = now && String(now.val) === String(hh.val);
        const r = el("div", "gt-row", '<div class="l"><b>' + E(T(hh.what)) + "</b><code>" + E(hh.key + " = " + hh.val) + (now ? " · " + E(T("now {v}").replace("{v}", now.val)) : "") + "</code></div>");
        const b = btn(set ? T("Set") : T("Use it"), "ghost small", () => { EDITS[(hh.sect || "") + "\u0001" + hh.key] = { sect: hh.sect, key: hh.key, val: hh.val }; doSave(g, f, save); }); b.disabled = !!set; r.appendChild(b);
        // the same in every game of this engine (owner 12-11, queue Q007): asks first, with the list of games and files
        r.appendChild(btn(T("All {e} games").replace("{e}", g.engine), "ghost small", () => engineAll(g.engine, hh)));
        c.appendChild(r); }
      box.appendChild(c); }
  }
  async function doSave(g, f, b) {
    const keys = Object.keys(EDITS); if (!keys.length || !f) return; b.disabled = true;
    const a = { file: f.file, game: g.key }; if (EDITS.__raw != null) a.text = EDITS.__raw; else a.set = keys.map((k) => EDITS[k]);
    const r = await N.gset("save", a);
    if (r && r.ok) { say(r.waiting ? T("The game is running: the change is written as soon as it closes.") : T("Saved. A copy of the file as it was is in Backups.")); EDITS = {}; OPEN = null; load(true); }
    else { say((r && r.error) || T("Couldn't save."), true); b.disabled = false; }
  }
  async function engineAll(engine, hh) {
    const q = await N.gset("engine", { engine, sect: hh.sect, key: hh.key });
    if (!q || !q.ok) { say((q && q.error) || T("Couldn't read the games."), true); return; }
    if (!q.list.length) { say(T("No {e} game here has that file.").replace("{e}", engine), true); return; }
    const names = q.list.map((x) => "• " + x.name + ": " + x.file.split(/[\\/]/).pop());
    if (!await (window.agConfirm || window.confirm)(T("Set {k} = {v} in every {e} game?").replace("{k}", hh.key).replace("{v}", hh.val).replace("{e}", engine) + "\n\n" + T(hh.what) + "\n\n" + names.slice(0, 15).join("\n") + (names.length > 15 ? "\n" + T("…and {n} more").replace("{n}", names.length - 15) : "") + "\n\n" + T("Each file is copied to Backups first; a game that's running gets it when it closes."))) return;
    const r = await N.gset("engine", { engine, sect: hh.sect, key: hh.key, go: true });
    if (!r || !r.ok) { say((r && r.error) || T("Couldn't save."), true); return; }
    say(T("Done in {n} games.").replace("{n}", r.done) + (r.waiting ? " " + T("{n} more when they close.").replace("{n}", r.waiting) : "") + (r.failed.length ? " " + T("Not done: {l}").replace("{l}", r.failed.join("; ")) : ""), !!r.failed.length);
    load(true);
  }
  async function add(folder, key) { const r = await N.gset("add", { folder, key }); if (r && r.ok) load(true); }
  // ---------------------------------------------------------------- the bar
  let qt = 0; $("gtQ").addEventListener("input", () => { clearTimeout(qt); qt = setTimeout(() => { Q = $("gtQ").value.trim(); drawMap(); }, 120); });
  $("gtShow").querySelectorAll("button").forEach((b) => (b.onclick = () => { SHOW = b.dataset.v; $("gtShow").querySelectorAll("button").forEach((z) => z.classList.toggle("on", z === b)); drawMap(); }));
  $("gtOnly").addEventListener("change", () => { ONLY = $("gtOnly").checked; drawMap(); });
  $("gtAgain").onclick = () => { OPEN = null; load(true); };
  $("gtAddF").onclick = () => add(false, ""); $("gtAddD").onclick = () => add(true, "");
  $("gtBak").onclick = () => N.gset("backups");
  // Settings → Game settings
  async function settingsCard() {
    const s = await N.gset("settings"); if (!s) return;
    for (const [id, k] of [["gtLookupSet", "lookup"], ["gtReadOnlySet", "readOnly"], ["gtWaitSet", "wait"]]) { const c = $(id); if (!c) continue; c.checked = !!s[k]; c.onchange = async () => { await N.gset("settings", { set: { [k]: c.checked } }); IX = null; }; }
    const kp = $("gtKeepSet"); if (kp) { kp.innerHTML = ""; for (const n of [3, 5, 10, 25]) { const b = btn(String(n), s.keep === n ? "on" : ""); b.onclick = async () => { await N.gset("settings", { set: { keep: n } }); settingsCard(); }; kp.appendChild(b); } }
  }
  settingsCard();
  window.gtShown = () => { if (!IX) load(false); else draw(); };
})();
