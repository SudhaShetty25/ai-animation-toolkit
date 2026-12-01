const presets = require("./presets");

const NAME_RE = /^[a-zA-Z][a-zA-Z0-9-]*$/;
// Anything that could load external resources or break out of a style block.
const UNSAFE_RE = /[<>]|@import|url\s*\(|expression\s*\(|javascript:|\\/i;

function listPresets() {
  return Object.keys(presets).map((name) => ({ name, description: presets[name].description }));
}

/** Throws if keyframes text is not a plain, safe keyframes body. */
function sanitizeKeyframes(body) {
  if (typeof body !== "string" || !body.trim()) throw new Error("Keyframes are empty.");
  if (UNSAFE_RE.test(body)) throw new Error("Keyframes contain unsafe content.");
  const open = (body.match(/{/g) || []).length;
  const close = (body.match(/}/g) || []).length;
  if (open === 0 || open !== close) throw new Error("Keyframes have unbalanced braces.");
  return body.trim();
}

/** Build CSS (a @keyframes rule + a class) for an animation definition. */
function buildCSS(name, def, opts = {}) {
  if (!NAME_RE.test(name)) throw new Error(`Invalid animation name: ${name}`);
  const body = sanitizeKeyframes(def.keyframes);
  const duration = Number(opts.duration ?? def.duration ?? 1);
  const delay = Number(opts.delay ?? 0);
  const iterations = opts.iterations ?? def.iterations ?? 1;
  if (![duration, delay].every(Number.isFinite)) throw new Error("Duration and delay must be numbers.");
  if (!/^(\d+|infinite)$/.test(String(iterations))) throw new Error("Iterations must be a whole number or 'infinite'.");
  const timing = String(def.timing || "ease");
  if (!/^[a-z0-9(),.\- ]+$/i.test(timing)) throw new Error("Invalid timing function.");
  const cls = opts.className || `ait-${name}`;
  if (!NAME_RE.test(cls)) throw new Error(`Invalid class name: ${cls}`);
  return (
    `@keyframes ait-${name} { ${body} }\n` +
    `.${cls} { animation: ait-${name} ${duration}s ${timing} ${delay}s ${iterations} both; }\n`
  );
}

function getAnimationCSS(name, opts = {}) {
  if (!Object.prototype.hasOwnProperty.call(presets, name)) throw new Error(`Unknown preset "${name}". Run "ait list" to see them.`);
  return buildCSS(name, presets[name], opts);
}

function allCSS() {
  return Object.keys(presets).map((n) => getAnimationCSS(n)).join("\n") +
    "\n@media (prefers-reduced-motion: reduce) {\n  [class*=\"ait-\"] { animation: none !important; }\n}\n";
}

module.exports = { listPresets, getAnimationCSS, allCSS, buildCSS, sanitizeKeyframes, presets };
