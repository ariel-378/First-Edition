#!/usr/bin/env node
// axe-core violation counts for reader pages, in jsdom (no layout engine:
// color-contrast and other layout-dependent rules are reported as incomplete).
//   node tools/axe-jsdom.mjs
import { loadPage } from "../tests/harness.mjs";
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const pages = [["index.html",""],["news.html",""],["article.html","?id=science-wing-opens"],["stories/science-wing-opens.html",""]];
console.log("axe-core", require("axe-core/package.json").version, "jsdom", require("jsdom/package.json").version);
for (const [p,q] of pages) {
  const ctx = await loadPage(p, { signedIn: false, query: q });
  const w = ctx.window;
  w.eval(axeSource);
  const r = await w.axe.run(w.document, { resultTypes: ["violations","incomplete"] });
  console.log(`${p}${q}: ${r.violations.length} violations (${r.violations.map(v=>v.id+":"+v.nodes.length).join(", ") || "none"}); ${r.incomplete.length} incomplete rule(s) needing a layout engine`);
}
// detail for the first page's violations
{
  const ctx = await loadPage("index.html", { signedIn: false });
  const w = ctx.window; w.eval(axeSource);
  const r = await w.axe.run(w.document, { resultTypes: ["violations"] });
  for (const v of r.violations) { console.log(v.id, v.impact, v.tags.filter(t=>/wcag|best/.test(t)).join(",")); for (const n of v.nodes) console.log("  ", n.target.join(" "), "|", n.html.slice(0,90)); }
}
