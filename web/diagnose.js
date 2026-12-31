/* aGoldenDiagnose: the page. Games being watched, the reports, and reading one report.
 * The watching and collecting happen in the app itself (desktop/watch.js + the helper); analyze.js reads a report. */
/* "Made with" line (owner 12-06): pictures and texts made to share can carry a small line saying which app made them, with
   its public page. Chosen before sharing with the "Add a 'Made with' link" tick box beside the share buttons (remembered).
   Your copy: ticked at first; public copies: not ticked (MADE_DEFAULT false). */
const MADE = { app: "aGoldenDiagnose", link: "github.com/SirGoldenTaco/agoldendiagnose-app" }, MADE_DEFAULT = false;
const madeOn = () => { try { const v = localStorage.getItem("agMadeWith"); return v == null ? MADE_DEFAULT : v === "1"; } catch (e) { return MADE_DEFAULT; } };
const madeSet = (on) => { try { localStorage.setItem("agMadeWith", on ? "1" : "0"); } catch (e) {} };
const madeLine = () => "Made with " + MADE.app + " · " + MADE.link;
const madeText = (t) => madeOn() ? String(t).replace(/\s+$/, "") + "\n\n" + madeLine() : t;
/* the line on a small plate in the bottom-right corner of a picture, in the app's own look */
/* the tick box, put after a row of share buttons */
function madeBox(after) {
  if (!after) return; const old = document.getElementById("agMadeBox"); if (old) old.remove();
  const l = document.createElement("label"); l.id = "agMadeBox"; l.title = "Adds \"" + madeLine() + "\" to what you save, copy or share";
  l.style.cssText = "display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--dim,#9aa1ad);cursor:pointer;user-select:none;margin:0 4px";
  l.innerHTML = '<input type="checkbox" style="accent-color:#e3b341;width:15px;height:15px;margin:0"> Add a "Made with" link';
  const i = l.querySelector("input"); i.checked = madeOn(); i.onchange = () => madeSet(i.checked);
  after.insertAdjacentElement("afterend", l);
}
"use strict";
const D = window.Diagnose, N = (window.native && window.native.diag) || null;
const PHONE = /Android/i.test(navigator.userAgent);
let REPGALL = false;
const plain = (e) => String((e && e.message) || e || "Something went wrong.").replace(/^Error:\s*/, "");
let toastTimer = 0;
function toast(text, bad, ms) { const t = $("toast"); t.textContent = text; t.className = bad ? "bad" : ""; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), ms || 3500); }
const guard = (fn) => async (...a) => { try { await fn(...a); } catch (e) { toast(plain(e), true, 6000); alog("error: " + plain(e)); } };
const when = (ms) => { const d = new Date(ms), now = new Date(), same = d.toDateString() === now.toDateString(), y = new Date(now - 864e5).toDateString() === d.toDateString(); return (same ? "Today" : y ? "Yesterday" : d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric" })) + " " + d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }); };
const ago = (ms) => { const s = (Date.now() - ms) / 1000; return s < 90 ? "just now" : s < 3600 ? Math.round(s / 60) + " min ago" : s < 86400 ? Math.round(s / 3600) + " h ago" : Math.round(s / 86400) < 2 ? "1 day ago" : Math.round(s / 86400) + " days ago"; };
const KIND = { crash: "Crash", gpu: "Graphics", vram: "Video memory", oom: "Out of memory", hang: "Froze", error: "Error exit", start: "Won't start", pc: "PC crash", normal: "Normal", unknown: "Unknown" };
const badge = (k) => { const b = el("span", "badge k-" + k, KIND[k] || k); return b; };
const btn = (cls, text, fn, title) => { const b = el("button", cls, text); b.type = "button"; if (title) b.title = title; b.onclick = guard(fn); return b; };

let ST = { ok: false, helper: false, games: [], reports: [], settings: {}, ignore: [] };
/* A search box on every list that can get long (6 or more entries): it filters the entries as you type (every word must
 * appear). What you typed, and the typing cursor, stay when the app redraws the list. */
const LSQ = {}; let LSFOCUS = "";
function listSearch(box, itemSel, key, placeholder) {
  const items = Array.from(box.querySelectorAll(":scope > " + itemSel));
  let inp = box.querySelector(":scope > input.lsearch"), none = box.querySelector(":scope > .lsnone");
  if (items.length < 6 && !LSQ[key]) { if (inp) inp.remove(); if (none) none.remove(); return; }
  if (!inp) {
    inp = document.createElement("input"); inp.type = "search"; inp.className = "lsearch"; inp.placeholder = placeholder || "Search"; inp.autocomplete = "off"; inp.spellcheck = false;
    box.insertBefore(inp, items[0] || null);
    none = el("div", "kv lsnone"); none.hidden = true; box.insertBefore(none, items[0] ? items[0] : null);
  }
  inp.value = LSQ[key] || "";
  const apply = () => {
    const words = String(inp.value).toLowerCase().split(/\s+/).filter(Boolean); let shown = 0;
    for (const it of items) { const ok = !words.length || words.every((w) => it.textContent.toLowerCase().includes(w)); it.style.display = ok ? "" : "none"; if (ok) shown++; }
    none.hidden = shown > 0 || !words.length; none.textContent = "Nothing matches “" + inp.value.trim() + "”.";
  };
  inp.oninput = () => { LSQ[key] = inp.value; apply(); };
  inp.onfocus = () => (LSFOCUS = key); inp.onblur = () => setTimeout(() => { if (LSFOCUS === key && inp.isConnected) LSFOCUS = ""; }, 0);   // a redraw removes the box: that is not you leaving it
  inp.onkeydown = (e) => { if (e.key === "Escape" && inp.value) { e.stopPropagation(); inp.value = ""; LSQ[key] = ""; apply(); } };
  apply();
  if (LSFOCUS === key) { inp.focus({ preventScroll: true }); const n = inp.value.length; try { inp.setSelectionRange(n, n); } catch (e) {} }
}
let repFilter = "", repQuery = "", repOpen = false, OPEN = null, REPUNDO = null;      // REPUNDO: the last archiving, for Undo           // OPEN: the report being read

/* ---------------------------------------------------------------- Games */
async function refresh() {
  if (!N) { $("bannerText").textContent = "aGoldenDiagnose watches games in its Windows app. This page alone can't."; $("banner").className = "banner bad"; return; }
  ST = await N.state();
  drawGames(); drawReports(); drawSettings();
}
let SELG = "";          // the game shown under the table
try { SELG = store.get("selGame", "") || ""; } catch (e) {}
let RENAMING = "", GPAGE = -1;          // GPAGE: the shelf page shown (-1: the one with the chosen game)
/* the drawer reaches down to the bottom of the window */
function fitDraw() { const d = document.querySelector("#games > .gdraw"); if (!d || !d.isConnected || !d.offsetParent) return; d.style.minHeight = ""; d.classList.remove("fit"); if (getComputedStyle(d).gridTemplateColumns.trim().split(/\s+/).length < 2) return;      /* (12-20) one column (a narrow window or big text): the panel grows with what is in it; the fixed height put "What happened" over the game's buttons */ const r = d.getBoundingClientRect(), bar = [...document.querySelectorAll("body > *")].filter((x) => { const cs = getComputedStyle(x); return cs.position === "fixed" && x.getBoundingClientRect().top > innerHeight - 80 && x.offsetHeight < 80; }).reduce((m, x) => Math.max(m, innerHeight - x.getBoundingClientRect().top), 0); d.style.minHeight = Math.max(innerHeight - r.top - Math.max(bar, 46) - 72, 320) + "px"; d.classList.add("fit"); }   // at least this tall, taller when the game's readings and buttons need it (.gdraw.fit); what happened scrolls inside it when it is longer          // the game whose name is being edited: the list holds still meanwhile
function drawGames() {
  if (RENAMING && document.querySelector(".g.renaming")) return;
  const running = ST.games.filter((g) => g.running), bn = $("banner");
  bn.className = "banner" + (ST.helper ? "" : " bad");
  $("bannerText").textContent = !ST.ok ? "Watching games only works on Windows." : !ST.helper ? "The watcher isn't running. It restarts by itself in a few seconds; if this stays, restart aGoldenDiagnose."
    : running.length ? "Watching " + [...new Set(running.map((g) => g.name))].join(", ") : ST.settings.auto ? "Ready. Start a game and it is picked up by itself." : "Ready. Watching the games listed below when they start.";
  const box = $("games"); box.textContent = "";
  $("gamesMsg").hidden = ST.games.length > 0;
  const gameCard = (g) => {
    const c = el("div", "g" + (g.running ? " run" : "")); c.dataset.key = g.key;
    const top = el("div", "top"); top.appendChild(gAv(g, "gav big")); top.appendChild(el("span", "nm", g.name)); top.appendChild(el("span", "exe", g.exe));
    top.appendChild(el("span", "grow")); top.appendChild(gState(g));
    if (g.last) { const b = badge(g.last.kind); b.title = g.last.title + " · " + when(g.last.end); top.appendChild(b); }
    c.appendChild(top);
    const sub = el("div", "kv"); sub.textContent = g.running ? "Playing now · started " + ago(g.running.since) + (g.running.title && g.running.title !== g.name ? " · " + g.running.title : "") : !g.watch ? "Not watched" : g.lastSeen ? "Not running · last seen " + ago(g.lastSeen) : "Not running · waiting for it to start";
    c.appendChild(sub);
    if (g.running) { const lv = el("div", "live"); lv.id = "live-" + g.running.pid; c.appendChild(lv); paintLive(lv, g.running); }
    const acts = el("div", "acts");
    if (g.reports) acts.appendChild(btn("", g.reports + " report" + (g.reports > 1 ? "s" : ""), () => { repFilter = g.repKey || g.key; REPLIST = false; closeReport(); show("rep"); drawReports(); }));
    else acts.appendChild(el("span", "kv", "No reports"));
    if (g.reports && aiReady()) acts.appendChild(btn("ghost", "✨ Ask AI about this game", () => askGameAI(g), "All its recent crashes, the fixes tried and how the problem reports changed, read together by the AI you chose in Settings → AI/Internet"));
    acts.appendChild(el("span", "grow"));
    const dump = btn("ghost small", "Crash dumps…", async () => {
      const cur = await N.dumps(g.exe, null), on = !!(cur && cur.on);
      if (!await agConfirm(on ? "Windows is saving a small crash dump whenever " + g.name + " crashes.\n\nTurn that off?" : "Have Windows save a small crash dump whenever " + g.name + " crashes?\n\nThe dump shows exactly which file the crash happened in, and it is added to the report. Windows will ask for administrator rights once.")) return;
      const r = await N.dumps(g.exe, !on); if (!r || !r.ok) throw new Error((r && r.error) || "Windows didn't allow the change."); toast(on ? "Crash dumps are off for " + g.name + "." : "Windows will now save a crash dump when " + g.name + " crashes.", false, 5000);
    }, "A Windows feature (WER LocalDumps), per game");
    if (!/Linux/.test(navigator.userAgent) && !PHONE) acts.appendChild(dump);
    // Rename right in the card (the window can't show the browser's own question box): Enter saves, Esc cancels
    acts.appendChild(btn("ghost small", "Rename", () => {
      RENAMING = g.key; c.classList.add("renaming");
      const nm = top.querySelector(".nm"), inp = el("input"); inp.type = "text"; inp.value = g.name; inp.maxLength = 80; inp.className = "rename"; inp.setAttribute("aria-label", "Name shown for this game");
      const ok = btn("small", "Save", () => done(true)), no = btn("ghost small", "Cancel", () => done(false));
      nm.replaceWith(inp); inp.after(ok, no); inp.focus(); inp.select();
      let busy = false;
      async function done(save) {
        if (busy) return; busy = true;
        const n = inp.value.trim();
        try { if (save && n && n !== g.name) await gameAll(g, { name: n }); }
        finally { RENAMING = ""; c.classList.remove("renaming"); refresh(); }
      }
      inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); done(true); } else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(false); } };
    }));
    if (N.steamfind) acts.appendChild(btn("ghost small", "Choose the game…", () => chooseGame(g, () => refresh()), "The app took it for another game? Choose its name and which game it is on Steam yourself"));
    acts.appendChild(btn("ghost small", g.watch ? "Stop watching" : "Watch", async () => { await gameAll(g, { watch: !g.watch }); refresh(); }));
    acts.appendChild(btn("ghost small gdanger", "Remove", async () => { await gameAll(g, { remove: true }); toast(g.name + " moved to Hidden. It isn't watched any more."); refresh(); }));
    c.appendChild(acts); return c;
  };
  /* The table of games on top (one aligned line per game); under it, the game you clicked: its readings and buttons on
   * the left, and what happened with it (each time it was played, each crash) on the right. */
  if (ST.games.length) {
    const GL = groupGames(ST.games);
    if (!GL.some((g) => g.key === SELG)) SELG = (GL.find((g) => g.running) || GL[0]).key;
    const evsOf = (g) => {
    const evs = [], rn = g.running;
    if (rn) evs.push({ t: Date.now(), cls: "gnow", title: "Playing now", subs: ["Started " + ago(rn.since)].concat(rn.cpu >= 0 ? ["CPU " + Math.round(rn.cpu) + "%"] : [], rn.gpu >= 0 ? ["GPU " + Math.round(rn.gpu) + "%"] : [], rn.gt > 0 ? [tU(rn.gt)] : []) });
    for (const r of ST.reports) if (g.keys.includes(r.key || "")) evs.push({ t: r.end, cls: r.kind === "normal" ? "gok" : "gbad", title: r.kind === "normal" ? "Closed normally" : r.title, subs: (r.end > r.start ? ["Played for " + D.fmtDur(r.end - r.start)] : []).concat(["Report made"]), id: r.id, kind: r.kind });
    for (const h of g.hist || []) evs.push({ t: h.e, cls: "gok", title: "Closed normally", subs: h.e > h.s ? ["Played for " + D.fmtDur(h.e - h.s)] : [] });
    evs.sort((a, b) => (b.cls === "gnow") - (a.cls === "gnow") || b.t - a.t);
    // a game that runs as two programs ends twice at the same moment: one line (the one with a report, or the first)
    for (let i = evs.length - 1; i > 0; i--) { const a = evs[i - 1], b = evs[i]; if (g.keys.length > 1 && a.cls !== "gnow" && Math.abs(a.t - b.t) < 20000 && (a.cls === b.cls || !a.id || !b.id)) evs.splice(a.cls === "gbad" || (a.id && b.cls !== "gbad") ? i : i - 1, 1); }
    for (const x of evs) x.g = g; return evs;
    };
    const dayOf = (ms) => { const d = new Date(ms), now = new Date(); return d.toDateString() === now.toDateString() ? "Today" : new Date(now - 864e5).toDateString() === d.toDateString() ? "Yesterday" : d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric" }); };
    const drawFeed = (feed, evs, max) => { let lastDay = "";
    for (const x of evs.slice(0, max || 40)) {
      const e = el("div", "gev " + x.cls), day = dayOf(x.t); e.dataset.day = day;
      if (day !== lastDay) { const dh = el("div", "gday", day); dh.dataset.day = day; feed.appendChild(dh); lastDay = day; }
      e.appendChild(el("time", null, new Date(x.t).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }))); e.appendChild(el("i"));
      const b = el("div", "gb"); const tl = el("div", "gtl"); tl.appendChild(el("b", null, x.g.name)); tl.appendChild(el("span", "gsep", "·")); tl.appendChild(el("span", "gwt", x.title)); if (x.kind && x.kind !== "normal") tl.appendChild(badge(x.kind)); b.appendChild(tl);
      if (x.subs && x.subs.length) { const sm = el("div", "gsub"); x.subs.forEach((t, i) => { if (i) sm.appendChild(el("span", "gsep", "·")); sm.appendChild(el("small", null, t)); }); b.appendChild(sm); }
      e.appendChild(b);
      if (x.id) e.appendChild(btn(x.cls === "gbad" ? "small" : "ghost small", "Open the report", () => { show("rep"); return openReport(x.id); }));
      feed.appendChild(e);
    } };
    if (PHONE) {
      /* Phone and tablet: what happened, day by day, for every game; the games are chips on top to see only one. */
      let only = store.get("selGameP", "all"); if (!GL.some((g) => g.key === only)) only = "all";
      const chips = el("div", "gchips"), pickG = (k) => { store.set("selGameP", k); drawGames(); };
      chips.appendChild(btn("gchip" + (only === "all" ? " on" : ""), "All", () => pickG("all")));
      for (const g of GL) { const c = btn("gchip" + (only === g.key ? " on" : "") + (g.running ? " run" : ""), "", () => pickG(g.key)); c.appendChild(gAv(g, "gav")); c.appendChild(el("span", null, g.name)); chips.appendChild(c); }
      box.appendChild(chips);
      const one = GL.find((g) => g.key === only);
      if (one) { const card = gameCard(one); if (!one.running) card.insertBefore(el("div", "kv gnote", "Not running right now. Its readings show here while it runs."), card.querySelector(".acts")); box.appendChild(card); }
      let evs = []; for (const g of one ? [one] : GL) evs = evs.concat(evsOf(g));
      evs.sort((a, b) => (b.cls === "gnow") - (a.cls === "gnow") || b.t - a.t);
      const wrap = el("div", "gwhat gphone"), feed = el("div", "gfeed");
      if (!evs.length) feed.appendChild(el("div", "kv", one ? "Nothing recorded yet for this game. From now on, each time it is played and each crash shows here." : "Nothing recorded yet. Each time a game is played and each crash shows here."));
      drawFeed(feed, evs, 60);
      if (one && (one.hist || []).length) wrap.appendChild(btn("ghost small", "Clear the normal sessions", async () => { await gameAll(one, { histClear: true }); refresh(); }));
      wrap.appendChild(feed); listSearch(feed, ".gev", "gameFeed", "Search what happened");
      { const inp = feed.querySelector(":scope > input.lsearch"), days = () => feed.querySelectorAll(".gday").forEach((d) => { d.style.display = [...feed.querySelectorAll(".gev")].some((e) => e.dataset.day === d.dataset.day && e.style.display !== "none") ? "" : "none"; }); if (inp) { feed.insertBefore(inp, feed.firstChild); inp.addEventListener("input", days); days(); } }
      box.appendChild(wrap);
    } else {
    /* Computer: a shelf of game covers (like a game launcher), the one you click opens in the drawer under it (owner pick G). */
    const shelf = el("div", "gshelf");
    for (const g of GL) {
      const hue = gHue(g), p = el("div", "gpost" + (g.key === SELG ? " sel" : "") + (g.running ? " run" : "") + (!g.watch ? " off" : "")); p.dataset.key = g.key; p.tabIndex = 0; p.setAttribute("role", "button");
      p.style.background = "linear-gradient(160deg,hsl(" + hue + ",55%,46%),hsl(" + hue + ",45%,26%) 60%,#0b0c10)";
      p.title = g.name + " · " + g.exe + (g.keys.length > 1 ? " + " + g.others.join(", ") : "");
      p.appendChild(el("span", "ini", gAv(g, "").textContent));
      // its cover picture (yours, else Steam, Epic, GOG or the Steam store by name: Settings → Game covers); none: its letters stay
      paintCover(p, g);
      if (g.running) p.appendChild(el("span", "bdg ok", "Playing"));
      else if (g.last && g.last.kind !== "normal") { const b = el("span", "bdg", g.reports ? g.reports + " report" + (g.reports > 1 ? "s" : "") : "Problem"); b.title = g.last.title + " · " + when(g.last.end); p.appendChild(b); }
      else if (g.reports) p.appendChild(el("span", "bdg dim", g.reports + " report" + (g.reports > 1 ? "s" : "")));
      p.appendChild(el("b", null, g.name));
      p.appendChild(el("small", null, g.running ? "Started " + ago(g.running.since) : !g.watch ? "Not watched" : g.lastSeen ? "Last seen " + ago(g.lastSeen) : "Waiting for it to start"));
      const sel = () => { if (RENAMING) return; SELG = g.key; store.set("selGame", SELG); drawGames(); };
      p.oncontextmenu = (e) => { e.preventDefault(); gameMenu(g, e.clientX, e.clientY); };
      p.onclick = sel; p.onkeydown = (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === p) { e.preventDefault(); sel(); } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const n = e.key === "ArrowRight" ? p.nextElementSibling : p.previousElementSibling; if (n && n.classList.contains("gpost")) { if (n.classList.contains("pgoff")) { GPAGE += e.key === "ArrowRight" ? 1 : -1; shelf._pages && shelf._pages(); } n.focus(); } } };
      shelf.appendChild(p);
    }
    /* two rows of covers across the whole width; more than that: ‹ › page through them (the wheel too), "2 / 3" between */
    const sw = el("div", "gshelfw"), nav = el("div", "gsnav"), prev = btn("ghost small gsarr", "‹", () => go(-1), "Previous games"), next = btn("ghost small gsarr", "›", () => go(1), "More games"), pn = el("span", "gspn");
    const mid = el("div", "gsmid"); mid.appendChild(shelf); sw.appendChild(prev); sw.appendChild(mid); sw.appendChild(next); box.appendChild(sw);
    listSearch(shelf, ".gpost", "games", "Search games");
    { const inp = shelf.querySelector(":scope > input.lsearch"); if (inp) { nav.appendChild(inp); inp.addEventListener("input", () => { GPAGE = 0; pages(); }); } }
    nav.appendChild(el("span", "grow")); nav.appendChild(pn); box.insertBefore(nav, sw);
    // covers per page: two rows across the box around the shelf (its own width isn't final when first measured, which gave
    // one row per page), counted again whenever that box changes width
    const per = () => { const w = mid.clientWidth || shelf.clientWidth || 1; return Math.max(1, Math.floor((w + 14) / (150 + 14))) * 2; };
    try { let lw = 0; new ResizeObserver(() => { const w = mid.clientWidth; if (w && w !== lw) { lw = w; pages(); } }).observe(mid); } catch (e) { }
    function pages() {
      const all = [...shelf.querySelectorAll(".gpost")], vis = all.filter((p) => p.style.display !== "none"), n = per(), np = Math.max(1, Math.ceil(vis.length / n));
      if (GPAGE >= np) GPAGE = np - 1; if (GPAGE < 0) GPAGE = 0;
      for (const p of all) p.classList.add("pgoff"); vis.slice(GPAGE * n, GPAGE * n + n).forEach((p) => p.classList.remove("pgoff"));
      prev.disabled = GPAGE === 0; next.disabled = GPAGE >= np - 1; prev.hidden = next.hidden = np < 2; pn.textContent = np > 1 ? (GPAGE + 1) + " / " + np : ""; sw.classList.toggle("paged", np > 1); shelf.style.minHeight = (205 * 2 + 14 + 4) + "px";   // always two rows of space: the drawer under it never moves (owner 18:47)   // the drawer under it stays put from page to page
    }
    function go(d) { GPAGE += d; pages(); }
    if (GPAGE < 0) { const i = [...shelf.querySelectorAll(".gpost")].findIndex((p) => p.classList.contains("sel")); GPAGE = 0; requestAnimationFrame(() => { GPAGE = Math.max(0, Math.floor(i / per())); pages(); }); }
    requestAnimationFrame(pages);
    sw.addEventListener("wheel", (e) => { if (sw.classList.contains("paged")) { e.preventDefault(); if (!sw._wt) { go(e.deltaY + e.deltaX > 0 ? 1 : -1); sw._wt = setTimeout(() => sw._wt = 0, 350); } } }, { passive: false });
    if (!window._gsRz) { window._gsRz = 1; addEventListener("resize", () => { const sh = document.querySelector(".gshelf"); if (sh && sh.isConnected && sh._pages) sh._pages(); fitDraw(); }); }
    shelf._pages = pages;
    const g = GL.find((x) => x.key === SELG), dr = el("div", "gdraw" + (g.running ? " run" : "")), right = el("div", "gwhat");
    const card = gameCard(g); if (!g.running) card.insertBefore(el("div", "kv gnote", "Not running right now. Its readings show here while it runs."), card.querySelector(".acts"));
    dr.appendChild(card);
    const hd = el("div", "row"); hd.appendChild(el("div", "sec", "What happened with " + g.name)); hd.appendChild(el("span", "grow")); right.appendChild(hd);
    const evs = evsOf(g);
    if ((g.hist || []).length) hd.appendChild(btn("ghost small", "Clear the normal sessions", async () => { await gameAll(g, { histClear: true }); refresh(); }, "Removes the lines for the times it closed normally. Reports are kept: they are removed on the Reports tab."));
    const feed = el("div", "gfeed");
    if (!evs.length) feed.appendChild(el("div", "kv", "Nothing recorded yet for this game. From now on, each time it is played and each crash shows here."));
    drawFeed(feed, evs);
    right.appendChild(feed); listSearch(feed, ".gev", "gameFeed", "Search what happened");
    { const inp = feed.querySelector(":scope > input.lsearch"), days = () => feed.querySelectorAll(".gday").forEach((d) => { d.style.display = [...feed.querySelectorAll(".gev")].some((e) => e.dataset.day === d.dataset.day && e.style.display !== "none") ? "" : "none"; }); if (inp) { feed.before(inp); inp.style.marginBottom = "8px"; inp.addEventListener("input", days); days(); } }
    dr.appendChild(right); box.appendChild(dr); requestAnimationFrame(fitDraw);
    }
  }
  $("ignoredCard").hidden = !ST.ignore.length; const ig = $("ignored"); ig.textContent = "";
  const igOpen = store.get("hiddenOpen", false) === true; $("ignoredBody").hidden = !igOpen; $("ignoredHead").setAttribute("aria-expanded", String(igOpen)); $("ignoredArrow").style.transform = igOpen ? "rotate(90deg)" : ""; $("ignoredTitle").textContent = "Hidden (" + ST.ignore.length + ")";
  $("ignoredHead").onclick = () => { store.set("hiddenOpen", !igOpen); drawGames(); };
  for (const k of ST.ignore) { const r = el("div", "frow"); r.appendChild(el("div", "t", k)); r.appendChild(btn("ghost small", "Watch again", async () => { await N.unignore(k); refresh(); })); ig.appendChild(r); }
  listSearch(ig, ".frow", "hidden", "Search hidden programs");
}
/* A game that runs as two programs (a small launcher that starts the real one, both with the same name, one inside the
 * other's folder) is shown once: one line, one history. The buttons act on both. */
