#!/usr/bin/env node
// Generate a synthetic WordPress (WXR 1.2) export of N posts for importer
// validation. Modeled on tests/fixtures/wordpress-export.xml. No dependencies.
//   node tools/make-synthetic-wxr.mjs 500 > /tmp/synthetic-500.xml
import fs from "fs";
const N = Number(process.argv[2] || 500);
const cats = ["News","Sports","Opinion","Features","Arts & Entertainment","Campus Life","Reviews","Uncategorized"];
const tags = ["football","student-council","theater","homecoming","science","music","elections","clubs","travel","food"];
const authors = ["jsmith","agarcia","lchen","mokafor","rpatel"];
const authorNames = {jsmith:"Jordan Smith",agarcia:"Ana Garcia",lchen:"Li Chen",mokafor:"Maya Okafor",rpatel:"Rohan Patel"};
let seed = 20261111;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const pick = a => a[Math.floor(rnd() * a.length)];
const words = "the student council voted on a new plan for the spring semester and the team won its third straight game while the drama club prepares for opening night".split(" ");
const sentence = () => { let s=[]; const n=8+Math.floor(rnd()*12); for(let i=0;i<n;i++) s.push(pick(words)); return s.join(" ")+"."; };
const para = () => { let p=[]; const n=3+Math.floor(rnd()*4); for(let i=0;i<n;i++) p.push(sentence()); return "<p>"+p.join(" ")+"</p>"; };
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
let out = [];
out.push(`<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:wfw="http://wellformedweb.org/CommentAPI/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:wp="http://wordpress.org/export/1.2/">
<channel>
<title>Synthetic Times</title><link>https://example.org</link><wp:wxr_version>1.2</wp:wxr_version>`);
for (const a of authors) out.push(`<wp:author><wp:author_login><![CDATA[${a}]]></wp:author_login><wp:author_display_name><![CDATA[${authorNames[a]}]]></wp:author_display_name></wp:author>`);
let id = 1000;
for (let i=0;i<N;i++) {
  const d = new Date(Date.UTC(2021,0,1) + Math.floor(rnd()*5*365)*86400000);
  const iso = d.toISOString().slice(0,19).replace("T"," ");
  const cat = pick(cats); const t1 = pick(tags), t2 = pick(tags);
  const title = `Story ${i+1}: ${sentence().replace(/\.$/,"")}`;
  const body = [para(),para(),para(),para()].join("\n\n");
  const hasImg = rnd() < 0.7;
  const attachId = id + 50000;
  out.push(`<item>
<title>${esc(title)}</title>
<link>https://example.org/${d.getUTCFullYear()}/story-${i+1}/</link>
<pubDate>${d.toUTCString()}</pubDate>
<dc:creator><![CDATA[${pick(authors)}]]></dc:creator>
<description></description>
<content:encoded><![CDATA[${body}]]></content:encoded>
<excerpt:encoded><![CDATA[${sentence()}]]></excerpt:encoded>
<wp:post_id>${id}</wp:post_id>
<wp:post_date><![CDATA[${iso}]]></wp:post_date>
<wp:post_date_gmt><![CDATA[${iso}]]></wp:post_date_gmt>
<wp:status><![CDATA[publish]]></wp:status>
<wp:post_type><![CDATA[post]]></wp:post_type>
<category domain="category" nicename="${cat.toLowerCase().replace(/[^a-z]+/g,"-")}"><![CDATA[${cat}]]></category>
<category domain="post_tag" nicename="${t1}"><![CDATA[${t1}]]></category>
<category domain="post_tag" nicename="${t2}"><![CDATA[${t2}]]></category>
${hasImg ? `<wp:postmeta><wp:meta_key><![CDATA[_thumbnail_id]]></wp:meta_key><wp:meta_value><![CDATA[${attachId}]]></wp:meta_value></wp:postmeta>` : ""}
</item>`);
  if (hasImg) out.push(`<item><title>photo-${i+1}</title><wp:post_id>${attachId}</wp:post_id><wp:post_type><![CDATA[attachment]]></wp:post_type><wp:status><![CDATA[inherit]]></wp:status><wp:attachment_url><![CDATA[https://example.org/wp-content/uploads/photo-${i+1}.jpg]]></wp:attachment_url></item>`);
  id++;
}
// a few drafts and pages, which the importer should skip and count
for (let i=0;i<10;i++) out.push(`<item><title>Draft ${i}</title><wp:post_id>${id++}</wp:post_id><wp:post_type><![CDATA[post]]></wp:post_type><wp:status><![CDATA[draft]]></wp:status><content:encoded><![CDATA[<p>draft</p>]]></content:encoded></item>`);
for (let i=0;i<5;i++) out.push(`<item><title>Page ${i}</title><wp:post_id>${id++}</wp:post_id><wp:post_type><![CDATA[page]]></wp:post_type><wp:status><![CDATA[publish]]></wp:status><content:encoded><![CDATA[<p>page</p>]]></content:encoded></item>`);
out.push(`</channel></rss>`);
process.stdout.write(out.join("\n"));
