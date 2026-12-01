const assert = require("assert");
const { listPresets, getAnimationCSS, allCSS, buildCSS, sanitizeKeyframes } = require("../src/index");

assert.ok(listPresets().length >= 10, "has presets");
assert.match(getAnimationCSS("bounce"), /@keyframes ait-bounce/);
assert.match(getAnimationCSS("fadeIn", { duration: 2 }), /2s/);
assert.match(getAnimationCSS("spin", { iterations: "infinite" }), /infinite/);
assert.throws(() => getAnimationCSS("nope"), /Unknown preset/);
assert.throws(() => getAnimationCSS("constructor"), /Unknown preset/);
assert.throws(() => sanitizeKeyframes("from{background:url(http://evil)}to{}"), /unsafe/);
assert.throws(() => sanitizeKeyframes("from{opacity:0"), /unbalanced/);
assert.throws(() => buildCSS("bad name", { keyframes: "from{opacity:0}to{opacity:1}" }), /Invalid/);
assert.throws(() => buildCSS("x", { keyframes: "from{opacity:0}to{opacity:1}", timing: "ease;}body{display:none" }), /timing/);
assert.match(allCSS(), /prefers-reduced-motion/);
console.log("All tests passed");