function groupGames(list) {
  const dir = (p) => String(p || "").toLowerCase().replace(/[\\/][^\\/]*$/, ""), out = [];
  for (const g of list) {
    const a = dir(g.path), m = out.find((x) => x.name.toLowerCase() === g.name.toLowerCase() && x.members.some((y) => { const b = dir(y.path); return a && b && (a === b || a.startsWith(b + "\\") || b.startsWith(a + "\\") || a.startsWith(b + "/") || b.startsWith(a + "/")); }));
    if (m) m.members.push(g); else out.push({ name: g.name, members: [g] });
  }
  return out.map((x) => {
    const ms = x.members; if (ms.length === 1) return Object.assign({}, ms[0], { keys: [ms[0].key], others: [] });
    // the real game: the one deepest in the folder (the launcher sits at the top)
    const main = ms.slice().sort((a, b) => dir(b.path).length - dir(a.path).length || (!!b.running - !!a.running))[0], rest = ms.filter((y) => y !== main);
    const lasts = ms.map((y) => y.last).filter(Boolean).sort((a, b) => b.end - a.end), withRep = main.reports ? main : ms.find((y) => y.reports);
    return Object.assign({}, main, { keys: ms.map((y) => y.key), others: rest.map((y) => y.exe), running: main.running || (ms.find((y) => y.running) || {}).running || null,
      reports: Math.max(...ms.map((y) => y.reports || 0)), repKey: withRep ? withRep.key : main.key, last: lasts[0] || null, lastSeen: Math.max(...ms.map((y) => y.lastSeen || 0)), watch: ms.some((y) => y.watch), hist: [].concat(...ms.map((y) => y.hist || [])) });
  });
}
async function gameAll(g, a) { for (const k of g.keys || [g.key]) await N.game(Object.assign({ key: k }, a)); }
/* The game's two letters on its own colour (the same game always gets the same colour). */
function gAv(g, cls) {
  const w = String(g.name || g.exe || "?").replace(/[^\p{L}\p{N} ]+/gu, " ").trim().split(/\s+/).filter(Boolean);
  const t = ((w[0] || "?").charAt(0) + (w[1] ? w[1].charAt(0) : (w[0] || "").charAt(1) || "")).toUpperCase();
  let h = 0; for (const c of String(g.key || g.exe || t)) h = (h * 31 + c.charCodeAt(0)) % 360;
  const a = el("span", cls, t); a.style.background = "hsl(" + h + ",70%,68%)"; a.style.color = "#14110a"; return a;
}
const ARTC = new Map();          // the cover found for each game, kept while the app is open
function paintCover(p, g) {
  // late: the answer came after the shelf was drawn again, so this card is gone (skip it); a cover already known is put
  // on the new card straight away, before the card is placed on the page (owner 19:17: cover showed, then the letters)
  const put = (v, late) => {
    if (typeof v !== "string" || !v || (late && !p.isConnected)) return;
    const id = v.startsWith("steam:") ? v.slice(6) : "", urls = id ? ["https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/" + id + "/library_600x900_2x.jpg", "https://cdn.cloudflare.steamstatic.com/steam/apps/" + id + "/library_600x900_2x.jpg", "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/" + id + "/header.jpg"] : [v];
    const im = el("img", "gart"); im.alt = ""; im.referrerPolicy = "no-referrer"; let t = 0;
    im.onload = () => p.classList.add("art"); im.onerror = () => { if (++t < urls.length) im.src = urls[t]; else im.remove(); };
    im.src = urls[0]; p.insertBefore(im, p.firstChild);
  };
  if (!N || !N.art) return;
  if (ARTC.has(g.key)) return put(ARTC.get(g.key));
  N.art(g.key).then((v) => { ARTC.set(g.key, v || ""); put(v, true); }).catch(() => {});
}
/* Right-click on a game's cover: what you can do with it, the working parts first; its look (cover picture) last. Each
   choice is the same as its button in the drawer (the game is opened there first). */
function gameMenu(g, x, y) {
  document.querySelectorAll(".gmenu").forEach((m) => m.remove());
  const m = el("div", "gmenu"); m.setAttribute("role", "menu");
  const close = () => { m.remove(); document.removeEventListener("pointerdown", outside, true); document.removeEventListener("keydown", esc, true); removeEventListener("blur", close); };
  const outside = (e) => { if (!m.contains(e.target)) close(); }, esc = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  const viaDrawer = (label) => async () => { if (SELG !== g.key) { SELG = g.key; store.set("selGame", SELG); drawGames(); } const b = [...document.querySelectorAll("#games .gdraw .acts button")].find((x) => x.textContent.trim() === label); if (b) b.click(); };
  const item = (label, fn, cls, tip) => { const d = el("button", "gmi" + (cls ? " " + cls : ""), label); d.type = "button"; d.setAttribute("role", "menuitem"); if (tip) d.title = tip; d.onclick = async () => { close(); try { await fn(); } catch (e) { toast(e.message || String(e), true); } }; m.appendChild(d); };
  const line = () => m.appendChild(el("hr"));
  m.appendChild(el("b", "gmh", g.name));
  if (g.reports) item("Open its reports (" + g.reports + ")", () => { repFilter = g.repKey || g.key; REPLIST = false; closeReport(); show("rep"); drawReports(); });
  item("Show it here", () => { SELG = g.key; store.set("selGame", SELG); drawGames(); });
  line();
  if (!/Linux/.test(navigator.userAgent) && !PHONE) item("Crash dumps…", viaDrawer("Crash dumps…"), "", "Have Windows keep a small crash dump each time this game crashes");
  item("Rename", viaDrawer("Rename"));
  if (N.steamfind) item("Choose the game…", viaDrawer("Choose the game…"), "", "The app took it for another game? Choose its name and which game it is on Steam yourself");
  item(g.watch ? "Stop watching" : "Watch", viaDrawer(g.watch ? "Stop watching" : "Watch"));
  if ((g.hist || []).length) item("Clear the normal sessions", async () => { await gameAll(g, { histClear: true }); refresh(); });
  item("Remove", viaDrawer("Remove"), "bad");
  if (N.cover && !PHONE) { line(); item("Cover picture…", async () => { const r = await N.cover({ key: g.key }); if (r && r.ok) { ARTC.delete(g.key); toast("Cover picture saved for " + g.name + "."); refresh(); } else if (r && r.error) throw new Error(r.error); }, "dim", "Use a picture of your own for this game's cover (kept small in the app's folder)");
    if (N.steamfind) item("Find a cover by name…", () => coverByName(g), "dim", "Type the game's name, pick it in Steam's shop, and its cover is downloaded and kept on this PC");
    if (g.cover) item("Remove my picture", async () => { await N.cover({ key: g.key, clear: true }); ARTC.delete(g.key); refresh(); }, "dim");
    else if (g.noArt) item("Look for its cover again", async () => { await N.cover({ key: g.key, clear: true }); ARTC.delete(g.key); refresh(); }, "dim");
    else if (ARTC.get(g.key)) item("Wrong cover", async () => { await N.cover({ key: g.key, none: true }); ARTC.delete(g.key); toast("The letters show for " + g.name + " now."); refresh(); }, "dim", "The picture found by itself is another game's: show the letters instead"); }
  document.body.appendChild(m);
  // the mouse position and the window's size are in real screen pixels; the menu's own left/top are multiplied by the
  // app's text size (the page zoom), so they are divided by it, or the menu opens further away the bigger the text is
  const zm = parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
  const r = m.getBoundingClientRect(); m.style.left = Math.max(6, Math.min(x, innerWidth - r.width - 6)) / zm + "px"; m.style.top = Math.max(6, Math.min(y, innerHeight - r.height - 6)) / zm + "px";
  setTimeout(() => { document.addEventListener("pointerdown", outside, true); document.addEventListener("keydown", esc, true); addEventListener("blur", close); }, 0);
  const f = m.querySelector(".gmi"); if (f) f.focus();
}
function gHue(g) { let h = 0; for (const c of String(g.key || g.exe || g.name || "?")) h = (h * 31 + c.charCodeAt(0)) % 360; return h; }
function gState(g) { return el("span", "gs" + (g.running ? " on" : ""), g.running ? "Playing now" : !g.watch ? "Not watched" : "Not running"); }
/* While a game runs: one tile per reading, each with a small graph of the last few minutes (kept in the page only). */
const LIVEH = {};
function liveNote(s) { const h = LIVEH[s.pid] || (LIVEH[s.pid] = { cpu: [], pm: [], gpu: [], vram: [], gt: [] }); for (const k in h) { const v = s[k]; if (typeof v === "number" && v >= 0 && !(k !== "cpu" && k !== "gpu" && v === 0)) { h[k].push(v); if (h[k].length > 90) h[k].shift(); } } }
function spark(vals, color, fixed) {
  const NS = "http://www.w3.org/2000/svg", sv = document.createElementNS(NS, "svg"); sv.setAttribute("viewBox", "0 0 100 30"); sv.setAttribute("preserveAspectRatio", "none"); sv.setAttribute("class", "gsp");
  if (vals.length < 2) return sv;
  let lo = Math.min(...vals), hi = Math.max(...vals); const span = Math.max(hi - lo, fixed ? 20 : Math.max(Math.abs(hi) * 0.1, 6)), mid = (hi + lo) / 2; lo = mid - span / 2; hi = mid + span / 2;
  if (fixed) { if (lo < 0) { hi -= lo; lo = 0; } if (hi > 100) { lo -= hi - 100; hi = 100; } }
  const pts = vals.map((v, i) => (i * 100 / (vals.length - 1)).toFixed(1) + "," + (27 - (v - lo) / (hi - lo) * 24).toFixed(1)).join(" ");
  const pl = document.createElementNS(NS, "polyline"); pl.setAttribute("points", pts); pl.setAttribute("fill", "none"); pl.setAttribute("stroke", color); pl.setAttribute("stroke-width", "2"); pl.setAttribute("vector-effect", "non-scaling-stroke"); pl.setAttribute("stroke-linejoin", "round"); sv.appendChild(pl); return sv;
}
function paintLive(box, s) {
  box.textContent = "";
  const h = LIVEH[s.pid] || {};
  if (s.hung > 3000) { const x = el("span", "pill hot"); x.appendChild(document.createTextNode("Not responding ")); x.appendChild(el("b", null, D.fmtDur(s.hung))); box.appendChild(x); }
  const tiles = el("div", "gtiles");
  const p = (label, val, key, color, fixed, hot) => { const t = el("div", "gtile" + (hot ? " hot" : "")); t.appendChild(el("small", null, label)); t.appendChild(el("b", null, val)); t.appendChild(spark(h[key] || [], color, fixed)); tiles.appendChild(t); };
  if (s.cpu >= 0) p("CPU", Math.round(s.cpu) + "%", "cpu", "#e3b341", true);
  if (s.pm > 0) p("Memory", D.fmtMB(s.pm), "pm", "#5bd66f");
  if (s.gpu >= 0) p("GPU", Math.round(s.gpu) + "%", "gpu", "#d48cff", true);
  if (s.vram > 0) p("Video memory", D.fmtMB(s.vram), "vram", "#7cc4ff");
  if (s.gt > 0) p("Card", tU(s.gt), "gt", "#ff7b72", false, s.gt >= 87);
  if (tiles.children.length) box.appendChild(tiles);
}
async function pick() {
  $("picker").hidden = false; const box = $("pickList"); box.textContent = ""; box.appendChild(el("div", "empty", "Looking…"));
  const hid = new Set(ST.ignore || []), list = (await N.procs()).filter((p) => !p.watched && !hid.has(String(p.name).toLowerCase())).sort((a, b) => (b.game - a.game) || a.name.localeCompare(b.name));
  box.textContent = ""; if (!list.length) box.appendChild(el("div", "empty", "No other program with a window is open. Start the game first, or add its .exe."));
  for (const p of list) { const r = el("div", "frow"), t = el("div", "t", (p.title || p.name).slice(0, 80)); t.appendChild(el("small", null, p.name + " · " + p.path)); r.appendChild(t); if (p.game) r.appendChild(el("span", "badge k-normal", "Game")); r.appendChild(btn("ghost small", "Hide", async () => { await N.hide(p.name); await refresh(); r.remove(); toast(p.name + " is in Hidden now (Games tab, at the bottom)."); if (!box.children.length) box.appendChild(el("div", "empty", "Nothing left to show.")); })); r.appendChild(btn("", "Watch", async () => { const x = await N.add({ pid: p.pid }); if (!x.ok) throw new Error(x.error || "That program couldn't be watched."); $("picker").hidden = true; toast("Watching " + p.name + "."); refresh(); })); box.appendChild(r); }
}

/* ---------------------------------------------------------------- Reports: the list */
/* Which game's reports to show: a drop-down with a search box. It stays one tidy line however many games there are
 * (a row of one button per game ran off the screen once there were more than a handful). */
