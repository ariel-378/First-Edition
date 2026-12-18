# tools/ — measurement scripts for the IEEE Access evaluation

Every number in the manuscript's §6 traces to one of these, with a dated log.

| Script | Produces | Run where |
|---|---|---|
| `make-synthetic-wxr.mjs N > export.xml` | Synthetic WordPress WXR export of N posts (fixed seed) for importer validation (§6.4) | anywhere with Node 20+ |
| `axe-jsdom.mjs` | axe-core violation counts for the four reader pages in jsdom (§6.2, First Edition column only) | after `npm ci` |
| `measure-lighthouse.sh <system> <home> <section> <story>` | Lighthouse 12.8.2 desktop+mobile, 3 runs each, raw JSON per run (§6.2) | one machine, one network, Chrome installed; once per system |
| `lighthouse-table.mjs measurements/` | `measurements/table2.csv`, score medians per cell, and `measurements/table2b.csv`, the metric medians beneath them (LCP, FCP, TBT, Speed Index, TTI; ms) | after the runs |

Importer validation as run on 2026-11-11 (fresh clone of v1.1.0, Node 22.23.4):

    node tools/make-synthetic-wxr.mjs 500 > /tmp/synthetic-500.xml
    node setup/import-wxr.mjs /tmp/synthetic-500.xml --out /tmp/bundle-500.json
    # -> Imported 500 published stories; 350 with a featured image; skipped 10 unpublished,
    #    5 pages/other, 350 media entries; sections created: Reviews, Campus Life; 0.21 s wall clock
    # install as published snapshot:
    (echo "window.WL_PUBLISHED = "; cat /tmp/bundle-500.json; echo ";") > site/published-content.js
    node setup/build-stories.mjs        # -> 500 story pages written
    NODE_OPTIONS=--max-old-space-size=8192 node tests/run.mjs pages content tags wxr   # pass
    git checkout site/published-content.js site/story-url.js && git clean -f site/stories
