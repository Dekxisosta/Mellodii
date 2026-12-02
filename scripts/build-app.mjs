// Builds the app scripts that index.html loads as classic scripts (they share one global scope, as before the split).
//   src/app/main/*.js   -> public/app/main.js   all files joined in name order into ONE script.
//                          They must stay one script: function declarations hoist across the whole script, and the
//                          start-up code in 02-core.js calls functions declared in later files.
//   src/app/inline/*.js -> public/app/<same name>   one script each, copied as is (each sits at its own place in index.html).
// public/app/ is generated and git-ignored. `npm run app` runs before dev and build; `npm run app -- --watch` rebuilds on change.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, watch } from "node:fs";
import { join } from "node:path";

const SRC = "src/app", OUT = "public/app";
const list = (d) => readdirSync(join(SRC, d)).filter((f) => f.endsWith(".js")).sort();

export function buildApp() {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const main = list("main").map((f) => readFileSync(join(SRC, "main", f), "utf8").replace(/\s*$/, "\n")).join("");
  writeFileSync(join(OUT, "main.js"), main);
  for (const f of list("inline")) writeFileSync(join(OUT, f), readFileSync(join(SRC, "inline", f)));
}

if (process.argv[1]?.endsWith("build-app.mjs")) {
  buildApp();
  if (process.argv.includes("--watch")) {
    let t;
    watch(SRC, { recursive: true }, () => { clearTimeout(t); t = setTimeout(() => { try { buildApp(); console.log("app rebuilt"); } catch (e) { console.error(e.message); } }, 100); });
  }
}
