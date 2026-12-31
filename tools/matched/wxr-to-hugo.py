#!/usr/bin/env python3
# WXR -> Hugo Markdown for the matched comparison: the same posts the WordPress importer
# and setup/import-wxr.mjs read, written as content/posts/<slug>.md with title, date,
# author, description (the excerpt), categories and tags. Body <p> paragraphs become
# Markdown paragraphs. Featured images are ignored (the comparison runs without photos).
#   python3 tools/matched/wxr-to-hugo.py synthetic-500.xml hugo500/content/posts
import html, json, re, sys
src, outdir = sys.argv[1], sys.argv[2].rstrip("/")
x = open(src, encoding="utf-8").read()
def tag(it, t):
    m = re.search(r"<%s>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?</%s>" % (re.escape(t), re.escape(t)), it, re.S)
    return m.group(1) if m else ""
def slugify(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
n = 0
for it in re.findall(r"<item>(.*?)</item>", x, re.S):
    if tag(it, "wp:post_type") != "post" or tag(it, "wp:status") != "publish": continue
    title = html.unescape(tag(it, "title")); date = tag(it, "wp:post_date")
    author = tag(it, "dc:creator"); body = tag(it, "content:encoded"); exc = tag(it, "excerpt:encoded")
    cats = re.findall(r'<category domain="category"[^>]*><!\[CDATA\[(.*?)\]\]></category>', it)
    tags = re.findall(r'<category domain="post_tag"[^>]*><!\[CDATA\[(.*?)\]\]></category>', it)
    slug = tag(it, "wp:post_name") or slugify(title)
    paras = [html.unescape(re.sub(r"<[^>]+>", "", p)).strip() for p in re.findall(r"<p>(.*?)</p>", body, re.S)]
    fm = ["+++", "title = %s" % json.dumps(title), "date = %s" % json.dumps(date.replace(" ", "T") + "+00:00"),
          "author = %s" % json.dumps(author), "description = %s" % json.dumps(html.unescape(exc)),
          "categories = %s" % json.dumps(cats), "tags = %s" % json.dumps(tags), "+++", ""]
    open("%s/%s.md" % (outdir, slug), "w", encoding="utf-8").write("\n".join(fm) + "\n\n".join(paras) + "\n")
    n += 1
print("posts written:", n)