function buildFilter(games, counts) {
  const nameOf = new Map(games), wrap = el("div", "dd" + (repOpen ? " open" : ""));
  const head = el("button", "ddhead"); head.type = "button"; head.title = "Choose a game";
  head.appendChild(el("span", "ddname", repFilter ? nameOf.get(repFilter) : "All games"));
  head.appendChild(el("span", "ddnum", String(repFilter ? counts[repFilter] : ST.reports.length)));
  head.appendChild(el("span", "ddcaret", "▾"));
  head.onclick = (e) => { e.stopPropagation(); repOpen = !repOpen; if (!repOpen) repQuery = ""; drawReports(); };
  wrap.appendChild(head);
  if (!repOpen) return wrap;
  const panel = el("div", "ddpanel"), search = el("input", "ddsearch"), listBox = el("div", "ddlist");
  search.type = "text"; search.placeholder = "Search games…"; search.value = repQuery; search.spellcheck = false; search.autocomplete = "off";
  // sort (remembered): A–Z, most reports, latest report first, most crashes
  const last = {}, crash = {}; for (const r of ST.reports) { last[r.key] = Math.max(last[r.key] || 0, r.end || 0); if (isProb(r)) crash[r.key] = (crash[r.key] || 0) + 1; }
  const SORTS = [["az", "A–Z"], ["latest", "Latest report"], ["most", "Most reports"], ["crash", "Most crashes"]];
  let sort = store.get("repSort", "az"); if (!SORTS.some(([k]) => k === sort)) sort = "az";
  const order = (list) => { const l = list.slice(), byName = (a, b) => String(a[1]).localeCompare(String(b[1]));
    return l.sort(sort === "latest" ? (a, b) => (last[b[0]] || 0) - (last[a[0]] || 0) || byName(a, b) : sort === "most" ? (a, b) => (counts[b[0]] || 0) - (counts[a[0]] || 0) || byName(a, b) : sort === "crash" ? (a, b) => (crash[b[0]] || 0) - (crash[a[0]] || 0) || byName(a, b) : byName); };
  const sortRow = el("div", "ddsort"); sortRow.setAttribute("role", "group"); sortRow.setAttribute("aria-label", "Sort games");
  const drawSort = () => { sortRow.textContent = ""; for (const [k, label] of SORTS) { const b = el("button", k === sort ? "on" : "", label); b.type = "button"; b.setAttribute("aria-pressed", String(k === sort)); b.onclick = (e) => { e.stopPropagation(); sort = k; store.set("repSort", k); drawSort(); fill(); }; sortRow.appendChild(b); } };
  const matching = () => { const q = repQuery.trim().toLowerCase(); return order(games.filter(([, n]) => !q || String(n).toLowerCase().includes(q))); };
  const pick = (key) => { repFilter = key; repOpen = false; repQuery = ""; drawReports(); };
  const fill = () => {
    listBox.textContent = "";
    const opts = (repQuery.trim() ? [] : [["", "All games", ST.reports.length]]).concat(matching().map(([k, n]) => [k, n, counts[k]]));
    if (!opts.length) { listBox.appendChild(el("div", "ddnone", "No game matches “" + repQuery.trim() + "”.")); return; }
    for (const [k, n, c] of opts) {
      const o = el("button", "ddopt" + (k === repFilter ? " on" : "")); o.type = "button";
      o.appendChild(el("span", "n", n));
      if (k && sort === "latest" && last[k]) o.appendChild(el("small", "w", ago(last[k])));
      if (k && sort === "crash") o.appendChild(el("span", "c cr", String(crash[k] || 0) + " ⚠"));
      o.appendChild(el("span", "c", String(c)));
      o.onclick = (e) => { e.stopPropagation(); pick(k); };
      listBox.appendChild(o);
    }
  };
  search.oninput = () => { repQuery = search.value; fill(); };
  search.onclick = (e) => e.stopPropagation();
  search.onkeydown = (e) => {
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); repOpen = false; repQuery = ""; drawReports(); }
    else if (e.key === "Enter") { e.preventDefault(); const m = matching(); pick(repQuery.trim() ? (m[0] ? m[0][0] : repFilter) : ""); }      // Enter: the first match
  };
  panel.appendChild(search); panel.appendChild(sortRow); panel.appendChild(listBox); wrap.appendChild(panel); drawSort(); fill();
  setTimeout(() => { try { search.focus(); } catch (e) {} }, 0);
  return wrap;
}
/* Crash history. A "problem" is every report that isn't a normal exit. Folds away (remembered). */
const isProb = (r) => r.kind && r.kind !== "normal";
function histCard(title, key, body) {
  const c = el("details", "card"); c.style.marginBottom = "10px"; c.open = store.get(key, true) !== false;
  c.addEventListener("toggle", () => store.set(key, c.open));
  const sm = el("summary", "sec", title); sm.style.cssText = "cursor:pointer;margin:0"; c.appendChild(sm); body(c); return c;
}
function gameHistory(list) {
  const probs = list.filter(isProb).sort((a, b) => a.end - b.end), D30 = 30 * 864e5, now = Date.now();
  return histCard("Crash history · " + (list[0] ? list[0].game : ""), "histOpen1", (c) => {
    if (!probs.length) { c.appendChild(el("div", "kv", "No crashes, freezes or errors recorded for this game: only normal exits.")); return; }
    const last = probs[probs.length - 1], first = probs[0];
    const play = probs.map((r) => r.end - r.start).filter((x) => x > 0).sort((a, b) => a - b), med = play.length ? play[Math.floor(play.length / 2)] : 0;
    const kinds = {}; for (const r of probs) kinds[r.kind] = (kinds[r.kind] || 0) + 1;
    const top = Object.entries(kinds).sort((a, b) => b[1] - a[1]);
    const g = el("div", "hgrid"), fact = (k, v) => { const f = el("div", "fact"); f.appendChild(el("small", null, k)); f.appendChild(el("b", null, v)); g.appendChild(f); };
    fact("Problems", String(probs.length) + " of " + list.length + " report" + (list.length > 1 ? "s" : ""));
    fact("Last 7 days", String(probs.filter((r) => now - r.end < 7 * 864e5).length));
    fact("Last 30 days", String(probs.filter((r) => now - r.end < D30).length));
    fact("Last one", ago(last.end));
    fact("First one", when(first.end));
    if (med) fact("Usually after", D.fmtDur(med) + " of play");
    c.appendChild(g);
    const kb = el("div", "row"); kb.style.cssText = "gap:6px;flex-wrap:wrap"; for (const [k, n] of top) { const b = badge(k); b.textContent += " × " + n; kb.appendChild(b); } c.appendChild(kb);
    // the last 12 weeks, one bar a week (the newest on the right)
    const W = 7 * 864e5, weeks = new Array(12).fill(0); for (const r of probs) { const i = 11 - Math.floor((now - r.end) / W); if (i >= 0 && i < 12) weeks[i]++; }
    const mx = Math.max(1, ...weeks), bars = el("div", "hbars"); bars.title = "Problems each week, the last 12 weeks (this week on the right)";
    for (const n of weeks) { const i = el("i", n ? "" : "z"); i.style.height = Math.max(4, Math.round(100 * n / mx)) + "%"; i.title = n + " problem" + (n === 1 ? "" : "s"); bars.appendChild(i); }
    c.appendChild(bars); c.appendChild(el("small", "kv", "Each bar is a week, the last 12 weeks (this week on the right)."));
    const recent = probs.filter((r) => now - r.end < 7 * 864e5).length, before = probs.filter((r) => now - r.end >= 7 * 864e5 && now - r.end < 35 * 864e5).length / 4;
    if (recent >= 2 && recent > before * 2) { const n = el("div", "find s-warn"); n.appendChild(el("b", null, "More problems this week than usual")); n.appendChild(el("span", null, "Something that changed lately (a game or driver update, a new mod or program) is the first thing to look at: see Check my PC → What changed before the problems started.")); c.appendChild(n); }
    else if (probs.length >= 3 && now - last.end > 14 * 864e5) { const n = el("div", "find s-ok"); n.appendChild(el("b", null, "Quiet for " + ago(last.end).replace(" ago", ""))); n.appendChild(el("span", null, "No problem since then: whatever you changed last seems to have helped.")); c.appendChild(n); }
  });
}
function gamesHistory(games) {
  const now = Date.now(), rows = games.map(([k, n]) => { const rs = ST.reports.filter((r) => r.key === k && isProb(r)); const kinds = {}; for (const r of rs) kinds[r.kind] = (kinds[r.kind] || 0) + 1;
    return { k, n, all: rs.length, m: rs.filter((r) => now - r.end < 30 * 864e5).length, last: rs.length ? Math.max(...rs.map((r) => r.end)) : 0, top: Object.entries(kinds).sort((a, b) => b[1] - a[1])[0] }; })
    .filter((x) => x.all).sort((a, b) => b.m - a.m || b.all - a.all);
  return histCard("Crash history by game", "histOpenAll", (c) => {
    if (!rows.length) { c.appendChild(el("div", "kv", "No crashes, freezes or errors recorded: only normal exits.")); return; }
    c.appendChild(el("div", "kv", "Most problems in the last 30 days first. Pick one to see its history and its reports."));
    const hl = el("div", "chlist"), mx = Math.max(1, ...rows.map((x) => x.m)); c.appendChild(hl);
    for (const x of rows) {
      const b = el("button", "chrow"); b.type = "button";      // "chrow": its own name (it used to share "hrow" with the PC tab's findings, whose rows then took this grid)
      b.appendChild(el("b", null, x.n)); b.appendChild(el("small", null, x.m + " in 30 days · " + x.all + " in all"));
      b.appendChild(x.top ? badge(x.top[0]) : el("span")); b.appendChild(el("small", null, ago(x.last)));
      const bar = el("span", "chbar"), fill = el("i", x.top && /^(crash|gpu|vram|oom|pc)$/.test(x.top[0]) ? "bad" : ""); fill.style.width = Math.round(100 * x.m / mx) + "%"; bar.title = "Its problems in the last 30 days, next to the game with the most"; bar.appendChild(fill); b.appendChild(bar);
      b.onclick = () => { repFilter = x.k; repOpen = false; drawReports(); }; hl.appendChild(b);
    }
  });
}
// the three boxes of All reports end at the bottom of the window (above the bar at the bottom, when it shows)
function fitRl3() {
  const g = document.querySelector("#reports .rl3"); if (!g) return;
  if (!g.offsetParent) { if (!fitRl3.w) { fitRl3.w = 1; setTimeout(() => { fitRl3.w = 0; if (document.querySelector("#reports .rl3") && !$("tab-rep").hidden && !$("repList").hidden) fitRl3(); }, 150); } return; }
  const bar = document.getElementById("ag-hb"), under = bar && bar.offsetParent ? bar.getBoundingClientRect().height : 0;
  g.style.setProperty("--rl3h", Math.max(420, Math.round(innerHeight - (g.getBoundingClientRect().top + scrollY) - under - 14)) + "px");
}
addEventListener("resize", () => fitRl3());
function drawReports() {
  const f = $("repFilter"); f.textContent = "";
  const games = [...new Map(ST.reports.map((r) => [r.key, r.game])).entries()].sort((a, b) => String(a[1]).localeCompare(String(b[1])));
  const counts = {}; for (const r of ST.reports) counts[r.key] = (counts[r.key] || 0) + 1;
  if (repFilter && !games.some(([k]) => k === repFilter)) repFilter = "";
  if (games.length > 1) f.appendChild(buildFilter(games, counts)); else { repFilter = ""; repOpen = false; repQuery = ""; }
  const list = ST.reports.filter((r) => !repFilter || r.key === repFilter); let box = $("reports"); box.textContent = "";
  // the list is laid out by hand: the crash history and the patterns side by side on top, then the reports, then the archive
  box.setAttribute("data-ag-nocols", ""); f.className = "rhead"; f.style.marginBottom = "";
  if (boardList().length) f.appendChild(btn("ghost", "‹ Back to the report", () => { REPLIST = false; boardAuto(); }, "The newest report of the game picked, as a board"));
  f.appendChild(el("span", "grow")); f.appendChild(el("span", "kv", list.length + " report" + (list.length === 1 ? "" : "s")));
  // three boxes side by side, as tall as the window: crash history, patterns, reports. A long list scrolls inside its
  // own box, so it never pushes the others down or leaves a hole beside it.
  const rl3 = el("div", "rl3"); rl3.setAttribute("data-ag-nocols", ""); box.appendChild(rl3);
  const rtop = el("div", "rl3a"); rtop.setAttribute("data-ag-nocols", ""); rl3.appendChild(rtop);
  $("repMsg").hidden = list.length > 0;
  // crash history: for the game picked, how its problems went over time; for all games, which ones have the most
  if (ST.reports.length) rtop.appendChild(repFilter || games.length === 1 ? gameHistory(list) : gamesHistory(games));
  // what the reports say together
  // Patterns: a card that folds away; each one can be dismissed into an archive (and brought back from it)
  const pats = D.patterns(ST.reports).filter((p) => !repFilter || !p.game || p.game === repFilter);
  const arch = store.get("patArchive", {}) || {};
  const shownP = pats.filter((p) => !arch[p.key]);
  for (const p of pats) if (arch[p.key]) Object.assign(arch[p.key], { title: p.title, text: p.text, sev: p.sev });          // kept up to date in the archive
  const archived = Object.entries(arch).sort((a, b) => b[1].at - a[1].at);
  if (shownP.length || archived.length) {
    const c = el("details", "card pats"); c.open = store.get("patOpen", true) !== false;
    c.addEventListener("toggle", () => store.set("patOpen", c.open));
    const sm = el("summary"); sm.style.cssText = "cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px";
    const h = el("div", "sec", "Patterns" + (shownP.length ? " (" + shownP.length + ")" : "")); h.style.margin = "0"; sm.appendChild(h); sm.appendChild(el("span", "grow")); sm.appendChild(el("small", "kv", c.open ? "▾" : "▸"));
    c.addEventListener("toggle", () => { sm.lastChild.textContent = c.open ? "▾" : "▸"; });
    c.appendChild(sm);
    if (shownP.length > 1) { const da = btn("ghost small", "Dismiss all", () => { const a = store.get("patArchive", {}) || {}; for (const p of shownP) a[p.key] = { at: Date.now(), title: p.title, text: p.text, sev: p.sev }; store.set("patArchive", a); drawReports(); }, "Move every pattern to the archive at the bottom of this box (nothing is deleted)"); da.onclick = ((f) => (e) => { e.preventDefault(); e.stopPropagation(); f(e); })(da.onclick); sm.insertBefore(da, sm.lastChild); }
    const pl = el("div", "plist"); c.appendChild(pl);
    if (!shownP.length) { const e = el("div", "kv", "Nothing new. Dismissed ones are in the archive below."); e.style.marginTop = "8px"; pl.appendChild(e); }
    for (const p of shownP) {
      const d = el("div", "find s-" + p.sev); d.style.position = "relative"; d.style.paddingRight = "34px";
      d.appendChild(el("b", null, p.title)); d.appendChild(el("span", null, p.text));
      const x = btn("ghost small", "✕", () => { const a = store.get("patArchive", {}) || {}; a[p.key] = { at: Date.now(), title: p.title, text: p.text, sev: p.sev }; store.set("patArchive", a); drawReports(); });
      x.title = "Dismiss (it goes to the archive)"; x.style.cssText = "position:absolute;top:6px;right:6px;padding:2px 8px"; d.appendChild(x);
      pl.appendChild(d);
    }
    listSearch(pl, ".find", "pats", "Search patterns");
    if (archived.length) {
      const ad = el("details"); ad.style.marginTop = "8px"; const as = el("summary", "kv", "Archive (" + archived.length + ")"); as.style.cursor = "pointer"; ad.appendChild(as);
      for (const [k, v] of archived) {
        const d = el("div", "find s-" + (v.sev || "warn")); d.style.opacity = ".7"; d.style.position = "relative"; d.style.paddingRight = "90px";
        d.appendChild(el("b", null, v.title)); d.appendChild(el("span", null, (v.text || "") + " (dismissed " + when(v.at) + ")"));
        const back = btn("ghost small", "Bring back", () => { const a = store.get("patArchive", {}) || {}; delete a[k]; store.set("patArchive", a); drawReports(); });
        back.style.cssText = "position:absolute;top:6px;right:6px;padding:2px 8px"; d.appendChild(back); ad.appendChild(d);
      }
      const clr = btn("ghost small", "Empty the archive", () => { store.set("patArchive", {}); drawReports(); }); clr.style.marginTop = "6px"; ad.appendChild(clr);
      pl.appendChild(ad);
    }
    rl3.appendChild(c);
  }
  if (!rtop.children.length) rtop.remove();
  box = el("div", "card rl3r"); rl3.appendChild(box);
  box.appendChild(el("div", "sec rlh", "Reports"));
  // Reports: each can be archived (✕), and old ones all at once; archived ones wait at the bottom and can come back.
  // Archiving only hides a report from the list: its folder and files stay, and Patterns still count it.
  const rarch = store.get("repArchive", {}) || {}, ids = new Set(ST.reports.map((r) => r.id));
  for (const k of Object.keys(rarch)) if (!ids.has(k)) delete rarch[k];          // reports deleted since: forgotten
  // each archiving can be undone from the bar it leaves on top of the list (until the next one, or the list is left)
  const setArch = (fn, what) => { const before = store.get("repArchive", {}) || {}, a = Object.assign({}, before); fn(a); store.set("repArchive", a);
    REPUNDO = what ? { before, what } : null; drawReports(); };
  const live = list.filter((r) => !rarch[r.id]), gone = list.filter((r) => rarch[r.id]).sort((a, b) => rarch[b.id] - rarch[a.id]);
  const OLD = 30 * 86400000, old = live.filter((r) => Date.now() - r.end > OLD);
  const row = (r, archived) => {
    const w = el("div", "rw"); w.style.position = "relative";
    const b = el("button", "rrow"); b.type = "button"; b.appendChild(badge(r.kind)); b.style.paddingRight = archived ? "104px" : "44px"; if (archived) b.style.opacity = ".7";
    const t = el("div", "t"); t.appendChild(el("b", null, r.game + " · " + r.title)); t.appendChild(el("small", null, when(r.end) + " · played " + D.fmtDur(r.end - r.start) + (r.files ? " · " + r.files + " file" + (r.files > 1 ? "s" : "") + " collected" : "") + (archived ? " · archived " + when(rarch[r.id]) : "")));
    b.appendChild(t); b.onclick = guard(() => openReport(r.id)); w.appendChild(b);
    const x = archived ? btn("ghost small", "Bring back", () => setArch((a) => { delete a[r.id]; })) : btn("ghost small", "✕", () => setArch((a) => { a[r.id] = Date.now(); }, r.game + " · " + r.title + " is in the archive."));
    x.title = archived ? "Put it back in the list" : "Archive (it moves to the bottom; nothing is deleted)";
    x.style.cssText = "position:absolute;top:50%;right:8px;transform:translateY(-50%);padding:2px 8px"; w.appendChild(x);
    return w;
  };
  if (old.length) {
    const bar = el("div", "row"); bar.style.cssText = "margin:0 0 8px;gap:8px;align-items:center";
    bar.appendChild(el("span", "kv grow", old.length + " report" + (old.length > 1 ? "s are" : " is") + " older than 30 days."));
    bar.appendChild(btn("ghost small", "Archive them", () => setArch((a) => { const now = Date.now(); for (const r of old) a[r.id] = now; }, old.length + " old report" + (old.length > 1 ? "s are" : " is") + " in the archive.")));
    box.appendChild(bar);
  }
  if (REPUNDO) {
    const u = el("div", "row repundo"); u.style.cssText = "margin:0 0 8px;gap:8px;align-items:center";
    u.appendChild(el("span", "kv grow", REPUNDO.what));
    u.appendChild(btn("ghost small", "Undo", () => { const b = REPUNDO.before; REPUNDO = null; store.set("repArchive", b); drawReports(); }));
    box.appendChild(u);
  }
  // chips to keep one kind of problem (Crash, Froze, Error exit…), then the reports over the whole width in columns
  const kn = {}; for (const r of live) kn[r.kind] = (kn[r.kind] || 0) + 1;
  if (repKind && !kn[repKind]) repKind = "";
  if (Object.keys(kn).length > 1) {
    const ch = el("div", "chips rkinds"), chip = (k, label, n) => { const c = el("button", repKind === k ? "on" : ""); c.type = "button"; c.appendChild(el("span", null, label)); c.appendChild(el("span", null, String(n))); c.onclick = () => { repKind = k; drawReports(); }; ch.appendChild(c); };
    chip("", "All", live.length); for (const k of Object.keys(kn).sort((a, b) => kn[b] - kn[a])) chip(k, KIND[k] || k, kn[k]);
    box.appendChild(ch);
  }
  const shownNow = live.filter((r) => !repKind || r.kind === repKind);
  if (shownNow.length > 1) {      // in the row of kind chips when there is one, else on its own row
    const ab = btn("ghost small", "Archive all " + shownNow.length, () => setArch((a) => { const now = Date.now(); for (const r of shownNow) a[r.id] = now; }, shownNow.length + " reports are in the archive. Nothing is deleted."));
    const kinds = box.querySelector(":scope > .rkinds");
    if (kinds) { ab.style.marginLeft = "auto"; kinds.appendChild(ab); }
    else { const aa = el("div", "row"); aa.style.cssText = "margin:0 0 8px;justify-content:flex-end"; aa.appendChild(ab); box.appendChild(aa); }
  }
  const rl = el("div", "rlist"); box.appendChild(rl);
  if (!live.length && gone.length) { const e = el("div", "empty", "Every report is in the archive below."); rl.appendChild(e); }
  if (PHONE && !repFilter) {
    /* Phone and tablet (chosen from the mock-ups): one line per game with its count; tap a game for its last five
       reports, then Show all. A search shows every match. */
    const shownR = live.filter((r) => !repKind || r.kind === repKind), byG = new Map();
    for (const r of shownR) { if (!byG.has(r.key)) byG.set(r.key, []); byG.get(r.key).push(r); }
    let openG = store.get("repGOpen", ""), allG = REPGALL;
    for (const [k, rs] of byG) {
      const on = openG === k, h = el("button", "rgh" + (on ? " on" : "")); h.type = "button";
      h.appendChild(gAv({ name: rs[0].game, key: k }, "gav")); const t = el("span", "t"); t.appendChild(el("b", null, rs[0].game)); t.appendChild(el("small", null, (KIND[rs[0].kind] || rs[0].kind) + " · " + ago(rs[0].end))); h.appendChild(t);
      h.appendChild(el("span", "n", String(rs.length))); h.appendChild(el("span", "ar", "›"));
      h.onclick = () => { store.set("repGOpen", on ? "" : k); REPGALL = false; drawReports(); }; rl.appendChild(h);
      rs.forEach((r, i) => { const w = row(r, false); if (!on || (i >= 5 && !allG)) w.classList.add("gx"); rl.appendChild(w); });
      if (on && rs.length > 5 && !allG) { const m = btn("ghost small rgmore", "Show all " + rs.length, () => { REPGALL = true; drawReports(); }); rl.appendChild(m); }
    }
    rl.classList.add("rgrouped");
  } else for (const r of live) if (!repKind || r.kind === repKind) rl.appendChild(row(r, false));
  listSearch(rl, ".rw", "reports", "Search reports (game, kind of problem, date…)");
  { const inp = rl.querySelector(":scope > input.lsearch"); if (inp && rl.classList.contains("rgrouped")) { rl.insertBefore(inp, rl.firstChild); const q = () => rl.classList.toggle("q", !!inp.value.trim()); inp.addEventListener("input", q); q(); } }
  if (gone.length) {
    const ad = el("details", "rarch"); ad.open = store.get("repArchOpen", false) === true;
    ad.addEventListener("toggle", () => store.set("repArchOpen", ad.open));
    const as = el("summary", "kv", "Archived reports (" + gone.length + ")"); as.style.cursor = "pointer"; ad.appendChild(as);
    const note = el("div", "kv", "Hidden from the list, nothing deleted: open one, or bring it back."); note.style.margin = "6px 0"; ad.appendChild(note);
    const al = el("div", "rlist"); ad.appendChild(al);
    for (const r of gone) al.appendChild(row(r, true));
    listSearch(al, ".rw", "repArch", "Search archived reports");
    const all = btn("ghost small", "Bring them all back", () => setArch((a) => { for (const r of gone) delete a[r.id]; })); all.style.marginTop = "6px"; ad.appendChild(all);
    rl.appendChild(ad);
  }
  rl3.classList.toggle("two", rl3.children.length === 2); rl3.classList.toggle("one", rl3.children.length === 1);
  fitRl3();
  // the board, when it is the one showing: its top row follows the game picked; with nothing open, the newest report opens
  if (OPEN && !$("repView").hidden) {
    const cur = ST.reports.find((x) => x.id === OPEN.id);
    if (!cur) { closeReport(); boardAuto(); }
    else if (repFilter && cur.key !== repFilter) { const l = boardList(); if (l.length) boardGo(l[0].id); else drawRepHead(); }
    else drawRepHead();
  } else boardAuto();
}

/* ---------------------------------------------------------------- Reports: reading one */
/* The Reports tab shows one report at a time, as a board (the newest one of the game picked); Newer and Older step
 * through them, and "All reports" is the list with the crash history, the patterns and the archive. */
