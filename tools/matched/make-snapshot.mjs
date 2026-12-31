// Load a content bundle into an editor page through the test harness, remove the
// eleven shipped sample stories so the archive is exactly the imported set, and emit
// the committable published-content.js, as "Download to publish" would.
//   node setup/import-wxr.mjs tools/matched/synthetic-500.xml --out /tmp/bundle-500.json
//   node tools/matched/make-snapshot.mjs /tmp/bundle-500.json /tmp/published-content-500.js
import fs from "node:fs";
import { loadPage } from "../../tests/harness.mjs";
const bundle = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const ctx = await loadPage("editor-content.html");
const W = ctx.window;
const shipped = Object.keys(W.WLArticles.getAll());
const r = W.WLBundle.load(bundle);
const imported = new Set(Object.keys(bundle.articles || {}));
let removed = 0;
for (const id of shipped) if (!imported.has(id)) { W.WLArticles.remove(id); removed++; }
const n = Object.keys(W.WLArticles.getAll()).length;
const js = W.WLBundle.toPublishedJS();
fs.writeFileSync(process.argv[3], js);
console.log("shipped:", shipped.length, "| removed:", removed, "| articles after:", n, "| bytes:", js.length, "| load:", JSON.stringify(r).slice(0,80));
ctx.close();
