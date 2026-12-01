const { buildCSS } = require("./index");

const SYSTEM = `You write CSS keyframe animations. Reply with ONLY a JSON object, no markdown:
{"name":"camelCaseName","keyframes":"0%{...}100%{...}","timing":"ease-out","duration":0.8,"iterations":1}
Rules: keyframes is the body inside @keyframes (no @keyframes wrapper). Use only transform and opacity where possible. No url(), no @import.`;

async function generateAnimation(description, { apiKey = process.env.ANTHROPIC_API_KEY, model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6" } = {}) {
  if (!apiKey) throw new Error("Set the ANTHROPIC_API_KEY environment variable to use AI mode.");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model, max_tokens: 800, system: SYSTEM, messages: [{ role: "user", content: description }] })
  });
  if (!res.ok) throw new Error(`API error ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const data = await res.json();
  const text = data.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  let def;
  try { def = JSON.parse(text.replace(/```json|```/g, "").trim()); }
  catch { throw new Error("The model did not return valid JSON. Try rephrasing."); }
  const name = String(def.name || "custom").replace(/[^a-zA-Z0-9-]/g, "") || "custom";
  // buildCSS validates everything the model returned before it becomes CSS.
  return buildCSS(name, def);
}

module.exports = { generateAnimation };