let REPLIST = false, BOARDING = false, repKind = "";
function closeReport(toList) { OPEN = null; if (toList) REPLIST = true; $("repView").hidden = true; $("repList").hidden = false; fitRl3(); }
function boardList() { const rarch = store.get("repArchive", {}) || {}; return ST.reports.filter((r) => (!repFilter || r.key === repFilter) && !rarch[r.id]); }
function boardGo(id) { if (BOARDING) return; BOARDING = true; openReport(id, true).catch((e) => { REPLIST = true; toast(plain(e), true, 6000); }).finally(() => { BOARDING = false; }); }
function boardAuto() { if (!N || OPEN || REPLIST || BOARDING || $("tab-rep").hidden) return; const l = boardList(); if (l.length) boardGo(l[0].id); }
function drawRepHead() {
  const h = $("repHead"); if (!h || !OPEN) return; h.textContent = "";
  const games = [...new Map(ST.reports.map((r) => [r.key, r.game])).entries()].sort((a, b) => String(a[1]).localeCompare(String(b[1])));
  const counts = {}; for (const r of ST.reports) counts[r.key] = (counts[r.key] || 0) + 1;
  if (games.length > 1) h.appendChild(buildFilter(games, counts));
  { const all = btn("ghost", "All reports (" + ST.reports.length + ")", () => closeReport(true), "The list of every report, with the crash history, the patterns and the archive"); all.setAttribute("data-back", ""); h.appendChild(all); }
  h.appendChild(el("span", "grow"));
  const l = boardList(), i = l.findIndex((x) => x.id === OPEN.id);
  const nw = btn("ghost", "‹ Newer", () => boardGo(l[i - 1].id)); nw.disabled = i <= 0; h.appendChild(nw);
  if (i >= 0) h.appendChild(el("span", "kv rpos", (i + 1) + " of " + l.length));
  const od = btn("ghost", "Older ›", () => boardGo(l[i + 1].id)); od.disabled = i < 0 || i >= l.length - 1; h.appendChild(od);
}
async function openReport(id, quiet) {
  const x = await N.report(id); if (!x.ok) throw new Error(x.error);
  REPLIST = false;
  OPEN = { id, r: x.report, tl: x.timeline, tail: x.tail, a: D.analyze(x.report), sub: "lines", range: "all", off: new Set(store.get("chartOff", ["pcCpu"])) };
  if (!quiet) show("rep"); $("repList").hidden = true; $("repView").hidden = false; drawReport(); window.scrollTo(0, 0);
}
function drawReport() {
  const { r, a, id } = OPEN, v = $("repView"); v.textContent = "";
  v.setAttribute("data-ag-nocols", ""); v.className = "rview";
  { const nav = el("div", "rhead"); nav.id = "repHead"; v.appendChild(nav); drawRepHead(); }
  const head = el("div", "row rtitle"); head.appendChild(gAv({ name: r.game.name, key: String(r.game.exe || "").toLowerCase() }, "gav"));
  head.appendChild(el("b", null, r.game.name + (r.game.version ? " " + r.game.version : ""))); head.lastChild.style.fontSize = "17px";
  { const gk = String(r.game.exe || "").toLowerCase(), gg = ((ST && ST.games) || []).find((x) => x.key === gk); if (gg && N.steamfind) head.appendChild(btn("ghost small", "Not the right game?", () => chooseGame(gg, () => refresh().then(() => openReport(id))), "Choose the game's name (and which game it is on Steam) yourself")); } head.appendChild(el("span", "kv", when(r.end))); v.appendChild(head);
  const bad = ["crash", "gpu", "pc"].includes(a.kind), ver = el("div", "verdict" + (bad ? " is-bad" : a.kind === "normal" ? " is-ok" : ""));
  const h = el("h3", null, a.title); ver.appendChild(h); ver.appendChild(el("p", null, a.why));
  const facts = el("div", "facts"); for (const [k, val] of a.facts) { const f = el("div", "fact"); f.appendChild(el("small", null, k)); f.appendChild(el("b", null, val)); facts.appendChild(f); } ver.appendChild(facts);
  const acts = el("div", "row"); acts.style.marginTop = "12px";
  acts.appendChild(btn("", "Export as a .zip", async () => { toast("Packing the report…", false, 60000); const x = await N.exportZip(id); if (x && x.cancelled) { toast("", false, 1); return; } if (!x.ok) throw new Error(x.error || "The .zip couldn't be made."); toast("Saved in " + (x.path ? x.path.replace(/[\\/][^\\/]*$/, "") : "Documents") + " (" + fmtSize(x.size) + ")" + (x.hidden ? ", with your user name and PC name hidden" : "") + ".", false, 6000); }, "Everything in one file, to send to the game's support or a friend"));
  acts.appendChild(btn("ghost", "Copy the summary", async () => { await window.native.copyText(madeText((window.agI18n ? agI18n.text : (x) => x)(D.summaryText(r, a)))); toast("Summary copied. Paste it anywhere."); }));
  acts.appendChild(btn("ghost", "Open the folder", () => N.folder(id)));
  // for asking for help on Discord: short, with the error lines in a code block; your user and PC names are hidden
  acts.appendChild(btn("ghost", "Copy for Discord", async () => { const t = await N.tools("hide", { text: (window.agI18n ? agI18n.text : (x) => x)(D.discordText(r, a)) }); await window.native.copyText(madeText((t && t.text) || "")); toast("Copied for Discord (your user and PC names are hidden). Paste it in a message."); }));
  { const cps = acts.querySelectorAll("button"); madeBox(cps[cps.length - 1]); }
  // Verify the game's files: Steam does it by itself; Epic and GOG Galaxy open the game's page; the others get their steps
  const vb = btn("ghost", "Verify the game's files", async () => {
    const x = await N.tools("verify", { id }); if (!x || !x.ok) throw new Error((x && x.error) || "The launcher couldn't be asked.");
    if (x.name === "Steam") toast("Steam is checking " + r.game.name + "'s files and replaces any that are damaged or missing.", false, 7000);
    else toast((x.opened ? x.name + " is opening. " : "") + x.steps, false, 14000);
  });
  vb.hidden = !(r.game && r.game.steam); acts.appendChild(vb);
  if (!(r.game && r.game.steam)) N.tools("launcher", { id }).then((l) => { if (l && l.ok) { vb.hidden = false; vb.title = "With " + l.name + (l.steps ? ": " + l.steps : ""); vb.textContent = "Verify the game's files (" + l.name + ")"; } }).catch(() => {});
  acts.appendChild(btn("ghost", "Clear shader caches…", async () => {
    const x = await N.tools("shaders", { id }); const dirs = (x && x.dirs) || [];
    if (!dirs.length) { toast("The shader caches are already empty."); return; }
    const mb = (b) => b >= 1073741824 ? (b / 1073741824).toFixed(1) + " GB" : Math.max(1, Math.round(b / 1048576)) + " MB";
    if (!await agConfirm("Clear the shader caches?\n\n" + dirs.map((d) => "• " + d.name + ": " + mb(d.bytes)).join("\n") +
      "\n\nThey're rebuilt by themselves: the first minutes of each game may stutter a little while that happens. It often fixes crashes and stutters that started after a driver or game update. Close your games first (files they're using are left alone).")) return;
    const c = await N.tools("shaders-clear", { id }); if (!c || !c.ok) throw new Error("The caches couldn't be cleared.");
    toast("Cleared " + mb(c.freed) + (c.kept ? " (" + c.kept + " files in use were left)" : "") + ".");
  }));
  if (aiReady()) acts.appendChild(btn("ghost", aiProv() === "local" ? "✨ Explain (local AI)" : aiProv() === "claude" || aiProv() === "srv" ? "✨ Explain with Claude" : "✨ Explain with AI", () => explain()));
  acts.appendChild(el("span", "grow"));
  acts.appendChild(btn("ghost small gdanger", "Delete", async () => { if (!await agConfirm("Delete this report and the files collected with it?\n\nThis can't be undone.")) return; await N.del(id); closeReport(); refresh(); }));
  v.appendChild(ver);
  // the board under the verdict (chosen from the mock-ups): no rows. The boxes flow down up to three columns like a
  // newspaper, in this order: things to try, fixes from the web, known issues, fixes you can undo, the proof, also
  // noticed, the files, Windows' events. When a box is opened or is short, the ones under it move and the columns even
  // out by themselves, so a hole can only be at the very bottom. (The groups below only keep that order: they take no room.)
  const mk = (cls) => { const d = el("div", cls); d.setAttribute("data-ag-nocols", ""); return d; };
  const mas = mk("rmas"), colTry = mk("rgrp"), colWeb = mk("rgrp"), colKnown = mk("rgrp"), mid = mk("rgrp"), colProof = mk("rgrp"), colFiles = mk("rgrp"), colEv = mk("rgrp");
  for (const g of [colTry, colWeb, colKnown, mid, colProof, colFiles, colEv]) mas.appendChild(g);
  v.appendChild(mas);
  if (N && N.gset && bad && r.platform !== "linux" && r.platform !== "android") colTry.appendChild(settingsChangeCard(r));
  if (N && N.fix && r.platform !== "linux" && r.platform !== "android") mid.appendChild(undoFixesCard(id, r));
  if (N && N.sources) colKnown.appendChild(knownIssuesCard(id, r, a));
  const ai = el("div", "card"); ai.id = "aiCard"; ai.hidden = true; ai.style.marginTop = "10px"; ai.appendChild(el("div", "sec", aiProv() === "claude" || aiProv() === "srv" ? "Claude's reading" : "The AI's reading")); ai.firstChild.style.marginTop = "0"; const aiText = el("div"); aiText.id = "ai"; ai.appendChild(aiText); colKnown.appendChild(ai);
  const kept = store.get("ai:" + id, ""); if (kept) { ai.hidden = false; aiText.textContent = kept; }
  // Settings → AI → "Explain each report by itself": the first time a report is opened, its explanation is asked for right away
  else if (aiShown() && store.get("aiAuto", false) && aiReady() && (r.kind || (a && a.kind)) !== "normal") setTimeout(() => { if (OPEN && OPEN.id === id) explain(); }, 300);
  colWeb.appendChild(fixesCard(r, a, id));
  if (a.tips.length) { const c = el("div", "card"); c.style.marginTop = "10px"; c.appendChild(el("div", "sec", "Things to try, in this order")); c.firstChild.style.marginTop = "0"; const ul = el("ol", "tips"); for (const t of a.tips) ul.appendChild(el("li", null, t)); c.appendChild(ul); colTry.appendChild(c); }
  let alsoCard = null;
  if (a.findings.length) { const c = el("div", "card"); alsoCard = c; c.style.marginTop = "10px"; c.appendChild(el("div", "sec", "Also noticed")); c.firstChild.style.marginTop = "0"; for (const f of a.findings) { const d = el("div", "find s-" + f.sev); d.appendChild(el("b", null, f.title)); d.appendChild(el("span", null, f.text)); c.appendChild(d); } }
  // what the game was using
  if (OPEN.tl.length > 2) {
    const c = el("div", "card"); c.style.marginTop = "10px"; const hd = el("div", "row"); hd.appendChild(el("div", "sec", "What it was using")); hd.firstChild.style.margin = "0"; hd.appendChild(el("span", "grow"));
    const rg = el("div", "chips"); for (const [k, label] of [["all", "Whole session"], ["tail", "Last 5 minutes"]]) { const b = el("button", OPEN.range === k ? "on" : "", label); b.type = "button"; b.onclick = () => { OPEN.range = k; drawReport(); }; rg.appendChild(b); } hd.appendChild(rg); c.appendChild(hd);
    const lg = el("div", "legend"); lg.id = "legend"; c.appendChild(lg); const cv = el("canvas"); cv.id = "chart"; c.appendChild(cv); c.classList.add("rchart"); v.appendChild(c);
    requestAnimationFrame(drawChart);
  }
  // the proof (the log lines that matter, and what a crash dump says) and the files, each in its box on the board
  const counts = { lines: (r.logHits || []).length, files: (r.files || []).filter((f) => f.name).length, events: (r.events || []).length };
  { const body = el("div", "card"); body.appendChild(el("div", "sec", "The proof: log lines that matter (" + counts.lines + ")")); body.firstChild.style.marginTop = "0";
    if (!counts.lines) body.appendChild(el("div", "kv", counts.files ? "None of the collected logs has a line that looks like an error. Open them under “Files collected”." : "No log file from the game was found for this session."));
    const hits = r.logHits || [], cap = OPEN.allLines ? hits.length : 8;
    let last = ""; for (const hh of hits.slice(0, cap)) { if (hh.file !== last) { last = hh.file; body.appendChild(el("div", "kv rfile", hh.file)); } const d = el("div", "hit"); d.appendChild(el("small", null, (D.TAG_NAME[hh.tag] || hh.tag) + " · line " + hh.n + "\n")); const lt = el("span", null, hh.text); lt.setAttribute("data-no-t", ""); d.appendChild(lt);      /* the game's own words: never translated */ d.title = "Open the file at this line"; d.onclick = guard(() => viewFile(hh.file, hh.n)); body.appendChild(d); }
    if (hits.length > 8) body.appendChild(btn("ghost small", OPEN.allLines ? "Show fewer" : "Show all " + hits.length, () => { OPEN.allLines = !OPEN.allLines; drawReport(); }));
    for (const d of r.dumps || []) if (d.hasException) { const x = el("div", "find s-bad"); x.appendChild(el("b", null, "Crash dump " + d.name)); x.appendChild(el("span", null, d.codeHex + (D.codeInfo(d.code) ? " · " + D.codeInfo(d.code)[0] : "") + " inside " + (d.module || "an unknown file") + " at " + d.offset)); body.appendChild(x); }
    colProof.appendChild(body); }
  { const body = el("div", "card"); body.appendChild(el("div", "sec", "Files collected (" + counts.files + ")")); body.firstChild.style.marginTop = "0";
    const fl = el("div"); body.appendChild(fl);
    if (!(r.files || []).length) fl.appendChild(el("div", "kv", "No log or dump written during this session was found."));
    for (const f of r.files || []) { const row = el("div", "frow"), t = el("div", "t", f.name || f.orig.replace(/^.*\\/, "")); t.appendChild(el("small", null, (f.skipped ? f.skipped + " · " : fmtSize(f.size) + (f.cut ? " (middle left out)" : "") + (f.hits ? " · " + f.hits + " error line" + (f.hits > 1 ? "s" : "") : "") + " · ") + f.orig)); t.lastChild.title = f.orig; row.appendChild(t);
      row.appendChild(el("span", "badge", { "game-log": "Game log", "game-dump": "Crash dump", dump: "Crash dump", wer: "Windows report", log: "Log" }[f.kind] || f.kind));
      if (f.name && !/\.(dmp|mdmp|hdmp)$/i.test(f.name)) row.appendChild(btn("ghost small", "Read", () => viewFile(f.name, 0)));
      fl.appendChild(row); }
    listSearch(fl, ".frow", "repFiles", "Search the files");
    colFiles.appendChild(body); }
  if (alsoCard) colProof.appendChild(alsoCard);
  // under the board: Windows' own log for the session, and this PC
  const AND = r.platform === "android";
  if (OPEN.sub !== "pc") OPEN.sub = AND ? "pc" : "events";
  const sub = el("div", "sub");
  for (const [k, label] of AND ? [["pc", "This phone"]] : [["events", "Windows events (" + counts.events + ")"], ["pc", "This PC"]]) { const b = el("button", OPEN.sub === k ? "" : "ghost", label); b.type = "button"; b.onclick = () => { OPEN.sub = k; drawReport(); }; sub.appendChild(b); }
  const evw = el("div", "revw"); colEv.appendChild(evw); evw.appendChild(sub);          // the two tabs and their box stay together in one column
  const body = el("div", "card revs"); evw.appendChild(body);
  if (OPEN.sub === "events") {
    if (!counts.events) body.appendChild(el("div", "empty", "Windows wrote nothing relevant in its event log during this session."));
    for (const e of (r.events || []).slice().reverse()) { const d = el("details", "ev l" + e.level), s = el("summary"); s.setAttribute("data-no-t", ""); s.textContent = new Date(e.t).toLocaleTimeString() + " · " + e.provider + " " + e.id + " · " + String(e.message || (e.data || []).join(" ")).replace(/\s+/g, " ").slice(0, 110); d.appendChild(s); d.appendChild(el("pre", null, (e.message || "") + (e.data && e.data.length ? "\n\n" + e.data.join("\n") : ""))); body.appendChild(d); }
  } else {
    const s = r.system || {}, tb = el("table", "kv2"), row = (k, val) => { if (!val) return; const tr = el("tr"); tr.appendChild(el("td", null, k)); tr.appendChild(el("td", null, val)); tb.appendChild(tr); };
    row("Processor", s.cpu ? s.cpu + " (" + s.threads + " threads)" : ""); row("Memory", s.ramMB ? D.fmtMB(s.ramMB) + (AND ? "" : " · page file " + D.fmtMB(Math.max(0, s.pagefileMB || 0))) : "");
    for (const g of s.gpus || []) row("Graphics card", g.name + (g.vramMB ? " · " + D.fmtMB(g.vramMB) : "") + " · driver " + g.driver + (g.driverDate ? " (" + g.driverDate + ")" : ""));
    row(AND ? "Android" : "Windows", [AND ? "" : s.os, s.osVersion, s.osBuild ? (AND ? "" : "build ") + s.osBuild : "", AND && s.patch ? "security update " + s.patch : ""].filter(Boolean).join(" · ")); row("Screen", s.screen); row(AND ? "Phone" : "Motherboard", [s.board, s.bios ? "BIOS " + s.bios : ""].filter(Boolean).join(" · "));
    if (AND && s.battery && s.battery.level >= 0) row("Battery", s.battery.level + "% · " + (s.battery.health || "") + (s.battery.temp > 0 ? " · " + s.battery.temp + " °C" : "") + (s.battery.cycles >= 0 ? " · " + s.battery.cycles + " charge cycles" : ""));
    row("Drives", (s.disks || []).map((d) => d.name + " " + d.freeGB + " GB free of " + d.totalGB).join(" · ")); row(AND ? "Phone had been on for" : "PC had been on for", s.uptimeMin ? D.fmtDur(s.uptimeMin * 60000) : "");
    row(AND ? "Game (app)" : "Game program", r.game.path); row("Game version", [r.game.version, r.game.company].filter(Boolean).join(" · "));
    row("Also running", (r.others || []).join(", ")); row("Files loaded in the game", r.modules && r.modules.length ? r.modules.length + ": " + r.modules.filter((m) => { const k = D.moduleKind(m, r.game.exe, "", ""); return k && !["windows", "other", "game", "dx", "gpu"].includes(k.kind); }).slice(0, 30).join(", ") : "");
    body.appendChild(tb);
  }
  { const c = el("div", "card ract"); c.appendChild(el("div", "sec", "This report")); c.firstChild.style.marginTop = "0"; acts.style.marginTop = "6px"; c.appendChild(acts); v.appendChild(c); }
  if (PHONE) phoneReport(v, ver, mas, { colTry, colWeb, colKnown, mid, colProof, colFiles, colEv });
  else dashReport(v, ver, mas, r, a);
}
/* Computer (mock-up V, owner 12-09): a dashboard. Left: this game's crashes as day bars and a list to jump between them.
 * Middle: the verdict with its icon, and the chart of what the game was using. Right: rings with the readings at the end.
 * Under them, the boxes as before (things to try, fixes, known issues, proof, files…) in two columns. */
