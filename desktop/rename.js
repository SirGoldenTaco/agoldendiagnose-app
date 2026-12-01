/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* The Windows app's settings folder moved with its new name. On the first
 * start under the new name, everything in the old folder is copied into the new one, so nothing is lost. The old
 * folder is never changed or deleted: it stays as a backup. Must run before anything else writes to the new folder.
 *   require("./rename").migrate();          right after require("electron"), before single.js */
const { app } = require("electron");
const fs = require("fs"), path = require("path");

// rebuilt by Chromium by itself, and the lock files of the copy that was running: not copied
const SKIP = new Set(["Cache", "Code Cache", "GPUCache", "DawnCache", "DawnGraphiteCache", "DawnWebGPUCache", "GrShaderCache", "ShaderCache", "Crashpad",
  "SingletonLock", "SingletonCookie", "SingletonSocket", "lockfile", "LOCK", "running.json"]);

exports.migrate = function (oldName) {
  try {
    const now = app.getPath("userData");
    const old = path.join(app.getPath("appData"), oldName || app.getName().replace(/ Private$/, ""));
    if (path.resolve(old).toLowerCase() === path.resolve(now).toLowerCase() || !fs.existsSync(old)) return false;
    // only your own folder from before the rename: the plain-named folder may now be a public copy's (never copied)
    try { const st = fs.statSync(old); if ((st.birthtimeMs || st.ctimeMs) >= Date.UTC(2026, 10, 29)) return false; } catch (e) { return false; }
    let empty = true;
    try { empty = !fs.readdirSync(now).some((n) => n !== "migrated-from.txt"); } catch (e) { empty = true; }
    if (!empty || fs.existsSync(path.join(now, "migrated-from.txt"))) return false;     // already moved over (or used fresh)
    fs.mkdirSync(now, { recursive: true });
    fs.cpSync(old, now, { recursive: true, force: false, errorOnExist: false, preserveTimestamps: true,
      filter: (src) => !SKIP.has(path.basename(src)) });
    fs.writeFileSync(path.join(now, "migrated-from.txt"), "Copied from " + old + " on " + new Date().toISOString() + "\r\nThe old folder was kept as it was (a backup).\r\n");
    return true;
  } catch (e) { return false; }
};
