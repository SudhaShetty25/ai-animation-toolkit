#!/usr/bin/env node
const fs = require("fs");
const { listPresets, getAnimationCSS, allCSS } = require("../src/index");
const { generateAnimation } = require("../src/ai");

const HELP = `ait - AI Animation Toolkit

  ait list                         Show built-in animations
  ait css <name> [options]         Print CSS for one animation
  ait all [-o file.css]            Print (or save) CSS for every animation
  ait ai "<description>" [-o f]    Generate CSS from plain English (needs ANTHROPIC_API_KEY)

Options: --duration <s>  --delay <s>  --iterations <n|infinite>  --class <name>  -o <file>`;

function parse(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-o") out.o = argv[++i];
    else if (a.startsWith("--")) out[a.slice(2)] = argv[++i];
    else out._.push(a);
  }
  return out;
}

function emit(css, file) {
  if (file) { fs.writeFileSync(file, css); console.log(`Saved ${file}`); }
  else process.stdout.write(css);
}

async function main() {
  const args = parse(process.argv.slice(2));
  const [cmd, ...rest] = args._;
  switch (cmd) {
    case "list":
      listPresets().forEach((p) => console.log(p.name.padEnd(13), p.description));
      break;
    case "css":
      if (!rest[0]) throw new Error('Usage: ait css <name>. Run "ait list" for names.');
      emit(getAnimationCSS(rest[0], { duration: args.duration, delay: args.delay, iterations: args.iterations, className: args.class }), args.o);
      break;
    case "all":
      emit(allCSS(), args.o);
      break;
    case "ai":
      if (!rest.length) throw new Error('Usage: ait ai "bounce twice then fade out"');
      emit(await generateAnimation(rest.join(" ")), args.o);
      break;
    default:
      console.log(HELP);
  }
}

main().catch((e) => { console.error(`Error: ${e.message}`); process.exit(1); });
