#!/usr/bin/env node
// Reduce measurements/*.json to measurements/table2.csv: median of three runs per
// (system, page, preset) for performance, accessibility, best-practices, SEO,
// CLS, total transfer (KB) and request count.
import fs from "fs"; import path from "path";
const dir = process.argv[2] || "measurements";
const rows = {};
const med = a => { const s=[...a].sort((x,y)=>x-y); return s[Math.floor(s.length/2)]; };
for (const f of fs.readdirSync(dir).filter(f=>f.endsWith(".json"))) {
  const m = /^(.+)-p(\d+)-(desktop|mobile)-(\d)\.json$/.exec(f); if (!m) continue;
  const r = JSON.parse(fs.readFileSync(path.join(dir,f),"utf8"));
  const key = `${m[1]},p${m[2]},${m[3]}`;
  const c = r.categories, a = r.audits;
  (rows[key] ||= []).push({
    perf: Math.round(c.performance.score*100), a11y: Math.round(c.accessibility.score*100),
    bp: Math.round(c["best-practices"].score*100), seo: Math.round(c.seo.score*100),
    cls: a["cumulative-layout-shift"].numericValue,
    kb: Math.round(a["total-byte-weight"].numericValue/1024),
    req: a["network-requests"].details.items.length,
    lh: r.lighthouseVersion, url: r.finalDisplayedUrl,
  });
}
const out = ["system,page,preset,url,lighthouse,perf,a11y,best_practices,seo,cls,transfer_kb,requests,runs"];
for (const [k,v] of Object.entries(rows).sort())
  out.push([k, v[0].url, v[0].lh, med(v.map(x=>x.perf)), med(v.map(x=>x.a11y)), med(v.map(x=>x.bp)), med(v.map(x=>x.seo)),
    med(v.map(x=>x.cls)).toFixed(3), med(v.map(x=>x.kb)), med(v.map(x=>x.req)), v.length].join(","));
fs.writeFileSync(path.join(dir,"table2.csv"), out.join("\n")+"\n");
console.log(out.join("\n"));
