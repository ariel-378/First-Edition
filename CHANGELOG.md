# Changelog

All notable changes to First Edition are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 1.2.1 — Dec. 31, 2026 — every reader page passes axe-core

- **Fixed:** a section's lead story with no photo left an empty, unnamed link on
  the page (Lighthouse accessibility 94 on the section page). The picture link
  is now hidden from assistive technology and the tab order, as the smaller
  cards already were. Found Dec. 31, 2026 on the first story published without
  a photo. Tests: 1,180 → 1,183 checks.
- **Fixed:** "Exit editor preview", clicked on a dashboard page, left you on
  that page (still headed "Editor Dashboard", now locked). It now returns to
  the front page; on reader pages it stays put. Reported Dec. 31, 2026.
  Tests: 1,183 → 1,195 checks.
- **Fixed:** the crossword grid had no `row` elements between the grid and its
  25 squares, each square's accessible name did not begin with its visible clue
  number, the Connections board was marked as a `grid` of buttons, and
  video-card titles skipped a heading level; found Dec. 31, 2026 by running
  axe-core over all 18 reader pages (`tools/axe-reader-pages.py`).
  Tests: 1,195 → 1,200 checks. The audit file is
  `measurements/axe-reader-pages-1.2.1.json`.

## 1.2.0 — Dec. 29, 2026 — fixes found by testing an inherited archive

- **Fixed:** with shared editing on, two editors who each added a different
  article could lose one of them. Every custom article lives in one storage key,
  and the shared store replaced that key whole, so the second editor to push
  erased the first editor's story with no warning (found Dec. 28, 2026 by
  `tools/two-editor-samekey.mjs`). The Worker (`setup/worker/merge.js`) and the
  browser (`site/sync.js`) now do a three-way merge: an editor sends what it last
  agreed with the store alongside its changes, and only the entries that editor
  actually touched are applied. The same article edited by two people is still
  last-write-wins. **If you run the Worker, redeploy it** (`wrangler deploy`).
- **Fixed:** a published archive too large for browser storage (3,000 synthetic
  stories in Chrome 159) left readers with only the sample stories. Keys that do
  not fit are now served from memory, for reading; 3,000 and 4,000 stories load
  (`measurements/storage-limit-after-fix.json`). Editing an archive that large
  is still not supported.
- **Changed:** the opening animation types faster and leaves at once on any
  click, key, scroll or touch. On a first visit it is gone about 2.3 s after
  loading begins, down from about 3.7 s.
- **Fixed:** the story-page workflow now starts the site deploy itself after it
  commits new pages. A push made with the workflow's own token does not start
  other workflows, so new story pages could wait for the next push.
- **Added:** `tools/handoff-scripted.py`, a scripted handoff in standalone mode:
  a clean browser with only the repository publishes, corrects and rolls back
  (`measurements/handoff-scripted.json`, 17 of 17 checks; the outgoing editor's
  unexported draft is lost, as expected).
- Tests: 1,160 → 1,180 checks. The new ones were verified by reverting each half
  of the fix and watching them fail.

## [Unreleased]

Found by running the whole test suite against a 500-story published archive, which
had never been done (the paper's §VI-D reported only four suites passing on it).

- Fixed: with any `published-content.js` committed, every editor browser was told it
  had unpublished drafts and nagged to take a backup, forever, because "unpublished"
  was counted as "any content key in localStorage" and applying the snapshot fills
  those keys. `WLBundle.unpublished()` now compares each key to the published
  snapshot; the Content panel, backup nag and Schedule banner use it
- Fixed: shared editing treated a freshly applied published snapshot as this browser's
  unsent work — it refused co-editors' newer versions of those keys on pull and pushed
  the snapshot back over the shared store. Applying a snapshot now also records it as
  the sync baseline
- Tests: `node tests/run.mjs --isolate` (one process per suite, `--heap=<MiB>`) and
  `FE_PUBLISHED=<file>` to run every suite against a published archive without
  touching the checkout; `loadPage(…, { published: js })` for a suite's own file;
  regression tests for both fixes in `publish` and `sync` (1,151 → 1,160 checks)

## [1.1.0] — 2026-10-18 — DOI: https://doi.org/10.5281/zenodo.23456010

The fixes promised in Section 9 of the report. Lighthouse on the home, section and
article pages: accessibility 98 → 100, performance 74 → 98 (mobile) and 100 (desktop),
cumulative layout shift 0.5–0.9 → 0.

- Layout shift: nothing the reader can see moves after first paint. The cause was not
  the renderers alone: on a slow connection the browser painted the page before the
  scripts at the end of `<body>` ran, then the empty section nav filled, the breaking
  banner (painted visible) disappeared and `<main>` grew, so everything on screen
  jumped. Now the nav is built the moment its element is parsed (`nav.js`), the banner
  ships hidden until a story is marked Breaking, `<main>` reserves a viewport of height,
  the article photo has a fixed 3:2 box, and the five bundled fonts are
  `font-display: optional` with fallback faces measured to the same widths and
  preloaded by `brand.js`, so a font that arrives late never re-wraps text
- Accessibility: headings no longer skip a level on the home rails or the related-story
  and video blocks; the splash slides off instead of fading, so its white text is never
  measured on a half-transparent background (the 2.7:1 finding)
- Lighthouse gate raised to 95 for accessibility, with a new performance gate at 90
- `docs/CUSTOMIZE.md`: the accent colour must keep 3:1 against white; how the fonts load
- New `stable` test suite pins each of the fixes above; 1151 checks across 26 suites

## [1.0.1] — 2026-10-18 — DOI: https://doi.org/10.5281/zenodo.23445562

The release described and measured in the report (commit `98dedf5` plus citation metadata;
no code changes since).

- WordPress / SNO importer: `npm run import -- export.xml` turns a WordPress export into a
  content bundle the editor loads in one click (`setup/import-wxr.mjs`)
- Accessibility: the demo-mode editor link meets contrast; thumbnail links no longer
  duplicate the headline link for screen readers
- Lighthouse accessibility gate in CI (fails under 90 on home, section, article)
- Citation metadata: `CITATION.cff` and `.zenodo.json`; archived on Zenodo on release
- 1093 automated checks across 25 suites

## [1.0.0] — 2026-10-14

First public release.

- Editor dashboard: articles, sections, staff, sports, videos, puzzles & games,
  schedule
- Editor-managed sections, in-place layout editing, optional tags
- Scheduled publishing; generated story pages for link previews
- Brand configuration in one file; newsletter signup to a Google Sheet
- Host-ready authentication (Finalsite); optional shared editing via a
  Cloudflare Worker
- 1046 automated checks across 24 suites