const RVI = { crash: '<path d="M12 3 21 19H3z"/><path d="M12 10v4M12 17.5v.5"/>', gpu: '<rect x="2" y="6" width="20" height="11" rx="2"/><circle cx="9" cy="11.5" r="3"/><path d="M15 9.5h4M15 13h4"/>', mem: '<rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M7 10v4M11 10v4M15 10v4"/>', clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>' };
const rvIco = (k, z, c) => '<svg viewBox="0 0 24 24" width="' + z + '" height="' + z + '" fill="none" stroke="' + (c || "currentColor") + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (RVI[k] || "") + "</svg>";
const rvKind = (k) => k === "normal" ? ["ok", "var(--good)"] : k === "gpu" ? ["gpu", "var(--bad)"] : k === "pc" || k === "memory" ? ["mem", "var(--warn,#f0c14b)"] : k === "hang" || k === "freeze" ? ["clock", "var(--warn,#f0c14b)"] : ["crash", "var(--bad)"];
function rvBadge(kind, z) { const [k, c] = rvKind(kind), b = el("span", "rvb"); b.style.cssText = "width:" + z + "px;height:" + z + "px;color:" + c; b.innerHTML = rvIco(k, Math.round(z * .55)); return b; }
function rvRing(frac, big, small, color) {
  const C = 2 * Math.PI * 40, d = el("div", "rvring"); frac = Math.max(0, Math.min(1, frac || 0));
  d.innerHTML = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="9"/><circle cx="50" cy="50" r="40" fill="none" stroke="' + color + '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + (C * frac).toFixed(1) + " " + C.toFixed(1) + '" transform="rotate(-90 50 50)"/></svg>';
  const t = el("div", "rvrt"); t.appendChild(el("b", null, big)); t.appendChild(el("small", null, small)); d.appendChild(t); return d;
}
function dashReport(v, ver, mas, r, a) {
  v.classList.add("rv5");
  const key = OPEN && ST.reports.find((x) => x.id === OPEN.id) ? ST.reports.find((x) => x.id === OPEN.id).key : "";
  const mine = ST.reports.filter((x) => x.key === key).sort((p, q) => q.end - p.end);
  // left: this game's reports
  const L = el("div", "card rvL"); L.appendChild(el("div", "sec", "This game's reports · " + mine.length)); L.firstChild.style.marginTop = "0";
  { const days = 14, now = new Date(); now.setHours(0, 0, 0, 0); const n = new Array(days).fill(0), bad = new Array(days).fill(0);
    for (const x of mine) { const i = days - 1 - Math.floor((now.getTime() + 86400000 - 1 - x.end) / 86400000); if (i >= 0 && i < days) { n[i]++; if (isProb(x)) bad[i]++; } }
    const m = Math.max(1, ...n), bars = el("div", "rvbars"); bars.title = "Reports of this game, one bar a day, the last 14 days";
    n.forEach((c, i) => { const b = el("i"); b.style.height = (c ? 18 + 82 * c / m : 6) + "%"; if (c) b.style.background = i === days - 1 ? "var(--bad)" : bad[i] ? "var(--gold)" : "var(--good)"; b.title = c + " report" + (c === 1 ? "" : "s"); bars.appendChild(b); });
    L.appendChild(bars); L.appendChild(el("div", "kv", "The last 14 days · " + mine.filter(isProb).length + " problems in all")); }
  const ls = el("div", "rvlist");
  for (const x of mine.slice(0, 200)) {
    const row = el("button", "rvi" + (OPEN && x.id === OPEN.id ? " on" : "")); row.type = "button"; row.appendChild(rvBadge(x.kind, 30));
    const t = el("span", "t"); t.appendChild(el("b", null, x.title || (x.kind === "normal" ? "Closed normally" : "A problem"))); t.appendChild(el("small", null, when(x.end) + (x.end > x.start && x.start ? " · played " + D.fmtDur(x.end - x.start) : ""))); row.appendChild(t);
    row.onclick = () => { if (!OPEN || x.id !== OPEN.id) boardGo(x.id); }; ls.appendChild(row);
  }
  L.appendChild(ls);
  // middle: the verdict with its icon, then the chart
  const M = el("div", "rvM"); const top = el("div", "rvvt");
  top.appendChild(rvBadge(a.kind, 52)); const tt = el("div", "rvvh"); const pill = el("span", "rvpill" + (a.kind === "normal" ? " ok" : ["crash", "gpu", "pc"].includes(a.kind) ? "" : " warn"), a.kind === "normal" ? "Closed normally" : ["crash", "gpu", "pc"].includes(a.kind) ? "Crashed" : "Problem");
  tt.appendChild(pill); tt.appendChild(el("small", null, r.game.name + " · " + when(r.end))); top.appendChild(tt);
  ver.insertBefore(top, ver.firstChild); M.appendChild(ver);
  const ch = v.querySelector(".rchart"); if (ch) { ch.style.marginTop = "0"; M.appendChild(ch); }
  // right: rings with the readings at the end of the session (only the ones this report has)
  const R = el("div", "card rvR"); R.appendChild(el("div", "sec", "At the end")); R.firstChild.style.marginTop = "0"; const rg = el("div", "rvrings");
  { const played = r.end - r.start, probs = mine.filter(isProb).map((x) => x.end - x.start).filter((x) => x > 0).sort((p, q) => p - q), med = probs.length ? probs[Math.floor(probs.length / 2)] : 0;
    if (played > 0) rg.appendChild(rvRing(med ? played / (med * 2) : 1, D.fmtDur(played), "played", "var(--gold)")); }
  const rows = OPEN.tl || [], last = rows[rows.length - 1];
  if (last) for (const [k, label, color, idx, maxOf, unit] of SERIES) {
    if (rg.children.length >= 4 || k === "pcCpu") continue;
    const peak = Math.max(0, ...rows.map((x) => x[idx] || 0)); if (!(peak > 0)) continue;
    const max = maxOf(r) || (unit === "MB" ? peak : 100), val = unit === "MB" ? D.fmtMB(peak) : Math.round(peak) + (unit === "°C" ? " °C" : "%");
    rg.appendChild(rvRing(peak / max, val, label.replace(/^Game /, "").replace(/^./, (c) => c.toUpperCase()) + " · peak", color));
  }
  if (!rg.children.length) R.appendChild(el("div", "kv", "No readings were taken during this session."));
  rg.classList.add("n" + Math.min(4, rg.children.length)); R.appendChild(rg);
  // put them in place: the board under the middle and the right
  const G = el("div", "rvgrid"); G.setAttribute("data-ag-nocols", ""); G.append(L, M, R); mas.classList.add("rvmas"); G.appendChild(mas);
  const act = v.querySelector(".ract"); v.insertBefore(G, act || null);
  requestAnimationFrame(drawChart);
}
/* Phone and tablet (chosen from the mock-ups). Phone: a strip of reports to swipe on top, then the report as three
 * numbered parts on one page (what happened, why, what to do). Tablet: the verdict as a banner, then four tiles; tap a
 * tile and that part shows under them. The boxes are the same ones as on the computer, only placed differently. */
function phoneReport(v, ver, mas, G) {
  const { r, a } = OPEN, tablet = innerWidth / (parseFloat(document.documentElement.style.zoom) || 1) >= 700, grp = () => { const d = el("div", "rgrp"); d.setAttribute("data-ag-nocols", ""); return d; };
  const chart = $("chart") && $("chart").closest(".card"), gChart = grp(); if (chart) gChart.appendChild(chart);
  if (!tablet) {
    v.classList.add("rph");
    const l = boardList(), strip = el("div", "rstrip");
    for (const x of l.slice(0, 40)) { const c = btn("rsc" + (x.id === OPEN.id ? " on" : ""), "", () => boardGo(x.id)); c.appendChild(badge(x.kind)); c.appendChild(el("b", null, x.game)); c.appendChild(el("small", null, when(x.end))); strip.appendChild(c); }
    if (l.length > 1) { v.insertBefore(strip, $("repHead").nextSibling); setTimeout(() => { const on = strip.querySelector(".on"); if (on) strip.scrollLeft = Math.max(0, on.offsetLeft - 12); }, 0); }
    const h = (n, t) => { const d = el("div", "rnum"); d.appendChild(el("i", null, String(n))); d.appendChild(el("b", null, t)); return d; };
    v.insertBefore(h(1, "What happened"), ver);
    mas.textContent = "";
    mas.appendChild(h(2, "Why")); for (const g of [gChart, G.colProof, G.colFiles, G.colEv]) mas.appendChild(g);
    mas.appendChild(h(3, "What to do")); for (const g of [G.colTry, G.mid, G.colWeb, G.colKnown]) mas.appendChild(g);
    return;
  }
  v.classList.add("rtb");
  const parts = [["try", "Things to try", a.tips.length ? a.tips.length + (a.tips.length > 1 ? " steps, in order" : " step") : "Known issues and patches", [G.colTry, G.colKnown]], ["fix", "Fixes", "From the web, and switches you can undo", [G.colWeb, G.mid]],
    ["proof", "The proof", ((r.logHits || []).length ? (r.logHits || []).length + " log lines, " : "") + "what it was using", [G.colProof, gChart, G.colEv]], ["files", "Files", ((r.files || []).length || "No") + " collected", [G.colFiles]]];
  mas.textContent = ""; for (const p of parts) for (const g of p[3]) { g.dataset.part = p[0]; mas.appendChild(g); }
  const tiles = el("div", "rtiles"), pick = (k) => { OPEN.tile = k; store.set("repTile", k); for (const t of tiles.children) t.classList.toggle("on", t.dataset.k === k); for (const g of mas.children) g.hidden = g.dataset.part !== k; if (k === "proof" && typeof drawChart === "function") drawChart(); };
  for (const p of parts) { const t = btn("rtile", "", () => pick(p[0])); t.dataset.k = p[0]; t.appendChild(el("b", null, p[1])); t.appendChild(el("small", null, p[2])); tiles.appendChild(t); }
  v.insertBefore(tiles, mas); pick(OPEN.tile || store.get("repTile", "try"));
}
const SERIES = [["cpu", "Game CPU", "#e3b341", 1, (r) => 100, "%"], ["ram", "Game memory", "#58a6ff", 2, (r) => (r.system && r.system.ramMB) || 0, "MB"], ["gpu", "Game GPU", "#56d364", 3, () => 100, "%"], ["vram", "Game video memory", "#bc8cff", 4, (r) => { const g = ((r.system && r.system.gpus) || []).map((x) => x.vramMB || 0); return Math.max(0, ...g); }, "MB"], ["temp", "Card temperature", "#ff7b72", 8, () => 100, "°C"], ["pcCpu", "Whole PC CPU", "#8b949e", 5, () => 100, "%"]];
/* "Not the right game?": the app names a game from its program's file details, which can be the name of another edition
 * (a remaster that kept the old name, say). Here you set the name yourself and, if you want, which game it is on Steam:
 * type its name and press Search to pick it from Steam's shop (asked only then), or paste its shop link or number.
 * The name is used for this game's reports and searches; the Steam number only for the look-ups on a report. */
/* "Find a cover by name…" (right-click a cover): type a name, Steam's shop is searched with it (only when you press Search),
   pick the game, and its cover is downloaded once and kept on this PC as this game's own picture. Only the cover changes. */
/* ✨ Ask AI about this game (owner 12-20): the game's last crashes (up to 6, newest first), the fixes on its list with
   how the problem reports went before and after each one this app turned on, and how often it closed normally since,
   read together by the AI chosen in Settings → AI/Internet, which proposes the next thing to try. Nothing is sent until
   Ask is pressed; user and PC names are hidden first (like Find fixes). The last answer is kept for each game. */
async function gameAIContext(g) {
  const keys = g.keys || [g.key], reps = ST.reports.filter((r) => keys.includes(r.key || "") && isProb(r)).sort((a, b) => b.end - a.end).slice(0, 6);
  const parts = [], cut = (x, n) => String(x == null ? "" : x).replace(/\s+/g, " ").trim().slice(0, n);
  for (const h of reps) {
    let x; try { x = await N.report(h.id); } catch (e) { continue; } if (!x || !x.ok) continue;
    const r = x.report, a = D.analyze(r) || {}, L = [];
    L.push("--- " + new Date(h.end).toLocaleString() + ": " + cut(a.title || h.title, 160) + (r.game && r.game.version ? " (game version " + cut(r.game.version, 40) + ")" : ""));
    if (a.why) L.push("Why the tool thinks so: " + cut(a.why, 500));
    if (a.module || a.errName) L.push("Crashed in: " + cut(a.module, 120) + (a.errName ? " · " + cut(a.errName, 80) : ""));
    for (const f of (a.findings || []).slice(0, 6)) L.push("Finding (" + f.sev + "): " + cut(f.title, 160) + " — " + cut(f.text, 300));
    for (const [k, v] of (a.facts || []).slice(0, 10)) L.push(cut(k, 60) + ": " + cut(v, 160));
    const hits = (r.logHits || []).slice(-10).map((y) => "  [" + cut(y.file, 60) + "] " + cut(y.text, 220)); if (hits.length) L.push("Log lines that matter:\n" + hits.join("\n"));
    const evs = (r.events || []).filter((e) => e.level <= 3).slice(-6).map((e) => "  " + cut(e.provider, 60) + " " + e.id + ": " + cut(e.message || (e.data || []).join(" | "), 260)); if (evs.length) L.push("Windows events:\n" + evs.join("\n"));
    parts.push(L.join("\n").slice(0, 3200));
  }
  let fixes = "";
  if (reps[0]) { try { const f = await N.fix("list", { id: reps[0].id }); if (f && f.ok) fixes = f.list.filter((y) => y.on || y.mine).map((y) => { const [t] = UNDO_FIX[y.fix] || [y.fix]; const st = y.mine && y.stats ? " — problem reports " + y.stats.before + " in the 7 days before it, " + y.stats.after + " in the " + y.stats.days + " day(s) since" : ""; return "- " + t + (y.mine ? " (turned on by this tool " + new Date(y.at).toLocaleDateString() + ")" : " (on, set outside this tool)") + st; }).join("\n"); } catch (e) {} }
  const lastBad = reps[0] ? reps[0].end : 0, okSince = (g.hist || []).filter((y) => y.s > lastBad).length;
  let all = "Game: " + g.name + "\nProblem reports kept: " + g.reports + " (the newest " + parts.length + " below)\nTimes it closed normally since the last problem: " + okSince + "\n\nWindows fixes for it that are on:\n" + (fixes || "(none)") + "\n\nThe problems, newest first:\n" + parts.join("\n\n");
  try { const t = await N.tools("hide", { text: all }); if (t && t.text) all = t.text; } catch (e) {}
  return { text: all, n: parts.length };
}
function askGameAI(g) {
  const ov = el("div"); ov.style.cssText = "position:fixed;inset:0;z-index:2147483050;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px";
  const b = el("div", "card"); b.style.cssText = "max-width:680px;width:100%;max-height:90vh;overflow:auto;border-color:var(--gold)";
  const close = () => { ov.remove(); removeEventListener("keydown", esc, true); }, esc = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  const h = el("div", "sec", "✨ Ask AI about " + g.name); h.style.marginTop = "0"; b.appendChild(h);
  b.appendChild(el("div", "kv", "Its last crash reports (up to 6), the Windows fixes that are on with how the problem reports went since, and how often it closed normally are sent to " + aiWho() + " when you press Ask. User and PC names are taken out first."));
  const out = el("div", "kv"); out.style.cssText = "white-space:pre-wrap;margin-top:12px;color:var(--text)"; b.appendChild(out);
  const keyName = "gameai:" + (g.repKey || g.key), kept = store.get(keyName, null);
  if (kept && kept.text) { out.textContent = kept.text; const k = el("small", "kv", "Asked " + when(kept.at) + "."); k.style.cssText = "display:block;margin-top:8px"; b.appendChild(k); }
  const foot = el("div", "acts"); foot.style.marginTop = "12px";
  const copy = btn("ghost", "Copy", async () => { await navigator.clipboard.writeText(out.textContent); toast("Copied."); }); copy.hidden = !(kept && kept.text);
  const ask = btn("", kept && kept.text ? "Ask again" : "Ask", async () => {
    ask.disabled = true; copy.hidden = true;
    try {
      out.textContent = "Collecting its reports…"; const ctx = await gameAIContext(g);
      if (!ctx.n) { out.textContent = "Its reports couldn't be read."; return; }
      out.textContent = aiWho() + " is reading its reports…";
      const prompt = "A PC game keeps having problems. Below is everything a crash monitoring tool on the player's PC collected about this game: its recent crashes or freezes (newest first), the Windows fixes that are on (for the ones the tool turned on: how many problem reports there were in the 7 days before and since), and how often the game closed normally since the last problem.\n\nAnswer the player in plain words, without jargon, in this order:\n1. What the problems have in common (or that they differ), in two or three sentences.\n2. The most likely cause, how sure you are, and the evidence.\n3. The ONE thing to try next, concretely (which setting, driver, file or launch option), and how to tell whether it worked.\n4. If that doesn't help: at most three more things, most likely first.\nSay which fixes that are on seem to help and which could be undone. Don't propose a fix that is already on. If it points to a bug in the game itself, say so plainly and what to report to its developer. No introduction, no headings beyond the numbers.\n\n" + ctx.text;
      const res = await window.askAI(prompt);
      if (!res.ok) { out.textContent = res.error === "none" ? "Choose an AI in Settings → AI/Internet first." : res.error; return; }
      out.textContent = res.text || aiWho() + " sent an empty answer."; if (res.text) { store.set(keyName, { text: res.text, at: Date.now() }); copy.hidden = false; ask.textContent = "Ask again"; }
    } finally { ask.disabled = false; }
  });
  foot.appendChild(ask); foot.appendChild(copy); foot.appendChild(el("span", "grow")); foot.appendChild(btn("ghost", "Close", close)); b.appendChild(foot);
  ov.appendChild(b); ov.onclick = (e) => { if (e.target === ov) close(); }; addEventListener("keydown", esc, true); document.body.appendChild(ov); ask.focus();
}
function coverByName(g) {
  const ov = el("div"); ov.style.cssText = "position:fixed;inset:0;z-index:2147483050;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px";
  const b = el("div", "card"); b.style.cssText = "max-width:560px;width:100%;max-height:90vh;overflow:auto;border-color:var(--gold)";
  const close = () => { ov.remove(); removeEventListener("keydown", esc, true); }, esc = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  const h = el("div", "sec", "Find a cover by name"); h.style.marginTop = "0"; b.appendChild(h);
  const note = el("div", "kv", "The name you type is sent to Steam's shop when you press Search, and nothing else. The cover you pick is downloaded once and kept on this PC."); b.appendChild(note);
  const row = el("div", "row"); row.style.cssText = "gap:8px;margin-top:10px"; const nm = el("input"); nm.type = "text"; nm.value = g.name; nm.maxLength = 80; nm.style.flex = "1"; nm.spellcheck = false; nm.placeholder = "The game's name"; row.appendChild(nm);
  const list = el("div"); list.style.marginTop = "8px";
  const go = async () => {
    list.textContent = ""; list.appendChild(el("div", "kv", "Asking store.steampowered.com…"));
    const x = await N.steamfind(nm.value.trim()); list.textContent = "";
    if (!x || !x.ok) { list.appendChild(el("div", "kv", (x && x.error) || "It couldn't be searched.")); return; }
    if (!x.items.length) { list.appendChild(el("div", "kv", "Steam's shop lists nothing under that name. Try fewer words, or use Cover picture… with a picture of your own.")); return; }
    for (const it of x.items) { const d = el("div", "find s-info"); d.style.cssText = "display:flex;gap:10px;align-items:center";
      if (it.img) { const im = el("img"); im.src = it.img; im.alt = ""; im.loading = "lazy"; im.style.cssText = "width:92px;height:auto;border-radius:6px;flex:none"; d.appendChild(im); }
      const t = el("div", "grow"); t.appendChild(el("b", null, it.name)); d.appendChild(t);
      d.appendChild(btn("small", "Use this cover", async () => { const r = await N.cover({ key: g.key, steam: it.id }); if (!r || !r.ok) throw new Error((r && r.error) || "The cover couldn't be saved."); ARTC.delete(g.key); close(); toast("Cover saved for " + g.name + "."); refresh(); })); list.appendChild(d); }
  };
  row.appendChild(btn("small", "Search", go, "Sends the name you typed to Steam's shop, and nothing else"));
  nm.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); go(); } };
  b.appendChild(row); b.appendChild(list);
  const foot = el("div", "acts"); foot.style.marginTop = "12px"; foot.appendChild(btn("ghost", "Cancel", close)); b.appendChild(foot);
  ov.onclick = (e) => { if (e.target === ov) close(); }; addEventListener("keydown", esc, true);
  ov.appendChild(b); document.body.appendChild(ov); nm.focus(); nm.select();
}
function chooseGame(g, after) {
  const ov = el("div"); ov.style.cssText = "position:fixed;inset:0;z-index:2147483050;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px";
  const b = el("div", "card"); b.style.cssText = "max-width:560px;width:100%;max-height:90vh;overflow:auto;border-color:var(--gold)";
  const h = el("div", "sec", "Which game is this?"); h.style.marginTop = "0"; b.appendChild(h);
  b.appendChild(el("div", "kv", "Program: " + g.exe + ". The app took it for “" + g.name + "”."));
  const lab = (t) => { const l = el("div", "kv", t); l.style.cssText = "margin:10px 0 4px;font-weight:700"; return l; };
  b.appendChild(lab("Its name"));
  const row = el("div", "row"); row.style.cssText = "gap:8px"; const nm = el("input"); nm.type = "text"; nm.value = g.name; nm.maxLength = 60; nm.style.flex = "1"; nm.spellcheck = false; row.appendChild(nm);
  const list = el("div"); list.style.marginTop = "6px";
  row.appendChild(btn("ghost small", "Search Steam", async () => {
    list.textContent = ""; list.appendChild(el("div", "kv", "Asking store.steampowered.com…"));
    const x = await N.steamfind(nm.value.trim()); list.textContent = "";
    if (!x || !x.ok) { list.appendChild(el("div", "kv", (x && x.error) || "It couldn't be searched.")); return; }
    if (!x.items.length) { list.appendChild(el("div", "kv", "Steam's shop lists nothing under that name. A game that isn't on Steam needs only its name.")); return; }
    for (const it of x.items) { const d = el("div", "find s-info"); d.style.cssText = "display:flex;gap:10px;align-items:center"; const t = el("div", "grow"); t.appendChild(el("b", null, it.name)); const sm = el("small", "kv", "Steam number " + it.id); sm.style.display = "block"; t.appendChild(sm); d.appendChild(t);
      d.appendChild(btn("small", "This one", async () => { nm.value = it.name.slice(0, 60); st.value = it.id; [...list.children].forEach((c) => c.classList.remove("s-ok")); d.classList.add("s-ok"); })); list.appendChild(d); }
  }, "Sends the name you typed to Steam's shop, and nothing else"));
  if (N.pcgwfind) row.appendChild(btn("ghost small", "Search PCGamingWiki", async () => {
    list.textContent = ""; list.appendChild(el("div", "kv", "Asking www.pcgamingwiki.com…"));
    const x = await N.pcgwfind(nm.value.trim()); list.textContent = "";
    if (!x || !x.ok) { list.appendChild(el("div", "kv", (x && x.error) || "It couldn't be searched.")); return; }
    if (!x.items.length) { list.appendChild(el("div", "kv", "PCGamingWiki has no page under that name. Try fewer words, or paste the page's link below.")); return; }
    for (const it of x.items) { const d = el("div", "find s-info"); d.style.cssText = "display:flex;gap:10px;align-items:center"; const t = el("div", "grow"); t.appendChild(el("b", null, it.name)); const sm = el("small", "kv", "PCGamingWiki page"); sm.style.display = "block"; t.appendChild(sm); d.appendChild(t);
      d.appendChild(btn("small", "This one", async () => { nm.value = it.name.slice(0, 60); pw.value = it.name; [...list.children].forEach((c) => c.classList.remove("s-ok")); d.classList.add("s-ok"); })); list.appendChild(d); }
  }, "Sends the name you typed to PCGamingWiki, and nothing else. An original game and its remaster are separate pages there, with different fixes."));
  row.style.flexWrap = "wrap";
  b.appendChild(row); b.appendChild(list);
  b.appendChild(lab("Its PCGamingWiki page or link (optional)"));
  const pw = el("input"); pw.type = "text"; pw.value = g.pcgw || ""; pw.placeholder = "For example Grand Theft Auto: San Andreas, or the page's link"; pw.style.width = "100%"; pw.spellcheck = false; b.appendChild(pw);
  b.appendChild(el("div", "kv", "The page the PCGamingWiki button on a report reads. An original and its remaster have different pages and different fixes, and Steam often lists only the newer one. Leave it empty to let the app find the page from the Steam number or the name."));
  b.appendChild(lab("Its Steam number or shop link (optional)"));
  const st = el("input"); st.type = "text"; st.value = g.steam || ""; st.placeholder = "For example 123456, or https://store.steampowered.com/app/123456/"; st.style.width = "100%"; st.spellcheck = false; b.appendChild(st);
  b.appendChild(el("div", "kv", "Used for the Steam patch notes on a report (and to find the PCGamingWiki page when none is chosen above). Leave it empty for a game that isn't on Steam, or to go back to what the app finds by itself."));
  const acts = el("div", "row"); acts.style.cssText = "gap:8px;justify-content:flex-end;margin-top:14px";
  const close = () => { ov.remove(); document.removeEventListener("keydown", esc, true); }, esc = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  acts.appendChild(btn("ghost", "Cancel", async () => close()));
  acts.appendChild(btn("", "Save", async () => { const n = nm.value.trim(); if (!n) throw new Error("Give the game a name."); if (st.value.trim() && !/(?:\/app\/|^)\d{1,9}(?:\D|$)/.test(st.value.trim())) throw new Error("That isn't a Steam number or a Steam shop link.");
    const y = await N.game({ key: g.key, name: n, steam: st.value.trim(), pcgw: pw.value.trim() }); if (!y || !y.ok) throw new Error("It couldn't be saved."); close(); toast("Saved. Its reports and searches now say “" + n + "”."); if (after) after(); }));
  b.appendChild(acts); ov.appendChild(b); ov.onclick = (e) => { if (e.target === ov) close(); }; document.addEventListener("keydown", esc, true); document.body.appendChild(ov); nm.focus(); nm.select();
}
/* Fixes you can undo, for this report's game: each one says what it changes; Turn on changes it, Undo puts back exactly
 * what was there before (kept by the app, even after a restart). Only your own Windows settings are touched (HKCU, and
 * for the power plan Windows' own switch): no administrator, nothing put into the game. */
const UNDO_FIX = {
  fso: ["Turn off fullscreen optimizations for this game", "Windows' own tweak to fullscreen games. Turning it off for one game often stops crashes, black screens and stutter when switching windows (Alt+Tab)."],
  gpu: ["Always use the high-performance graphics card for this game", "On a PC with two graphics chips (a laptop, or a processor with its own graphics), it stops the game starting on the weaker one, which can crash it or make it very slow."],
  admin: ["Run this game as administrator", "Some older games, and games in a folder Windows protects, fail to save, to start or to update without it. It gives the game full access to your PC, Windows asks every time it starts, and some games or anti-cheats refuse to run that way."],
  dpi: ["Let this game handle high-DPI scaling itself", "When Windows scales a game's window (a 4K screen set to 150%, say), the picture can be blurry, the wrong size, or the mouse can click beside where it points. This tells Windows to leave the scaling to the game."],
  autohdr: ["Turn off Auto HDR for this game", "Auto HDR adds HDR to games that don't have it. In some it causes washed-out colours, flicker or crashes at start-up."],
  winopt: ["Turn off optimizations for windowed games, for this game", "Windows 11 changes how windowed and borderless games draw. It usually helps; in some games it causes stutter, flicker or a black window."],
  win8: ["Run this game in Windows 8 compatibility mode", "For games made before Windows 10 that don't start or crash at once. Try this before the Windows 7 mode; only one of the two can be on."],
  win7: ["Run this game in Windows 7 compatibility mode", "For older games that don't start or crash at once and that the Windows 8 mode didn't help. Only one of the two can be on."],
  dvr: ["Turn off Xbox Game Bar's background recording", "Game Bar can keep recording the last minutes of play in the background; that costs performance and can cause stutter."],
  gamebar: ["Turn off Xbox Game Bar's captures", "Stops Game Bar taking screenshots and clips at all (Win+Alt+R and the like). Its capture hooks can clash with a game's own overlay or with other recording tools."],
  xboxbtn: ["Stop the controller's Xbox button opening Game Bar", "Pressing the Xbox button on a controller opens Game Bar over the game, which can take the game out of fullscreen or freeze its input."],
  gamemode: ["Turn off Game Mode", "Game Mode gives the game priority over other programs. It usually helps or does nothing; on some PCs it causes stutter, or problems for recording and streaming tools running next to the game."],
  vrr: ["Turn off variable refresh rate for windowed games", "Windows can use G-SYNC / FreeSync for games in a window. On some monitors that causes flicker or changing brightness."],
  power: ["Use Windows' High performance power plan", "Stops the processor and devices slowing down to save power, which can cause stutter and short freezes. Uses more electricity; many laptops don't have this plan."],
};
/* (owner 12-11, queue Q007) a crash soon after a change in Game settings says so, with Put back: the file as it was
   before the change (the backup Game settings made just before saving). Changes in the 3 hours before the crash. */
