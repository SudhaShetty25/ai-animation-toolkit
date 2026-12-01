const fs = require("fs");
const path = require("path");
const { allCSS, listPresets } = require("../src/index");
const root = path.join(__dirname, "..");
fs.writeFileSync(path.join(root, "dist/animations.css"), allCSS());
// The demo page loads this as a plain script so it works when opened from disk.
fs.writeFileSync(path.join(root, "demo/presets.js"), "window.PRESETS = " + JSON.stringify(listPresets(), null, 2) + ";\n");
console.log("Built dist/animations.css and demo/presets.js");
