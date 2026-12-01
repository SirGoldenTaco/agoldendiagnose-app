/* Builds the helper (native/agd-helper.exe) from its source, helper/AgdHelper.cs, with the C# compiler that comes with
 * Windows (.NET Framework 4). Run by the build before packing, so no ready-made helper is kept in the code. */
const path = require("path"), fs = require("fs");
const P = (...a) => path.join(__dirname, ...a);
const csc = path.join(process.env.WINDIR || "C:\\Windows", "Microsoft.NET", "Framework64", "v4.0.30319", "csc.exe");
fs.mkdirSync(P("native"), { recursive: true });
require("child_process").execFileSync(csc, ["/nologo", "/optimize", "/target:exe", "/platform:x64", "/out:" + P("native", "agd-helper.exe"),
  "/r:System.Web.Extensions.dll", "/r:System.IO.Compression.dll", "/r:System.IO.Compression.FileSystem.dll", "/r:System.Xml.dll", "/r:System.Core.dll", "/r:System.Management.dll",
  P("helper", "AgdHelper.cs")], { stdio: "inherit" });
console.log("helper built from helper/AgdHelper.cs");