function settingsChangeCard(r) {
  const c = el("div", "card"); c.style.marginTop = "10px"; c.hidden = true;
  const ago = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60) + " min" : ""); };
  const fill = guard(async () => {
    const x = await N.gset("near", { exe: r.game.exe, end: r.end }); c.textContent = "";
    if (!x || !x.ok || !x.list.length) { c.hidden = true; return; }
    c.hidden = false;
    c.appendChild(el("div", "sec", "You changed this game's settings before this crash")).style.margin = "0 0 6px";
    c.appendChild(el("div", "kv", "The change may have caused it. Put back sets the file as it was before the change (Game settings kept a copy), then play again."));
    for (const f of x.list) {
      const d = el("div"); d.style.cssText = "margin-top:10px;padding-top:8px;border-top:1px solid var(--line,#262a33)";
      d.appendChild(el("b", null, f.name)); d.appendChild(el("span", "kv", " · " + ago(r.end - f.at) + " before the crash" + (f.n > 1 ? " (" + f.n + " saves)" : "")));
      if (f.what && f.what.length) { const u = el("ul"); u.style.cssText = "margin:6px 0 0;padding-left:18px"; for (const w of f.what) u.appendChild(el("li", "kv", w.key + (w.to === "edited" ? " (edited by hand)" : ": " + (w.from || "(not set)") + " → " + w.to))); d.appendChild(u); }
      const row = el("div", "row"); row.style.marginTop = "8px";
      if (f.has) row.appendChild(btn("small", "Put back", async () => {
        if (!await agConfirm("Put back " + f.name + " as it was before this change?\n\nThe file as it is now is kept as a backup first, so this can be undone in Game settings → Backups.")) return;
        const y = await N.gset("restore", { file: f.file, name: f.bak, game: f.game }); if (!y || !y.ok) throw new Error((y && y.error) || "It couldn't be put back.");
        toast("Put back. Start the game again to try it."); fill();
      }));
      else row.appendChild(el("span", "kv", "The copy from before this change is gone (Game settings keeps the newest ones)."));
      d.appendChild(row); c.appendChild(d);
    }
  });
  fill(); return c;
}
function undoFixesCard(id, r) {
  const c = el("details", "card"); c.style.marginTop = "10px"; c.open = store.get("fixOpen", false) === true;
  c.addEventListener("toggle", () => { store.set("fixOpen", c.open); if (c.open) fill(); });
  const sm = el("summary", "sec", "Fixes you can undo"); sm.style.cssText = "cursor:pointer;margin:0"; c.appendChild(sm);
  const box = el("div"); box.style.marginTop = "8px"; c.appendChild(box);
  let Q = "";
  const fill = guard(async () => {
    box.textContent = ""; box.appendChild(el("div", "kv", "Reading how they are now…"));
    const x = await N.fix("list", { id }); box.textContent = "";
    if (!x || !x.ok) { box.appendChild(el("div", "kv", (x && x.error) || "They couldn't be read.")); return; }
    box.appendChild(el("div", "kv", "One at a time, then play again. Undo puts back exactly what was there before. Only your own Windows settings are changed (no administrator)."));
    const q = el("input"); q.type = "search"; q.placeholder = "Search the fixes"; q.value = Q; q.style.cssText = "width:100%;margin:8px 0 2px"; box.appendChild(q);
    const listBox = el("div", "ulist"); box.appendChild(listBox);
    // the ones this app turned on come first, those after which the problems went down before the others; then the rest
    const score = (f) => f.mine ? (f.stats && f.stats.before > f.stats.after ? 0 : 1) : f.all ? 3 : 2;
    const sorted = x.list.slice().sort((a, b) => score(a) - score(b));
    const paint = () => {
      listBox.textContent = ""; const s = Q.trim().toLowerCase(); let lastGroup = "", into = listBox;
      const hit = (f) => { const [t1, t2] = UNDO_FIX[f.fix] || [f.fix, ""]; return !s || (t1 + " " + t2).toLowerCase().includes(s); };
      const mineN = sorted.filter((f) => f.mine && hit(f)).length;
      for (const f of sorted) {
        const [title, text] = UNDO_FIX[f.fix] || [f.fix, ""];
        if (!hit(f)) continue;
        const group = f.mine ? "Turned on by this app" : f.all ? "For every game" : "For this game only";
        if (group !== lastGroup) {
          const css = "margin:12px 0 2px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;font-size:12px";
          if (f.mine) {
            /* the fixes this app turned on are folded (owner 12-20): the list to choose the next one from comes first;
               open while searching, and it stays the way you left it */
            const fold = el("details", "ugroup-fold"); fold.open = !!s || store.get("fixMineOpen", false) === true;
            const sm = el("summary", "kv ugroup"); sm.style.cssText = css + ";cursor:pointer"; sm.appendChild(el("span", null, group)); sm.appendChild(el("span", null, " (" + mineN + ")"));
            fold.appendChild(sm); fold.addEventListener("toggle", () => { if (!s) store.set("fixMineOpen", fold.open); });
            listBox.appendChild(fold); into = fold;
          } else { const h = el("div", "kv ugroup", group); h.style.cssText = css; listBox.appendChild(h); into = listBox; }
          lastGroup = group;
        }
        const d = el("div", "find s-" + (f.on ? "ok" : "info")); d.style.cssText = "display:flex;gap:10px;align-items:center";
        const t = el("div", "grow"); t.appendChild(el("b", null, title)); t.appendChild(el("span", null, text));
        t.appendChild(el("small", "kv", f.error ? f.error : f.mine ? "On · changed by aGoldenDiagnose " + when(f.at) : f.on ? "On · set outside this app, or by an earlier version of it" : "Off"));
        if (f.mine && f.stats) { const st = f.stats, verdictText = st.before === 0 && st.after === 0 ? "No problem reports in the 7 days before it or since." : st.after < st.before ? "Problem reports: " + st.before + " in the 7 days before, " + st.after + " in the " + st.days + " day" + (st.days === 1 ? "" : "s") + " since. It seems to help." : st.days < 2 ? "Problem reports: " + st.before + " in the 7 days before, " + st.after + " since (too soon to tell)." : "Problem reports: " + st.before + " in the 7 days before, " + st.after + " in the " + st.days + " days since. No improvement so far: consider Undo.";
          const sv = el("small", "kv", verdictText + (f.all ? " (every game)" : " (this game)")); if (st.after < st.before) sv.style.color = "var(--ok,#56d364)"; t.appendChild(sv); }
        t.querySelectorAll("small").forEach((x) => (x.style.display = "block")); d.appendChild(t);
        if (!f.error && f.mine) d.appendChild(btn("ghost small", "Undo", async () => { const y = await N.fix("undo", { id, fix: f.fix }); if (!y || !y.ok) throw new Error((y && y.error) || "It couldn't be undone."); toast("Put back as it was."); fill(); }));
        else if (!f.error && f.on) d.appendChild(btn("ghost small", "Turn off", async () => {
          if (!await agConfirm(title + ": turn it off?\n\nIt wasn't turned on from here, so the app doesn't know what was there before. Turning it off puts Windows' usual setting back" + (f.all ? ", for every game" : ", for this game") + ". You can turn it on again here.")) return;
          const y = await N.fix("off", { id, fix: f.fix }); if (!y || !y.ok) throw new Error((y && y.error) || "It couldn't be changed."); toast("Turned off: Windows' usual setting is back."); fill(); }, "It was on before this app could note what was there: this puts Windows' usual setting back"));
        else if (!f.error && !f.on) d.appendChild(btn("small", f.all ? "Turn on (for every game)" : "Turn on", async () => {
          if (f.all && !await agConfirm(title + "?\n\nThis is for every game, not only this one. Undo here puts it back.")) return;
          if (f.fix === "admin" && !await agConfirm("Run this game as administrator?\n\nWindows will ask each time it starts. A game running as administrator can change anything on the PC, so only do this for a game you trust. Undo here puts it back.")) return;
          const y = await N.fix("on", { id, fix: f.fix }); if (!y || !y.ok) throw new Error((y && y.error) || "It couldn't be changed."); toast("Done. Start the game again to try it (Undo is here if it doesn't help)."); fill(); }));
        into.appendChild(d);
      }
      if (!listBox.children.length) listBox.appendChild(el("div", "kv", "No fix matches that search."));
    };
    q.oninput = () => { Q = q.value; paint(); }; paint();
    // the launch option that starts this game in a window, for the engines the app can tell from the game's files
    const launchHint = (box2) => { if (!x.engine) return; const e = el("small", "kv"); e.style.cssText = "display:block;margin-top:8px"; e.appendChild(document.createTextNode("This looks like " + (/^[aeiou]/i.test(x.engine.name) ? "an " : "a ") + x.engine.name + " game. To start it in a window, add this launch option" + (x.launcher === "Steam" ? " in Steam (the game's Properties → General → Launch options)" : " in its launcher or shortcut") + ": "));
      for (const [opt, what] of [[x.engine.option, "window"], [x.engine.borderless, "borderless"]]) { const cd = el("code", null, opt); cd.style.cssText = "font-family:ui-monospace,Consolas,monospace;padding:1px 6px;border:1px solid var(--line);border-radius:4px;user-select:all;margin-right:4px"; e.appendChild(cd); e.appendChild(document.createTextNode("(" + what + ") ")); }
      box2.appendChild(e); };
    let winShown = false;
    if (!winShown && x.engine) { const w = el("div", "find s-info"); w.style.cssText = "display:block;margin-top:14px"; w.appendChild(el("b", null, "Start this game in a window")); launchHint(w); box.appendChild(w); }
  });
  if (c.open) fill();
  return c;
}
/* Known issues and patches: what's written about this game elsewhere, looked up only when you press a button (each
 * button says which site it asks). Titles with links; the pages open in your browser. Below them, the app's own fix
 * list: advice that can be added to between versions with "Check for new fixes" (one small file from the app's page). */
function knownIssuesCard(id, r, a) {
  const c = el("div", "card"); c.style.marginTop = "10px";
  const h = el("div", "sec", "Known issues and patches for this game"); h.style.marginTop = "0"; c.appendChild(h);
  c.appendChild(el("div", "kv", "Each button asks one site about this game (by its Steam number, or its name), only when you press it. Nothing about you or your PC is sent."));
  const row = el("div", "row"); row.style.cssText = "gap:8px;margin-top:8px;flex-wrap:wrap"; c.appendChild(row);
  const out = el("div"); out.style.marginTop = "8px"; c.appendChild(out);
  const linux = r.platform === "linux";
  const SRC = [["pcgw", "PCGamingWiki: fixes for this game", "pcgamingwiki.com"], ["news", "Steam: patch notes", "api.steampowered.com"]].concat(linux ? [["linux", "Linux: ProtonDB and anti-cheat", "protondb.com, raw.githubusercontent.com"]] : []);
  const show = (what, x) => {
    out.textContent = "";
    if (!x || !x.ok) { out.appendChild(el("div", "kv", (x && x.error) || "It couldn't be looked up.")); return; }
    if (x.note) out.appendChild(el("div", "kv", x.note));
    if (what === "pcgw" && x.url) { const p = el("div", "kv"); p.appendChild(document.createTextNode("Page: ")); const l = el("a", null, x.page); l.href = "#"; l.onclick = (e) => { e.preventDefault(); window.native.openUrl(x.url); }; p.appendChild(l); out.appendChild(p); }
    let q = null, list = el("div");
    if ((x.items || []).length > 8) { q = el("input"); q.type = "search"; q.placeholder = "Search these titles"; q.style.cssText = "width:100%;margin:6px 0"; out.appendChild(q); }
    const collapsed = {};   // which category headers the user folded shut (kept while this lookup is open)
    const paint = () => { list.textContent = ""; const s = q ? q.value.trim().toLowerCase() : ""; let g = null, body = null;
      for (const it of x.items || []) { if (s && !String(it.title).toLowerCase().includes(s)) continue;
        const grp = it.group || "";
        if (grp !== g) { g = grp;
          if (grp) {                       // every category header folds its items open or shut when you click it
            const open = !collapsed[grp]; const gh = el("div", "kv"); gh.style.cssText = "margin:10px 0 2px;font-weight:700;cursor:pointer;user-select:none;display:flex;align-items:center;gap:6px";
            const car = el("span", null, open ? "▾" : "▸"); car.style.cssText = "width:12px;font-size:11px;opacity:.8"; gh.appendChild(car); gh.appendChild(document.createTextNode(grp));
            body = el("div"); body.style.display = open ? "" : "none";
            gh.onclick = () => { const nowOpen = body.style.display === "none"; body.style.display = nowOpen ? "" : "none"; car.textContent = nowOpen ? "▾" : "▸"; collapsed[grp] = !nowOpen; };
            list.appendChild(gh); list.appendChild(body);
          } else body = null; }
        const d = el("div", "find s-" + (it.near ? "warn" : "info")); d.style.cssText = "display:flex;gap:10px;align-items:center"; const t = el("div", "grow");
        t.appendChild(el("b", null, it.title)); if (it.t) t.appendChild(el("small", "kv", new Date(it.t).toLocaleDateString() + (it.feed ? " · " + it.feed : "") + (it.near ? " · in the 3 days before this problem" : "")));
        d.appendChild(t); if (it.url) d.appendChild(btn("ghost small", "Open", () => window.native.openUrl(it.url))); (body || list).appendChild(d); }
      if (!list.children.length) list.appendChild(el("div", "kv", (x.items || []).length ? "Nothing matches that search." : "Nothing listed.")); };
    if (q) q.oninput = paint; paint(); out.appendChild(list);
    if (what === "news" && (x.items || []).some((i) => i.near)) out.appendChild(el("div", "kv", "A patch or news item came out in the 3 days before this problem. If it started right after an update, check the game's own notes and discussions for the same report."));
    if (x.credit) { const cr = el("div", "kv", x.credit); cr.style.cssText = "margin-top:6px;font-size:12px;opacity:.8"; out.appendChild(cr); }
  };
  for (const [what, label, host] of SRC) row.appendChild(btn("ghost small", label, async (e) => { out.textContent = ""; out.appendChild(el("div", "kv", "Asking " + host + "…")); show(what, await N.sources(id, what)); }, "Asks " + host + " about this game, now"));
  // the app's fix list
  const fl = el("div"); fl.style.marginTop = "12px"; c.appendChild(fl);
  const kind = (a && a.kind) || r.kind || "", mod = String((a && a.module) || (r.verdict && r.verdict.module) || "").toLowerCase(), words = ((r.logHits || []).map((x) => x.text).join("\n") + "\n" + ((a && a.title) || "") + "\n" + ((a && a.why) || "")).toLowerCase();
  const drawList = (L, note) => {
    fl.textContent = ""; const head = el("div", "row"); head.style.cssText = "gap:8px;align-items:center;flex-wrap:wrap";
    const hb = el("b", null, "More things to try"); head.appendChild(hb); head.appendChild(el("span", "kv grow", L.fixes.length ? "Fix list of " + (L.updated || "version " + L.version) + " (" + L.fixes.length + " entries)" : "No fix list downloaded yet."));
    head.appendChild(btn("ghost small", "Check for new fixes", async () => { const y = await N.fixlist("check"); if (!y || !y.ok) throw new Error((y && y.error) || "It couldn't be checked."); drawList(y.list, y.note || ""); }, "Downloads one small file (fixes.json) from this app's page on GitHub. Nothing is sent."));
    fl.appendChild(head); if (note) fl.appendChild(el("div", "kv", note));
    const fit = L.fixes.filter((f) => (!f.os || f.os === (linux ? "linux" : "windows")) && (!f.when.kinds.length || f.when.kinds.includes(kind)) && (!f.when.modules.length || f.when.modules.some((m) => mod.includes(m))) && (!f.when.words.length || f.when.words.some((w) => words.includes(w))));
    for (const f of fit.slice(0, 12)) { const d = el("div", "find s-info"); d.style.cssText = "display:flex;gap:10px;align-items:center"; const t = el("div", "grow"); t.appendChild(el("b", null, f.title)); t.appendChild(el("span", null, f.text));
      t.querySelector("span").style.display = "block"; if (f.fix && UNDO_FIX[f.fix]) { const sm2 = el("small", "kv", "The app can do this for you: “" + UNDO_FIX[f.fix][0] + "” under Fixes you can undo."); sm2.style.display = "block"; t.appendChild(sm2); }
      d.appendChild(t); if (f.link) d.appendChild(btn("ghost small", "Open", () => window.native.openUrl(f.link))); fl.appendChild(d); }
    if (L.fixes.length && !fit.length) fl.appendChild(el("div", "kv", "Nothing in the list fits this kind of problem."));
  };
  N.fixlist("get").then((y) => drawList((y && y.list) || { version: 0, updated: "", fixes: [] }, "")).catch(() => {});
  return c;
}
function drawChart() {
  const cv = $("chart"); if (!cv || !OPEN) return;
  const rows = OPEN.range === "tail" ? OPEN.tail : OPEN.tl, r = OPEN.r, dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr;
  const g = cv.getContext("2d"); g.scale(dpr, dpr); g.clearRect(0, 0, W, H);
  const padL = 36, padB = 20, padT = 8, pw = W - padL - 8, ph = H - padT - padB, t0 = rows[0][0], t1 = rows[rows.length - 1][0], X = (t) => padL + (t1 > t0 ? ((t - t0) / (t1 - t0)) * pw : 0), Y = (p) => padT + ph - (Math.max(0, Math.min(100, p)) / 100) * ph;
  g.strokeStyle = "rgba(255,255,255,.08)"; g.fillStyle = "rgba(255,255,255,.45)"; g.font = "11px system-ui"; g.lineWidth = 1;
  for (const p of [0, 25, 50, 75, 100]) { g.beginPath(); g.moveTo(padL, Y(p)); g.lineTo(W - 8, Y(p)); g.stroke(); g.fillText(p + "%", 4, Y(p) + 4); }
  const span = t1 - t0; for (let i = 0; i <= 4; i++) { const t = t0 + (span * i) / 4, label = "-" + D.fmtDur(t1 - t).replace(/ \d+ s$/, ""); g.fillText(i === 4 ? "end" : label, Math.min(W - 40, X(t) - 10), H - 5); }
  // not responding: red bands
  g.fillStyle = "rgba(255,123,114,.22)"; let from = null; for (const row of rows) { if (row[9] > 0 && from === null) from = row[0]; if ((row[9] === 0 || row === rows[rows.length - 1]) && from !== null) { g.fillRect(X(from), padT, Math.max(2, X(row[0]) - X(from)), ph); from = null; } }
  const lg = $("legend"); lg.textContent = "";
  for (const [key, label, color, idx, maxOf, unit] of SERIES) {
    const max = maxOf(r), last = rows[rows.length - 1][idx], has = rows.some((x) => x[idx] > 0);
    if (!has || (unit === "MB" && !max)) continue;
    const b = el("button", "ghost" + (OPEN.off.has(key) ? " off" : "")); b.type = "button"; const dot = el("i"); dot.style.background = color; b.appendChild(dot); b.appendChild(document.createTextNode(label + ": " + (unit === "MB" ? D.fmtMB(Math.max(0, last)) : Math.round(Math.max(0, last)) + (unit === "%" ? "%" : " °C"))));
    b.onclick = () => { if (OPEN.off.has(key)) OPEN.off.delete(key); else OPEN.off.add(key); store.set("chartOff", [...OPEN.off]); drawChart(); }; lg.appendChild(b);
    if (OPEN.off.has(key)) continue;
    g.strokeStyle = color; g.lineWidth = 1.6; g.beginPath(); let pen = false;
    for (const row of rows) { const val = row[idx]; if (val < 0) { pen = false; continue; } const p = unit === "MB" ? (val / max) * 100 : val; if (pen) g.lineTo(X(row[0]), Y(p)); else { g.moveTo(X(row[0]), Y(p)); pen = true; } }
    g.stroke();
  }
  if (rows.some((x) => x[9] > 0)) { const n = el("span", "kv", "Red bands: the window wasn't responding"); lg.appendChild(n); }
}
addEventListener("resize", () => { if (OPEN && !$("repView").hidden) drawChart(); });

/* ---------------------------------------------------------------- reading a collected file */
let VIEW = { errs: [], at: -1 };
async function viewFile(name, line) {
  const x = await N.file(OPEN.id, name); if (!x.ok) throw new Error("That file couldn't be read: " + x.error);
  $("viewName").textContent = name; $("viewFind").value = ""; const pre = $("viewText"); pre.textContent = "";
  const lines = x.text.split(/\r?\n/), cap = 20000, start = Math.max(0, lines.length - cap), frag = document.createDocumentFragment(); VIEW = { errs: [], at: -1 };
  if (start) frag.appendChild(el("span", "e", "[… the first " + start + " lines are not shown here; the whole file is in the report's folder …]\n"));
  for (let i = start; i < lines.length; i++) { const l = lines[i], isErr = l.length < 4000 && D.LOG_PATTERNS.some(([, re]) => re.test(l)); const s = el("span", isErr ? "e" : null, l + "\n"); s.dataset.n = i + 1; if (isErr) VIEW.errs.push(s); frag.appendChild(s); }
  pre.appendChild(frag); $("viewer").hidden = false; $("viewErr").hidden = !VIEW.errs.length; $("viewErr").textContent = VIEW.errs.length ? "Next error (" + VIEW.errs.length + ")" : "";
  const target = line ? pre.querySelector('span[data-n="' + line + '"]') : VIEW.errs[VIEW.errs.length - 1]; if (target) { target.scrollIntoView({ block: "center" }); VIEW.at = VIEW.errs.indexOf(target); } else pre.scrollTop = pre.scrollHeight;
}
$("viewBack").onclick = () => { $("viewer").hidden = true; $("viewText").textContent = ""; };
$("viewErr").onclick = () => { if (!VIEW.errs.length) return; VIEW.at = (VIEW.at + 1) % VIEW.errs.length; VIEW.errs[VIEW.at].scrollIntoView({ block: "center" }); };
$("viewFind").onkeydown = (e) => { if (e.key !== "Enter") return; const q = $("viewFind").value.trim().toLowerCase(); if (!q) return; const spans = [...$("viewText").children], from = VIEW.found === undefined ? 0 : VIEW.found + 1; for (let k = 0; k < spans.length; k++) { const i = (from + k) % spans.length; if (spans[i].textContent.toLowerCase().includes(q)) { VIEW.found = i; spans[i].scrollIntoView({ block: "center" }); spans[i].animate([{ background: "rgba(227,179,65,.5)" }, { background: "transparent" }], 1200); return; } } toast("Not found in this file."); };

/* ---------------------------------------------------------------- Fixes from the web
 * Two parts. Searches that open in the browser, already written for this game and this error (nothing needed for those).
 * And, with the Claude key from Settings, "Find fixes with Claude": Claude searches the web for this game and this error
 * and lists the fixes people report, each with the page it came from. */
