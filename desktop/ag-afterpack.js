/* Build time only (electron-builder "afterPack"): writes resources\app-files.json, the exact list of the
 * files a Windows build ships with (relative path, size in bytes, SHA-256) and its folders. Danger zone → Uninstall in an
 * unzipped copy deletes exactly those (same name, same size, same SHA-256), never anything matched by a pattern.
 * Also: where the portable .exe unpacks itself. The same folder for every version (12-27): Windows' firewall remembers a
 * program by its full path, so a folder with the version in its name (12-26) made it ask again after every update. Only
 * while an older copy is still open (its .exe can't be deleted) does a new one take a folder with its version in the name:
 * it couldn't replace the files in use and would start the OLD version. If the packer's script ever changes so this can't
 * be put in, every version gets its own folder again (and the build says so).
 * package.json: "build": { …, "afterPack": "./ag-afterpack.js" }. Not used by the app when it runs. */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const LIST = "resources/app-files.json";
/* the packer's own portable script (in this build's node_modules), just before it empties the folder: wait up to about a
   second for a copy that is closing, then step aside if the old .exe is still in use */
function ownFolder(v) {
  try {
    const file = path.join(path.dirname(require.resolve("app-builder-lib/package.json")), "templates", "nsis", "portable.nsi"), s = fs.readFileSync(file, "utf8").replace(/; aGolden:[\s\S]*?; aGolden end\r?\n/, "");
    const at = /^[ \t]*RMDir \/r \$INSTDIR[ \t]*\r?\n(?=[ \t]*SetOutPath \$INSTDIR)/m; if (!at.test(s) || !s.includes("$TEMP\\${UNPACK_DIR_NAME}") || !/^[\w.-]+$/.test(v)) return false;
    fs.writeFileSync(file, s.replace(at, (m) => ["; aGolden: one folder for every version", "  StrCpy $1 0", "  agAgain:", '  Delete "$INSTDIR\\${APP_EXECUTABLE_FILENAME}"', '  IfFileExists "$INSTDIR\\${APP_EXECUTABLE_FILENAME}" 0 agFree', "  IntOp $1 $1 + 1", "  Sleep 300", "  IntCmp $1 4 0 agAgain 0", '  StrCpy $INSTDIR "$INSTDIR' + v + '"', "  agFree:", "; aGolden end", ""].join("\n") + m));
    return true;
  } catch (e) { console.log("  • one folder for every version isn't possible: " + e.message); return false; }
}
module.exports = async function (ctx) {
  if (ctx.electronPlatformName !== "win32") return;
  for (const t of ctx.targets || []) if (t.name === "portable" && t.options && typeof t.options.unpackDirName === "string") {
    const v = "-" + ctx.packager.appInfo.version; if (t.options.unpackDirName.endsWith(v)) continue;
    if (!ownFolder(v)) t.options.unpackDirName += v; console.log("  • unpacks to " + t.options.unpackDirName + (t.options.unpackDirName.endsWith(v) ? "" : " (" + t.options.unpackDirName + v + " while an older copy is open)"));
  }
  const root = ctx.appOutDir, files = [], dirs = [];
  (function walk(rel) {
    for (const n of fs.readdirSync(path.join(root, rel))) {
      const r = rel ? rel + "/" + n : n, st = fs.statSync(path.join(root, r));
      if (st.isDirectory()) { dirs.push(r); walk(r); } else if (r !== LIST) files.push([r, st.size, crypto.createHash("sha256").update(fs.readFileSync(path.join(root, r))).digest("hex")]);
    }
  })("");
  const exe = ctx.packager.appInfo.productFilename + ".exe";
  fs.writeFileSync(path.join(root, LIST), JSON.stringify({ exe, files, dirs }, null, 1));
  console.log("  • app-files.json: " + files.length + " files, " + dirs.length + " folders");
};
