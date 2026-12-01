/* Where exported reports (zips, outage reports) go: an Exports folder beside the reports, in the app's files folder
   (C:\aGolden\<app>\Files; public: Documents\aGolden\<app>\Files; or Documents\<the app's name> while that one already holds
   them), unless Downloads\aGoldenDiagnose (where they went before) still holds files: then that one stays in use, so an
   update never moves them by itself. */
"use strict";
const { app } = require("electron");
const fs = require("fs"), path = require("path");
module.exports = function exportDir() {
  const def = path.join(require("./savedir").home(app.getName(), ""), "Exports"), before = path.join(app.getPath("downloads"), "aGoldenDiagnose");
  try { if (fs.readdirSync(before).length) return before; } catch {}
  return def;
};
