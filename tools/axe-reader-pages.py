#!/usr/bin/env python3
"""Run axe-core on every reader page of a First Edition site folder.

The paper's Lighthouse table samples three pages (home, one section, one
story). This runs the same rule engine over every reader page with whatever
content the folder ships, so a page outside the sample cannot hide a failure.

  npm i axe-core            (once, anywhere; pass its axe.min.js path)
  python3 tools/axe-reader-pages.py <site-dir> <axe.min.js> <label> > out.json

Needs Playwright for Python and a Chrome/Chromium (CHROME env var, default
/usr/bin/google-chrome). Editor pages are skipped: they are gated and are not
reader pages.
"""
import functools, http.server, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright

site, axe_path, label = sys.argv[1], sys.argv[2], sys.argv[3]
axe = open(axe_path).read()
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=site)
handler.log_message = lambda *a, **k: None
srv = socketserver.TCPServer(("127.0.0.1", 0), handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{srv.server_address[1]}/"
pages = sorted(f for f in os.listdir(site) if f.endswith(".html") and not f.startswith("editor"))
out = {"label": label, "tags": ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"], "pages": {}}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
    out["chrome"] = b.version
    for f in pages:
        pg = b.new_page(viewport={"width": 1350, "height": 940})
        pg.goto(base + f); pg.wait_for_timeout(3000)
        pg.evaluate(axe)
        out["axe"] = pg.evaluate("axe.version")
        out["pages"][f] = pg.evaluate("""async (tags) => {
          const r = await axe.run(document, { runOnly: { type: 'tag', values: tags } });
          return r.violations.map(v => ({ rule: v.id, impact: v.impact, nodes: v.nodes.length,
            first: v.nodes[0].html.slice(0, 120) })); }""", out["tags"])
        pg.close()
    b.close()
out["pages_checked"] = len(pages)
out["pages_with_violations"] = sorted(k for k, v in out["pages"].items() if v)
json.dump(out, sys.stdout, indent=1); print()