function fixTerms(r, a) {
  const game = r.game.name, mod = (a.module || "").replace(/^.*[\\/]/, ""), words = [];
  const msg = ((r.logHits || []).filter((h) => h.tag === "crash" || h.tag === "gpu" || h.tag === "vram").slice(-1)[0] || {}).text || "";
  const short = msg.replace(/^\[[^\]]*\]\s*/g, "").replace(/0x[0-9a-f]{8,}/gi, "").replace(/\s+/g, " ").trim().split(" ").slice(0, 9).join(" ");
  const what = r.platform === "linux" && r.game && r.game.wine && a.kind !== "normal" ? "Proton " + (a.kind === "gpu" ? "graphics crash" : a.kind === "start" ? "won't start" : "crash") : a.kind === "start" ? "closes right after starting" : a.kind === "gpu" ? "graphics driver crash" : a.kind === "vram" ? "out of video memory" : a.kind === "oom" ? "out of memory crash" : a.kind === "hang" ? "freezes not responding" : a.kind === "pc" ? "PC restarts blue screen" : "crash";
  words.push([game + " " + what + " fix", "The problem in general"]);
  if (r.platform === "linux" && r.exit && r.exit.signal) words.push([game + " " + (r.game && r.game.wine ? "Proton " : "Linux ") + ({ SIGSEGV: "segfault", SIGABRT: "abort", SIGBUS: "bus error", SIGILL: "illegal instruction", SIGFPE: "floating point exception" }[r.exit.signal] || r.exit.signal) + " crash", "This error"]);          // a Linux crash is searched the way Linux players write it
  else if (a.errName) words.push([game + " " + a.errName + (a.errCode ? " 0x" + (a.errCode >>> 0).toString(16).toUpperCase() : ""), "This error"]);
  if (mod && !/^(ntdll|kernelbase|kernel32|ucrtbase)\.dll$/i.test(mod) && mod.toLowerCase() !== String(r.game.exe).toLowerCase()) words.push([game + " " + mod + " crash", "The file it crashed in"]);
  if (short.length > 12) words.push([game + ' "' + short + '"', "The line in its log"]);
  return words;
}
function fixesCard(r, a, id) {
  const c = el("div", "card"); c.style.marginTop = "10px"; c.appendChild(el("div", "sec", "Fixes from the web")); c.firstChild.style.marginTop = "0";
  c.appendChild(el("div", "kv", "Searches written for this game and this error. They open in your browser."));
  const link = (label, url, title) => { const x = el("a", "chiplink", label); x.href = url; x.target = "_blank"; x.rel = "noopener"; if (title) x.title = title; return x; };
  const enc = encodeURIComponent, game = r.game.name;
  for (const [q, label] of fixTerms(r, a)) {
    const row = el("div", "fixrow"); const t = el("div", "t"); t.appendChild(el("small", null, label)); t.appendChild(el("b", null, q)); row.appendChild(t);
    row.appendChild(link("Web", "https://search.brave.com/search?q=" + enc(q), "Search the web")); row.appendChild(link("Reddit", "https://search.brave.com/search?q=" + enc(q + " site:reddit.com"), "What players say on Reddit")); row.appendChild(link("Steam", "https://search.brave.com/search?q=" + enc(q + " site:steamcommunity.com"), "The game's Steam discussions"));
    c.appendChild(row);
  }
  const more = el("div", "row"); more.style.marginTop = "8px"; more.appendChild(link("PCGamingWiki: " + game, "https://www.pcgamingwiki.com/w/index.php?search=" + enc(game), "Known issues and fixes for this game")); c.appendChild(more);
  /* Fixes that are mods: for many games the working fix is a community patch (an unofficial patch, a crash or
     stutter fix, an ultrawide or frame-rate fix). These searches look on the sites where such fixes are published. */
  { const row = el("div", "fixrow"); const t = el("div", "t"); t.appendChild(el("small", null, "Community patches and fix mods")); t.appendChild(el("b", null, game + " fix / patch mod")); row.appendChild(t);
    const q = '"' + game + '" (fix OR patch OR crash OR "unofficial patch")';
    row.appendChild(link("Nexus Mods", "https://search.brave.com/search?q=" + enc(q + " site:nexusmods.com"), "Fix and patch mods for this game on Nexus Mods"));
    row.appendChild(link("GitHub", "https://search.brave.com/search?q=" + enc(q + " site:github.com"), "Community fixes published with their code"));
    row.appendChild(link("ModDB", "https://search.brave.com/search?q=" + enc(q + " site:moddb.com"), "Patches and fixes on ModDB, mostly for older games"));
    row.appendChild(link("Steam Workshop / guides", "https://search.brave.com/search?q=" + enc(q + " site:steamcommunity.com (workshop OR guide)"), "Workshop items and guides for this game"));
    c.appendChild(row);
    const warn = el("div", "kv", "A mod is someone else's program or files added to your game. Get it only from its own page on these sites (never a re-upload), read its description and comments first, and keep a copy of any file it replaces. In online games with anti-cheat, a mod can get the account banned: use them for single-player games, or check the game's rules.");
    warn.style.cssText = "margin-top:4px;font-size:12.5px"; c.appendChild(warn); }
  const out = el("div"); out.id = "fixOut"; out.style.marginTop = "10px"; c.appendChild(out);
  const kept = store.get("fix:" + id, null); if (kept && kept.text && aiShown()) drawFixes(out, kept);
  // ✨ its own row at the bottom of the card, above where the answer appears (it reads the whole page and the logs)
  const ai = el("div", "fixai");
  if (hasClaude()) ai.append(btn("", kept && kept.text ? "✨ Search again with Claude" : "✨ Find fixes with Claude", () => findFixes(), "Claude reads this whole report (the logs too) and searches the web for this game and this error (a few cents from your API balance)"), el("span", "kv", "Reads this whole report and the collected logs, then searches the web."));
  else if (orWeb()) ai.append(btn("", kept && kept.text ? "✨ Search again" : "✨ Find fixes on the web", () => findFixes(), "OpenRouter reads this whole report (the logs too) and searches the web (paid: about 2 cents per search, even with a free model)"), el("span", "kv", "Reads this whole report and the collected logs, then searches the web."));
  else if (aiShown()) ai.appendChild(el("span", "kv", "Searching the web for fixes needs Claude (Settings → AI), or OpenRouter with \"Let Find fixes search the web\" on."));
  if (ai.children.length) c.insertBefore(ai, out);
  return c;
}
function drawFixes(out, x) {
  out.textContent = ""; const t = el("div", "fixtext", x.text); out.appendChild(t);
  if ((x.links || []).length) { out.appendChild(el("div", "sec", "Where this comes from")); const ul = el("ol", "tips"); for (const l of x.links) { const li = el("li"), aEl = el("a", null, l.title || l.url); aEl.href = l.url; aEl.target = "_blank"; aEl.rel = "noopener"; li.appendChild(aEl); li.appendChild(el("small", "kv", "  " + String(l.url).replace(/^https?:\/\/(www\.)?/, "").split("/")[0])); ul.appendChild(li); } out.appendChild(ul); }
  out.appendChild(el("div", "kv", "Found on the web by " + (x.by || "Claude") + (x.at ? " on " + new Date(x.at).toLocaleDateString() : "") + ". These are other players' fixes: check a page before following it, and never turn off your antivirus or download a \"fix\" program because a forum post says so."));
}
/* everything the report page shows (what happened, the numbers, things to try, fixes already turned on and how they did,
   what else was running, the log lines that matter…) plus the important part of each log it collected (every error line
   and the last lines), for "Find fixes": user and PC names are hidden first, like Copy for Discord */
async function pageContext() {
  const { r } = OPEN; let page = "";
  const v = $("repView"); if (v) { const c = v.cloneNode(true); for (const x of c.querySelectorAll("button,#fixOut,.fixtext,input,select,canvas,svg")) x.remove();
    page = c.innerText.split(/\n+/).map((l) => l.trim()).filter((l) => l.length > 2).join("\n").slice(0, 9000); }
  const logs = []; let room = 14000;
  for (const f of (r.files || []).filter((f) => f.name && !/\.(dmp|mdmp|hdmp)$/i.test(f.name) && !f.skipped).slice(0, 6)) {
    if (room < 500) break; let x; try { x = await N.file(OPEN.id, f.name); } catch (e) { continue; } if (!x || !x.ok) continue;
    const lines = String(x.text).split(/\r?\n/), errs = []; lines.forEach((l, i) => { if (l.length < 2000 && D.LOG_PATTERNS.some(([, re]) => re.test(l))) errs.push((i + 1) + ": " + l.trim()); });
    const part = "=== " + f.name + " (" + lines.length + " lines) ===\nError lines:\n" + (errs.slice(-40).join("\n") || "(none)") + "\nLast lines:\n" + lines.slice(-50).join("\n");
    const cut = part.slice(0, Math.min(room, 4000)); logs.push(cut); room -= cut.length;
  }
  let all = "Everything on the report page:\n" + page + (logs.length ? "\n\nThe logs it collected (error lines and the end of each):\n" + logs.join("\n\n") : "");
  try { const t = await N.tools("hide", { text: all }); if (t && t.text) all = t.text; } catch (e) {}
  return all;
}
async function findFixes() {
  const { r, a, id } = OPEN, out = $("fixOut"); if (!canFix() || !out) return;
  out.textContent = (hasClaude() ? "Claude" : "OpenRouter") + " is searching the web for this game and this error… (this can take a minute)";
  const ctxText = await pageContext();
  const sys = r.system || {}, gpu = ((sys.gpus || [])[0] || {}).name || "", terms = fixTerms(r, a).map((x) => x[0]).join(" | ");
  const hits = (r.logHits || []).slice(-12).map((h) => h.text).join("\n").slice(0, 2500);
  const prompt = "A PC game has a problem and I need fixes that other players or the developer have reported on the web for THIS game and THIS problem. Look first on PCGamingWiki (pcgamingwiki.com), which keeps per-game fixes; then the game's Steam discussions and patch notes, the graphics driver's release notes (known issues for this game), and for ultrawide or multi-monitor problems the Widescreen Gaming Forum (wsgf.org); on Linux also ProtonDB. Also look for fixes that are mods or community patches (an unofficial patch, a crash, stutter, ultrawide or frame-rate fix): on Nexus Mods (nexusmods.com), GitHub, ModDB and the Steam Workshop, and in the Essential improvements section of the PCGamingWiki page. When a fix is a mod, say so plainly, name it and its author, link only its own page on one of those sites (never a re-upload site), say which files it adds or replaces, and warn that in an online game with anti-cheat a mod can get the account banned. Put official patches and settings first and mods after them.\n\nGame: " + r.game.name + (r.game.version ? " (version " + r.game.version + ")" : "") + (r.game.company ? ", by " + r.game.company : "") + "\nProgram: " + r.game.exe + "\nWhat happened: " + a.title + ". " + a.why + (a.errName ? "\nError: " + a.errName + (a.errCode ? " 0x" + (a.errCode >>> 0).toString(16) : "") : "") + (a.module ? "\nFile it crashed in: " + a.module : "") + (hits ? "\nLines from the game's log:\n" + hits : "") + ((r.crashFiles || []).length ? "\nCrash files left behind: " + r.crashFiles.join(", ") : "") + "\nPC: " + [sys.os, gpu, sys.gpuDriver ? "driver " + sys.gpuDriver : ""].filter(Boolean).join(", ") + "\nSearches to start from: " + terms + "\n\n" + ctxText + "\n\nUse everything above (the whole report page and the logs, not only the first error) to tell what really went wrong, then search the web (the game's Steam discussions, Reddit, PCGamingWiki, the developer's or publisher's support pages, patch notes). Then answer in plain text, no markdown symbols: first one sentence saying whether this is a known problem for this game. Then a numbered list of at most 6 fixes, most likely first; for each: what to do in concrete steps, and where it was reported (site name). Only include fixes that pages you found actually describe for this game or this exact error; if you found nothing specific to this game, say so plainly and give the fixes for the error in general instead. Never suggest turning off antivirus or security features, or downloading files from unofficial sites." + (window.agI18n ? agI18n.answerIn() : "");
  if (!hasClaude()) {          // OpenRouter with its paid web search (Settings → AI): the same question, its own citations
    const res = await aiChat([{ role: "user", content: prompt }], 3000, true);
    if (!res.ok) { out.textContent = res.error; return; }
    if (!res.text) { out.textContent = "The answer was empty. Try again."; return; }
    const seen = new Set(), links = (res.links || []).filter((l) => /^https:\/\//.test(String(l.url)) && !seen.has(l.url) && seen.add(l.url)).slice(0, 12).map((l) => ({ url: l.url, title: String(l.title || "").slice(0, 140) }));
    const x = { text: res.text, links, at: Date.now(), by: "OpenRouter (" + store.get("aiOrModel", "") + ")" }; store.set("fix:" + id, x); drawFixes(out, x); return;
  }
  const tools = [{ type: "web_search_20250305", name: "web_search", max_uses: 5 }];
  const messages = [{ role: "user", content: prompt }]; let blocks = [];
  for (let turn = 0; turn < 4; turn++) {                 // a long search can pause: the paused answer is sent back as it is and it carries on
    const res = await claude({ model: store.get("aiModel", "claude-sonnet-5-5"), max_tokens: 3000, tools, messages });
    let j = null; try { j = JSON.parse(res.body); } catch (e) {}
    if (!res.ok || res.status !== 200) { const m = (j && j.error && j.error.message) || ""; out.textContent = !res.ok ? "Couldn't reach Claude. Check the internet connection." : res.status === 401 ? "That Claude API key isn't accepted. Check it in Settings." : /credit balance/i.test(m) ? "Your Claude API balance is empty (Claude Console > Billing)." : /web search|web_search/i.test(m) ? "Web search isn't turned on for your Claude API account (Claude Console > Settings > Privacy). " + m : m || "Claude answered with an error (" + res.status + ")."; alog("find fixes: " + res.status + " " + m.slice(0, 300), true); return; }
    blocks = blocks.concat(j.content || []);
    if (j.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: j.content });
  }
  const text = blocks.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
  const links = [], seen = new Set(), add = (u, t) => { if (!/^https:\/\//.test(String(u)) || seen.has(u) || links.length >= 12) return; seen.add(u); links.push({ url: u, title: String(t || "").slice(0, 140) }); };
  for (const b of blocks) if (b.type === "text") for (const ci of b.citations || []) add(ci.url, ci.title);
  if (!links.length) for (const b of blocks) if (b.type === "web_search_tool_result" && Array.isArray(b.content)) for (const x of b.content.slice(0, 4)) add(x.url, x.title);
  if (!text) { out.textContent = "Claude sent an empty answer. Try again."; return; }
  const x = { text, links, at: Date.now() }; store.set("fix:" + id, x); drawFixes(out, x);
}

/* ---------------------------------------------------------------- Explain with AI */
/* Settings → AI → who explains the reports (aiProv): "claude" (the person's Claude key, straight to Anthropic),
   "openrouter" (their OpenRouter key; free models marked), "other" (any OpenAI-compatible address, key and model),
   "local" (Ollama on this PC). Every key is a setting ending in "Key", so it is kept encrypted (store, common.js). */
const SRV_P = new Set(["srv"]);          // the choices that go through a sign-in server (none in a public copy)
const aiSrvOk = () => false
  ;
/* Settings → AI/Internet (owner 12-08): Internet on or off for this app, and who answers ✨ in a list that starts with Off.
   Public copies start with both off. Turning either off asks first, with what it stops in this app. */
// the first start with this switch: your own copy, or a public copy that was already in use, keeps the internet on (its
// covers, look-ups and so on keep working as before); a new public copy starts with it off
if (store.get("aiNet", null) === null) { let used = false; try { for (let i = 0; i < localStorage.length; i++) if (String(localStorage.key(i)).startsWith(CFG.key + ":")) { used = true; break; } } catch (e) {} store.set("aiNet", !CFG.share || used); }
const netOn = () => store.get("aiNet", !CFG.share) !== false; window.agNet = netOn;
const netMark = () => { try { if (window.agVault) window.agVault.set("agnet.off", netOn() ? "" : "1"); } catch (e) {} };      // the Windows side reads it too
netMark();
const LOCAL_P = new Set(["local"]);          // answers on this PC: works with the internet off too
const aiShown = () => aiProv() !== "off" && (netOn() || LOCAL_P.has(aiProv())); window.agAiShown = aiShown;
const PROVS = { off: "Off", claude: "Claude", openrouter: "OpenRouter", other: "the other service", local: "the local AI model" };
function aiProv() {
  let p = store.get("aiProv", "");
  if (!p) p = CFG.share ? (store.get("aiShow", false) === true ? "claude" : "off") : store.get("aiLocal", false) ? "local" : "claude";          // set before there was a choice: public copies off (or on if Show AI features was on), the local switch, or Claude
  if (SRV_P.has(p) && !aiSrvOk()) p = "claude";
  return PROVS[p] ? p : "claude";
}
const aiWho = () => (aiProv() === "local" ? "The local AI model" : aiProv() === "srv" ? "Claude" : aiProv() === "claude" ? "Claude" : aiProv() !== "other" && aiProv() !== "openrouter" ? PROVS[aiProv()] : aiProv() === "openrouter" ? "OpenRouter (" + (store.get("aiOrModel", "") || "no model") + ")" : "The other service");
window.agAiWho = () => (aiProv() === "local" ? "the local AI" : aiProv() === "openrouter" || aiProv() === "other" ? String(store.get(aiProv() === "openrouter" ? "aiOrModel" : "aiOtherModel", "") || "the AI") : "Claude");
const keyOf = (k) => String(store.get(k, "") || "").trim();
const hasClaude = () => aiShown() && (aiProv() === "claude" && !!keyOf("aiKey"));
function aiReady() {
  if (!aiShown()) return false;
  const p = aiProv();
  return SRV_P.has(p) ? true : p === "claude" ? !!keyOf("aiKey") : p === "openrouter" ? !!keyOf("aiOrKey") && !!store.get("aiOrModel", "") : p === "other" ? !!otherBase() && !!String(store.get("aiOtherModel", "") || "").trim() : true;
}
const orWeb = () => aiShown() && aiProv() === "openrouter" && aiReady() && store.get("aiOrWeb", false) === true;
const canFix = () => hasClaude() || orWeb();
function otherBase() { const u = String(store.get("aiOtherUrl", "") || "").trim().replace(/\/+$/, "").replace(/\/chat\/completions$/, ""); return /^https:\/\/|^http:\/\/(127\.0\.0\.1|localhost|\[::1\]):\d+/i.test(u) ? u : ""; }
async function claude(request) {
  const headers = { "content-type": "application/json", "x-api-key": keyOf("aiKey"), "anthropic-version": "2023-06-01" };
  return window.native.httpPost("https://api.anthropic.com/v1/messages", headers, JSON.stringify(request));
}
/* One question to the chosen AI: { ok, text, more (cut off by the length limit), links } or { ok: false, error }. */
async function aiChat(messages, max, web) {
  const p = aiProv(), who = aiWho();
  if (p === "local") {
    const base = String(store.get("aiLocalUrl", "") || "http://127.0.0.1:11434").trim().replace(/\/+$/, ""), model = String(store.get("aiLocalModel", "") || "qwen3:32b").trim();
    const lr = await window.native.httpPost(base + "/api/chat", { "content-type": "application/json" }, JSON.stringify({ model, stream: false, messages }));
    let lj = null; try { lj = JSON.parse(lr.body); } catch (e) {}
    if (!lr.ok || lr.status !== 200) return { ok: false, error: lr.error === "not-allowed" ? "The local AI address must be on this PC (http://127.0.0.1:port)." : !lr.ok ? "Ollama isn't answering at " + base + ". Start it (it runs next to the clock), or install it from ollama.com." : /not found/i.test((lj && lj.error) || "") ? "Ollama doesn't have " + model + " yet. In a terminal: ollama pull " + model : "The local AI answered " + lr.status + ": " + ((lj && lj.error) || "").slice(0, 200) };
    return { ok: true, text: String((lj && lj.message && lj.message.content) || "").replace(/<think>[\s\S]*?<\/think>/g, "").trim() };
  }
  if (p === "claude" || SRV_P.has(p)) {
    const res = await claude({ model: store.get("aiModel", "claude-sonnet-5-5"), max_tokens: max || 4000, messages });
    let j = null; try { j = JSON.parse(res.body); } catch (e) {}
    if (!res.ok || res.status !== 200) { const m = (j && j.error && j.error.message) || ""; return { ok: false, error: !res.ok ? "Couldn't reach Claude. Check the internet connection." : res.status === 401 ? "That Claude API key isn't accepted. Check it in Settings." : /credit balance/i.test(m) ? "Your Claude API balance is empty (Claude Console > Billing)." : m || "Claude answered with an error (" + res.status + ")." }; }
    return { ok: true, text: ((j && j.content) || []).filter((c) => c.type === "text").map((c) => c.text).join("").trim(), more: j.stop_reason === "max_tokens" };
  }
  // OpenRouter and other OpenAI-compatible services: the same chat format
  const or = p === "openrouter", url = or ? "https://openrouter.ai/api/v1/chat/completions" : otherBase() + "/chat/completions", key = keyOf(or ? "aiOrKey" : "aiOtherKey");
  const body = { model: String(store.get(or ? "aiOrModel" : "aiOtherModel", "") || "").trim(), messages, max_tokens: max || 4000 };
  if (or && web) body.plugins = [{ id: "web", max_results: 5 }];
  const headers = { "content-type": "application/json" }; if (key) headers.authorization = "Bearer " + key;
  const res = await window.native.httpPost(url, headers, JSON.stringify(body));
  let j = null; try { j = JSON.parse(res.body); } catch (e) {}
  if (!res.ok || res.status !== 200) { const m = (j && j.error && (j.error.message || j.error)) || ""; return { ok: false, error: res.error === "not-allowed" ? "That address isn't allowed: it must start with https:// (http:// only on this PC)." : !res.ok ? "Couldn't reach " + (or ? "OpenRouter" : "the service") + ". Check the internet connection and the address." : res.status === 401 ? "That " + (or ? "OpenRouter" : "") + " key isn't accepted. Check it in Settings." : res.status === 402 ? (or ? "Your OpenRouter credit is empty (openrouter.ai > Credits), or this model isn't free." : "The service says payment is needed.") : res.status === 429 ? "Too many questions for now (free models have a limit per minute and per day). Try again later or pick another model." : (String(m).slice(0, 300) || who + " answered with an error (" + res.status + ").") }; }
  const c = ((j && j.choices) || [])[0] || {}, msg = c.message || {};
  const links = (msg.annotations || []).filter((a) => a && a.type === "url_citation" && a.url_citation).map((a) => ({ url: a.url_citation.url, title: a.url_citation.title }));
  return { ok: true, text: String(msg.content || "").replace(/<think>[\s\S]*?<\/think>/g, "").trim(), more: c.finish_reason === "length", links };
}
/* For the PC tab's "Ask about it" box: one question, answered by whichever AI is set up in Settings → AI. */
window.askAI = async function (prompt) {
  if (!aiReady()) return { ok: false, error: "none" };
  // an answer that reaches the length limit isn't shown cut off: it is asked to carry on from where it stopped (twice at most)
  const messages = [{ role: "user", content: prompt }]; let text = "";
  for (let turn = 0; turn < 3; turn++) {
    const r = await aiChat(messages, 4000); if (!r.ok) { if (text) break; return r; }
    text += r.text; if (!r.more || !r.text) break;
    messages.push({ role: "assistant", content: r.text }, { role: "user", content: "Your answer was cut off by the length limit. Continue exactly where it stopped, starting with the next word. Don't repeat anything and don't add an introduction." });
  }
  return { ok: true, text: text.trim() };
};
async function explain() {
  const { r, a, id } = OPEN; if (!aiReady()) return;
  const card = $("aiCard"), out = $("ai"); card.hidden = false; out.textContent = aiWho() + " is reading the report…"; card.scrollIntoView({ block: "nearest" });
  const hits = (r.logHits || []).slice(-50).map((h) => "[" + h.file + ":" + h.n + "] " + h.text).join("\n");
  let tailText = ""; const main = (r.files || []).filter((f) => f.name && f.kind === "game-log" && !/\.(dmp|mdmp|hdmp)$/i.test(f.name)).sort((x, y) => (y.hits || 0) - (x.hits || 0) || y.mtime - x.mtime)[0];
  if (main) { const x = await N.file(id, main.name); if (x.ok) tailText = x.text.split(/\r?\n/).slice(-120).join("\n").slice(-9000); }
  const evs = (r.events || []).filter((e) => e.level <= 3).slice(-12).map((e) => new Date(e.t).toLocaleTimeString() + " " + e.provider + " " + e.id + ": " + String(e.message || (e.data || []).join(" | ")).replace(/\s+/g, " ").slice(0, 500)).join("\n");
  const prompt = "A PC game ended abnormally. Below is an automatic report from a monitoring tool. Explain to the player, in plain words and without jargon, (1) what most likely happened, (2) how sure you are and what the evidence is, (3) what to try, most likely fix first (at most 6 steps, concrete: which setting, which driver, which file). If the evidence points to a bug in the game itself, say so plainly and say what to send to the developer. Do not invent facts that are not in the report. Plain text, short paragraphs and a numbered list; no markdown symbols.\n\n=== SUMMARY ===\n" + D.summaryText(r, a) + "\n\n=== THINGS THE TOOL NOTICED ===\n" + (a.findings.map((f) => f.title + ": " + f.text).join("\n") || "nothing else") + "\n\n=== ERROR LINES FROM THE GAME'S LOGS ===\n" + (hits || "none found") + (tailText ? "\n\n=== LAST LINES OF " + main.name + " ===\n" + tailText : "") + "\n\n=== WINDOWS EVENTS ===\n" + (evs || "none") + "\n\n=== ALSO RUNNING ===\n" + ((r.others || []).join(", ") || "nothing notable") + (window.agI18n ? agI18n.answerIn() : "");
  const res = await aiChat([{ role: "user", content: prompt }], 4000);
  if (!res.ok) { out.textContent = res.error; return; }
  const text = res.text || aiWho() + " sent an empty answer.";
  out.textContent = text; store.set("ai:" + id, text);
}

/* ---------------------------------------------------------------- Settings */
// Keep alive also opens the app when you sign in to Windows: Start with Windows is then on, and locked, so the two never say something different
function startupLock() { const k = $("pKeep"), c = $("oStartup"); if (!k || !c || k.dataset.v === undefined) return; c.checked = k.checked || !!(ST.settings || {}).startup; c.disabled = k.checked; }
function drawSettings() {
  const s = ST.settings || {};
  for (const [id, k] of [["oAuto", "auto"], ["oStartup", "startup"], ["oNotify", "notify"], ["oNormal", "keepNormal"], ["oCovers", "covers"]]) { $(id).checked = !!s[k]; $(id).onchange = guard(async () => { if (k === "covers") ARTC.clear(); await N.settings({ [k]: $(id).checked }); refresh(); }); }
  startupLock();
  const chips = (box, key, opts) => { box.textContent = ""; for (const [val, label] of opts) { const b = el("button", s[key] === val ? "on" : "", label); b.type = "button"; b.onclick = guard(async () => { await N.settings({ [key]: val }); refresh(); }); box.appendChild(b); } };
  chips($("oInterval"), "interval", [[1000, "1 s"], [2000, "2 s"], [5000, "5 s"]]); chips($("oKeep"), "keep", [[10, "10"], [25, "25"], [50, "50"], [100, "100"]]); chips($("oSpace"), "space", [[1024, "1 GB"], [2048, "2 GB"], [5120, "5 GB"], [10240, "10 GB"], [0, "No limit"]]);
}
/* Settings → AI (mock-up pick D): the choice on the left with its fields, where it goes on the right */
const AI_ADDR = [
  ["claude", "Claude", "api.anthropic.com"], ["openrouter", "OpenRouter", "openrouter.ai/api/v1"], ["other", "Other service", () => otherBase() || "the address you type"], ["local", "On this PC", () => String(store.get("aiLocalUrl", "") || "http://127.0.0.1:11434").replace(/^https?:\/\//, "") + " (Ollama)"]];
/* what each switch stops in this app: beside the choice, and in the pop-up before it goes off */
function netStops() {
  const L = [];
  L.push("Game covers and the newest list of known fixes",
    "✨ AI through Claude, OpenRouter and Other service (On this PC (Ollama) still works)", "Find fixes on the web");
  L.push("Not stopped by this: Watch my internet keeps checking your connection (its own switch under PC and internet), and Check for updates keeps its own switches under Updates");
  return L;
}
const aiStops = () => ["✨ Explain on a crash report, and Explain each report by itself", "✨ Ask about it on the PC tab", "✨ Look it up, on a program in the processor and memory lists", "✨ Ask AI about this game on the Games tab", "Find fixes (asks the AI, with a web search)", "Nothing is sent to any AI; the internet features without AI keep working", "Still works: everything else in the app"];
function offAsk(title, list) {
  return new Promise((res) => {
    const o = el("div", "agoff"); o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
    const c = o.appendChild(el("div", "agoffc")); c.appendChild(el("h3", null, title)); c.appendChild(el("p", null, "This is what stops, until you turn it back on here:"));
    const ul = c.appendChild(el("ul")); for (const x of list) ul.appendChild(el("li", null, x));
    const row = c.appendChild(el("div", "row")); row.style.justifyContent = "flex-end";
    const done = (v) => { o.remove(); removeEventListener("keydown", k); res(v); }, k = (e) => { if (e.key === "Escape") done(false); };
    row.appendChild(btn("ghost", "Keep it on", () => done(false))); row.appendChild(btn("ghost dng", "Turn it off", () => done(true)));
    o.onclick = (e) => { if (e.target === o) done(false); }; addEventListener("keydown", k); document.body.appendChild(o);
    setTimeout(() => { try { row.firstChild.focus(); } catch (e) {} }, 0);
  });
}
function drawAi() {
  const p = aiProv();
  const n = netOn(); $("netOn").checked = n;
  $("netHint").textContent = n ? "On: the features listed on the right can go online, only when they say so." : "Off: nothing in this app goes online by itself; only On this PC (Ollama) can still answer ✨.";
  for (const r of document.querySelectorAll('#aiProvs input[name="aiProv"]')) { const lab = r.closest("label"); if (lab) lab.style.opacity = !n && r.value !== "off" && !LOCAL_P.has(r.value) ? ".45" : ""; }
  $("netList").textContent = ""; for (const x of netStops()) $("netList").appendChild(el("li", null, x));
  $("aiList").textContent = ""; for (const x of aiStops().slice(0, -2)) $("aiList").appendChild(el("li", null, x));
  { const tr = $("aiTest").closest(".row"); if (tr) tr.hidden = p === "off"; const au = $("aiAuto").closest("label"); if (au) au.hidden = p === "off"; }
  for (const r of document.querySelectorAll('#aiProvs input[name="aiProv"]')) r.checked = r.value === p;
  for (const f of document.querySelectorAll("#aiRest .ai-f")) f.hidden = f.dataset.p !== p;
  $("aiAddr").textContent = "";
  for (const [k, n, a] of AI_ADDR) { if (SRV_P.has(k) && !aiSrvOk()) continue; const on = k === p; $("aiAddr").appendChild(el("span", on ? "on" : "", n + (on ? " ✓" : ""))); const v = typeof a === "function" ? a() : a; $("aiAddr").appendChild(el(v === "the address you type" ? "em" : "code", on ? "on" : "", v)); }
  const freeM = /:free$/.test(String(store.get("aiOrModel", "")));
  $("aiWarn").hidden = p !== "openrouter"; $("aiWarn").style.borderColor = freeM ? "" : "var(--line)";
  $("aiWarnOther").hidden = p !== "other";
  const COST = { srv: "Paid from your server's Claude credit, within each app's monthly budget.", claude: "Paid from your Claude API balance (console.anthropic.com): about 2 cents a report with Sonnet, less with Haiku, more with Opus. \"Find fixes\" adds a few cents for the web searches.", openrouter: "Free models: nothing, with a limit on questions per minute and per day. Paid models: the price shown beside each one, per million tokens in and out (a report is about 10,000 in and 1,000 out). Web search for \"Find fixes\": about 2 cents.", other: "Whatever that service charges for the model you named.", local: "Nothing: it runs on this PC's graphics card." };
  $("aiCost").textContent = COST[p] || (p === "off" ? "Nothing: AI is off." : "");
  const last = store.get("aiLastTest", null); $("aiLast").textContent = last ? last.text + " (" + new Date(last.at).toLocaleString() + ")" : "Not tested yet. Press Test on the left.";
  if (p === "openrouter") orModels();
  if (OPEN) drawReport();
}
for (const r of document.querySelectorAll('#aiProvs input[name="aiProv"]')) r.onchange = async () => { if (!r.checked) return;
  if (r.value === "off" && aiShown() && !(await offAsk("Turn AI off in this app?", aiStops()))) { drawAi(); return; }
  store.set("aiProv", r.value); $("aiTestOut").textContent = ""; if (r.value === "off") for (const id of ["aiAuto", "aiOrWeb"]) { const c = $(id); if (c && c.checked) c.click(); }
  drawAi(); if (window.agPcRedraw) window.agPcRedraw(); };
$("netOn").onchange = async () => { const on = $("netOn").checked;
  if (!on) { $("netOn").checked = true; if (!(await offAsk("Turn the internet off in this app?", netStops()))) return; }
  store.set("aiNet", on); netMark(); drawAi(); if (window.agPcRedraw) window.agPcRedraw(); };
const aiField = (id, key, after) => { const x = $(id); if (!x) return; x.value = store.get(key, "") || ""; x.onchange = () => { store.set(key, x.value.trim()); if (after) after(); else drawAi(); }; };
aiField("aiKey", "aiKey"); aiField("aiOrKey", "aiOrKey"); aiField("aiOtherUrl", "aiOtherUrl"); aiField("aiOtherKey", "aiOtherKey"); aiField("aiOtherModel", "aiOtherModel"); aiField("aiLocalModel", "aiLocalModel"); aiField("aiLocalUrl", "aiLocalUrl");
$("aiModel").value = store.get("aiModel", "claude-sonnet-5-5"); $("aiModel").onchange = () => store.set("aiModel", $("aiModel").value);
$("aiOrGet").onclick = () => window.native.openUrl("https://openrouter.ai/settings/keys");
$("aiOrWeb").checked = store.get("aiOrWeb", false) === true; $("aiOrWeb").onchange = () => { store.set("aiOrWeb", $("aiOrWeb").checked); if (OPEN) drawReport(); };
$("aiOrFree").checked = store.get("aiOrFree", false) === true; $("aiOrFree").onchange = () => { store.set("aiOrFree", $("aiOrFree").checked); drawOrList(); };
$("aiOrQ").oninput = () => drawOrList();
$("aiOrSort").onchange = () => { store.set("aiOrSort", $("aiOrSort").value); drawOrList(); };
// OpenRouter's list of models: read once each time the app opens (no key sent), searchable, free ones marked
let OR_LIST = null, OR_BUSY = false;
async function orModels() { if (OR_LIST || OR_BUSY || !window.native.aiModels) { drawOrList(); return; } OR_BUSY = true; const r = await window.native.aiModels(); OR_BUSY = false; if (r && r.ok) OR_LIST = r.list; else $("aiOrList").innerHTML = `<div class="kv" style="padding:8px 10px">${(r && r.error) || "Couldn't read OpenRouter's list."}</div>`; drawOrList(); }
function drawOrList() {
  const box = $("aiOrList"), cur = String(store.get("aiOrModel", "") || ""); if (!OR_LIST) return;
  const q = String($("aiOrQ").value || "").toLowerCase().trim(), free = $("aiOrFree").checked;
  const price = (m) => m.free ? "" : m.inM == null ? "" : "$" + (m.inM < 1 ? m.inM.toFixed(2) : m.inM.toFixed(1)) + " / $" + (m.outM < 1 ? m.outM.toFixed(2) : m.outM.toFixed(1)) + " per M";
  // context: how much text the model reads in one question ("128k", "1M", "1.05M" tokens), always with its word beside it
  const ctxOf = (m) => !m.ctx ? "" : m.ctx >= 1e6 ? String(+(m.ctx / 1e6).toFixed(2)) + "M" : Math.round(m.ctx / 1000) + "k";
  const sort = String(store.get("aiOrSort", "free")), byName = (a, b) => a.name.localeCompare(b.name), cost = (m) => m.free ? 0 : m.inM == null ? Infinity : m.inM + (m.outM || 0);
  const ORD = { free: (a, b) => (b.free - a.free) || byName(a, b), ctx: (a, b) => (b.ctx - a.ctx) || (b.free - a.free) || byName(a, b), cheap: (a, b) => (cost(a) - cost(b)) || (b.ctx - a.ctx) || byName(a, b), name: byName };
  $("aiOrSort").value = ORD[sort] ? sort : "free";
  const rows = OR_LIST.filter((m) => (!free || m.free) && (!q || (m.name + " " + m.id).toLowerCase().includes(q))).sort(ORD[sort] || ORD.free).slice(0, 200);
  box.textContent = "";
  if (!rows.length) { box.appendChild(el("div", "kv", "No model matches.")).style.padding = "8px 10px"; }
  for (const m of rows) { const b = el("button", m.id === cur ? "on" : ""); b.type = "button"; b.appendChild(el("span", null, m.name)).title = m.id; const pr = b.appendChild(el("small", m.free ? "fr" : "", m.free ? tl("Free of charge") : price(m))); if (m.free) { pr.setAttribute("data-no-t", ""); if (pr.textContent === "Free of charge") pr.textContent = "Free"; } const cx = b.appendChild(el("small", "cx", m.ctx ? ctxOf(m) + " context" : "")); if (m.ctx) cx.title = "Reads up to " + m.ctx.toLocaleString() + " tokens in one question"; b.onclick = () => { store.set("aiOrModel", m.id); drawOrList(); drawAi(); }; box.appendChild(b); }
  const m = OR_LIST.find((x) => x.id === cur);
  $("aiOrPick").textContent = cur ? tl("Chosen: {1}", m ? m.name + " (" + (m.free ? tl("free of charge") : tl("paid: {1} tokens in / out", price(m))) + ")" + (m.ctx ? " · " + tl("{1} context", ctxOf(m)) : "") : cur) : "Pick a model in the list.";
}
$("aiTest").onclick = guard(async () => {
  if (!aiReady()) { $("aiTestOut").textContent = "Fill in the fields above first."; return; }
  $("aiTestOut").textContent = "Asking " + aiWho() + "…"; const t0 = Date.now();
  const r = await aiChat([{ role: "user", content: "Reply with the single word OK." }], 20);
  const sec = ((Date.now() - t0) / 1000).toFixed(1);
  const text = r.ok ? aiWho() + " answered in " + sec + " s." : r.error;
  $("aiTestOut").textContent = r.ok ? "✓ " + text : text; if (r.ok) store.set("aiLastTest", { text, at: Date.now() }); drawAi();
});
$("aiAuto").checked = !!store.get("aiAuto", false); $("aiAuto").onchange = () => store.set("aiAuto", $("aiAuto").checked);
drawAi();
$("bFolder").onclick = () => N && N.folder("");
// Settings → AI → "Show AI features": only in public copies; off hides the rest of the AI settings and every AI button
(function aiSwitch() {
  return;          // replaced by Off at the top of the AI list (owner 12-08); kept off
  if (!CFG.share) return;
  const row = $("aiShowRow"), box = $("aiShow"), rest = $("aiRest"); if (!row || !box || !rest) return;
  const draw = () => { const on = aiShown(); box.checked = on; rest.hidden = !on; };
  row.hidden = false; draw();
  box.onchange = () => { store.set("aiShow", box.checked); if (!box.checked) for (const id of ["aiAuto", "aiOrWeb"]) { const c = $(id); if (c && c.checked) c.click(); }          // off: its AI settings go off too
    draw(); if (OPEN) drawReport(); if (window.agPcRedraw) window.agPcRedraw(); };
})();

/* ---------------------------------------------------------------- wiring */
function show(tab) { if (tab !== "rep" && repOpen) { repOpen = false; repQuery = ""; drawReports(); } for (const b of $("tabs").children) b.classList.toggle("on", b.dataset.tab === tab); for (const b of $("tabs").querySelectorAll("button[data-tab]")) { const t = $("tab-" + b.dataset.tab); if (t) t.hidden = b.dataset.tab !== tab; } if (tab === "scan" && window.gsShown) window.gsShown(); if (tab === "gset" && window.gtShown) window.gtShown(); if (tab === "pc" && window.pcShown) window.pcShown(); if (tab === "rep") { boardAuto(); fitRl3(); } }
window.show = show;
/* "Check this game" from another program (aGoldenDiagnose.exe --check <the game's .exe>): it joins the watched games and is
   shown on the Games tab. Your own copy's Game scanner also scans its folder (scanner.js). Answers true once taken. */
window.diagCheck = async (p) => {
  if (!N) return false;
  if (/\.exe$/i.test(p) || (/Linux/i.test(navigator.userAgent) && !/[\\/]$/.test(p))) {
    const x = await N.add({ path: p }).catch((e) => ({ ok: false, error: e.message }));
    if (x && x.ok) { if (x.key) { SELG = x.key; store.set("selGame", SELG); } show("games"); await refresh(); toast("Added. It is watched whenever it starts."); }
    else if (!window.diagScanCheck) toast((x && x.error) || "That couldn't be added.", true);
  } else if (!window.diagScanCheck) toast("Choose the game's .exe file.", true);
  if (window.diagScanCheck) window.diagScanCheck(p);
  return true;
};
$("tabs").onclick = (e) => { const b = e.target.closest("button[data-tab]"); if (!b) return; if (b.dataset.tab === "rep" && !$("tab-rep").hidden) { if (OPEN) closeReport(true); else REPLIST = false; } show(b.dataset.tab); };
$("bAddRun").onclick = guard(pick); $("pickClose").onclick = () => ($("picker").hidden = true);
$("bAddExe").onclick = guard(async () => { const x = await N.add({}); if (x.ok) { toast("Added. It is watched whenever it starts."); refresh(); } else if (!x.cancelled) throw new Error(x.error || "That couldn't be added."); });
// the games drop-down on the Reports tab closes when you click anywhere else
document.addEventListener("click", (e) => { if (repOpen && !e.target.closest(".dd")) { repOpen = false; repQuery = ""; drawReports(); } });
addEventListener("keydown", (e) => { if (e.key === "Escape") { if (!$("viewer").hidden) $("viewBack").click(); else if (!$("picker").hidden) $("picker").hidden = true; } });
window.__agBack = () => { if (!$("viewer").hidden) { $("viewBack").click(); return true; } if (!$("picker").hidden) { $("picker").hidden = true; return true; } if (OPEN) { closeReport(true); return true; } return false; };
/* On a computer the four tabs sit in the top row, next to the app's name (the same place). */
(function tabsUp() {
  if (/Android/i.test(navigator.userAgent)) {
    /* On a phone or a tablet the four tabs are a bar at the bottom of the screen, each with its picture. */
    const I = { games: '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="16" cy="11.5" r=".9"/><circle cx="18" cy="13.8" r=".9"/>', rep: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 15.5h5"/>', pc: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/>', set: '<path d="M4 7h10M18 7h2M4 12h3M11 12h9M4 17h8M16 17h4"/><circle cx="16" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="14" cy="17" r="2"/>' };
    const tabs = $("tabs"); tabs.classList.add("botnav"); document.documentElement.classList.add("ag-botnav");
    for (const b of tabs.children) if (I[b.dataset.tab] && !b.querySelector("svg")) b.insertAdjacentHTML("afterbegin", '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[b.dataset.tab] + "</svg>");
    return;
  }
  let n = 0; const go = () => { const bar = document.getElementById("agname"), tabs = $("tabs"); if (!bar || !tabs) { if (n++ < 100) setTimeout(go, 100); return; }
    const right = bar.querySelector(".agr"); tabs.classList.add("intop"); if (tabs.parentNode !== bar || tabs.nextSibling !== right) bar.insertBefore(tabs, right); };
  go();
})();
(async function () {
  initUpdates();
  if (N) {
    let t = 0; N.on("diag-update", () => { clearTimeout(t); t = setTimeout(() => refresh().catch(() => {}), 250); });
    N.on("diag-live", (s) => { liveNote(s); const box = document.getElementById("live-" + s.pid); if (box) paintLive(box, s); });
    N.on("diag-building", (x) => toast(x.name + " ended. Checking how it ended…", false, 60000));
    N.on("diag-report-ready", (x) => { if (x && x.name) toast(x.name + ": " + x.title + ". The report is in the Reports tab.", false, 9000); else $("toast").hidden = true; });
    N.on("diag-closed", (x) => { if (x && x.error) toast("The report for " + x.name + " couldn't be built: " + x.error, true, 9000); else toast(((x && x.name) || "The game") + " closed normally: no crash found, so no report was kept.", false, 6000); });
    N.on("diag-open", guard((id) => openReport(id)));
    N.on("diag-note", (x) => { if (x && x.text) toast(x.text, true, 12000); });
    N.on("diag-log", (l) => alog(l, true));       // what the watcher saw and decided, for the app's log
  }
  await refresh().catch((e) => toast(plain(e), true, 6000));
  setInterval(() => { if (!document.hidden && $("tab-games").hidden === false && ST.games.some((g) => g.running)) for (const c of $("games").querySelectorAll(".g[data-key]")) { const g = ST.games.find((x) => x.key === c.dataset.key); if (g && g.running) c.querySelector(".kv").textContent = "Playing now · started " + ago(g.running.since) + (g.running.title && g.running.title !== g.name ? " · " + g.running.title : ""); } }, 30000);
  alog("opened");
})();

/* ---------------------------------------------------------------- Settings: the list of groups on the left */
/* Built from the groups on the page (so a group added later shows up by itself); it follows the page while you scroll,
   marks the group in view, and a click jumps to that group. Same as aGoldenHub's Settings. */
(function () {
  return;          // replaced by the shared kit (setlook.html: the same list and order in every app, owner 12-08)
  const root = document.getElementById("tab-set"); if (!root) return;
  const E = (t) => String(t).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const rail = document.createElement("nav"); rail.id = "setRail"; rail.setAttribute("aria-label", "Settings groups"); rail.setAttribute("data-ag-nocols", "");
  root.setAttribute("data-ag-nocols", ""); root.classList.add("railed"); root.insertBefore(rail, root.firstChild);
  let cur = "", t = 0, hold = 0;
  const groups = () => [...root.children].filter((c) => c !== rail && c.matches(".card,.ag-seccard,#ag-danger") && c.offsetParent !== null);
  const title = (c) => { const h = c.querySelector(".agd-t,.sec,.ag-sech,h2,h3"); return ((h && h.textContent) || c.id || "").replace(/\s+/g, " ").trim(); };
  function mark() { for (const b of rail.children) b.classList.toggle("on", b.dataset.g === cur); }
  function build() {
    if (rail.parentNode !== root || root.firstElementChild !== rail) root.insertBefore(rail, root.firstChild);
    const gs = groups(); gs.forEach((c, i) => { if (!c.dataset.setg) c.dataset.setg = "g" + i + "-" + (c.id || "x"); });
    const html = gs.map((c) => '<button type="button" data-g="' + c.dataset.setg + '"' + (c.id === "ag-danger" ? ' class="red"' : "") + (title(c).length > 28 ? ' title="' + E(title(c)) + '"' : "") + '>' + E(title(c).replace(/^⚠\s*/, "")) + "</button>").join("");   // a tip only for a long name that may be cut, never one that just repeats it
    if (rail.__h !== html) { rail.innerHTML = html; rail.__h = html; }
    if (!gs.some((c) => c.dataset.setg === cur)) cur = gs[0] ? gs[0].dataset.setg : "";
    mark(); spy();
  }
  // which group is marked: the one under a reading line that slides from the top of the window (page at the top) to its
  // bottom (page at the end), so the last groups get their turn too even though they can never reach the top
  function spy() {
    if (root.hidden || Date.now() < hold) return; const gs = groups(); if (!gs.length) return;
    const se = document.scrollingElement || document.documentElement, max = Math.max(1, se.scrollHeight - innerHeight), pr = Math.min(1, Math.max(0, se.scrollTop / max)), line = innerHeight * (0.12 + 0.8 * pr);
    let pick = gs[0]; for (const c of gs) { if (c.getBoundingClientRect().top <= line) pick = c; }
    if (pick.dataset.setg !== cur) { cur = pick.dataset.setg; mark(); const b = rail.querySelector(".on"); if (b && b.scrollIntoView && rail.scrollHeight > rail.clientHeight) try { b.scrollIntoView({ block: "nearest" }); } catch (e) {} }
  }
  addEventListener("scroll", spy, { passive: true }); addEventListener("resize", spy);
  const soon = () => { clearTimeout(t); t = setTimeout(build, 80); };
  rail.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (!b) return; const c = root.querySelector('[data-setg="' + b.dataset.g + '"]'); if (c) { cur = b.dataset.g; mark(); hold = Infinity; c.scrollIntoView({ behavior: "smooth", block: "start" }); } });
  ["wheel", "touchmove", "keydown"].forEach((ev) => addEventListener(ev, () => { hold = 0; }, { passive: true }));      // the group you clicked stays marked until you scroll by yourself again
  addEventListener("mousedown", (e) => { if (!e.target.closest("#setRail")) hold = 0; }, { passive: true });
  new MutationObserver(soon).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "style", "class"] });
  document.addEventListener("click", (e) => { if (e.target.closest('[data-tab="set"]')) soon(); });
  window.setRailBuild = build; soon();
})();
