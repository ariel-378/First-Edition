# Sources behind the feature-parity table (manuscript Table 2)

Comparator cells were checked against the pages below on 2026-12-17. First Edition
cells come from the repository at tag v1.1.1 (`site/`, `setup/import-wxr.mjs`,
`site/auth.js`, `site/articles-store.js`).

## Self-hosted WordPress + ColorMag

| Cell | Source |
|---|---|
| Scheduled publishing, embargo until publish time (core) | https://learn.wordpress.org/tutorial/scheduling-posts-and-pages/ |
| Import from a WordPress export (WordPress Importer: posts, pages, comments, meta) | https://wordpress.org/plugins/wordpress-importer/ |
| Real-time co-editing: in the Gutenberg plugin; removed from core 7.0, and the July 2026 comments on the same post say it is not in 7.1 either; not in core as of Dec. 2026 | https://make.wordpress.org/core/2026/06/03/announcing-a-collaborative-editing-outreach-effort-for-7-1/ ; https://developer.wordpress.org/news/2026/04/whats-new-for-developers-april-2026/ |
| Link previews without a plugin: none on the measured demo | manuscript Table 7 (served markup of themegrilldemos.com/colormag, 2026-11-28) |
| Author archives, tags, search, comments, media library, embeds | WordPress core features; requirements page https://wordpress.org/about/requirements/ cited in Table 4 |

## SNO (School Newspapers Online)

| Cell | Source |
|---|---|
| Staff profiles and staff page built in | https://support.snosites.com/hc/en-us/articles/115001590293-Staff-Profiles-Page |
| Analytics (Google Analytics in the SNO dashboard) | https://support.snosites.com/hc/en-us/articles/27351295677211-Navigating-your-SNO-Dashboard |
| Comments (enabled per site and per story; moderated by default) | https://support.snosites.com/hc/en-us/articles/115001543934-Comments |
| Tags, video credits, sports scores (story editor) | https://support.snosites.com/hc/en-us/articles/32428786057499 |
| Migration of an existing site (vendor service, $250 WordPress-to-SNO fee) | https://inn.org/resource/sno-sites/ |
| Link previews | manuscript Table 7 (served markup of thermtide.com, 2026-11-28) |
| Scheduled publishing, embargo, search, media library | WordPress core beneath SNO's FLEX theme |

## Hugo + Newsroom theme (onweru/newsroom)

| Cell | Source |
|---|---|
| Theme features: blog, Tina CMS configuration, video shortcode, Disqus; no search, staff pages, or analytics mentioned | https://github.com/onweru/newsroom (README) |
| Scheduled publishing and embargo: `buildFuture` defaults to false, so future-dated content is excluded until a rebuild | https://gohugo.io/configuration/all/ |
| Embedded templates: Open Graph, Google Analytics, Disqus | https://gohugo.io/templates/embedded/ |
| Figure and YouTube shortcodes, taxonomies | Hugo embedded shortcodes and taxonomies (https://gohugo.io/configuration/) |
| Link previews | manuscript Table 7 (served markup of rooms.netlify.app, 2026-11-28) |

## Git-based CMS paragraph (manuscript Section II)

| Claim | Source |
|---|---|
| Decap CMS commits editor changes to a Git repository; backends authenticate through OAuth against a git host or Git Gateway, which requires a server | https://decapcms.org/docs/backends-overview/ ; https://decapcms.org/docs/github-backend/ |
| TinaCMS is Git-backed; auth via TinaCloud or a self-hosted backend with its own database and auth provider | https://tina.io/docs/self-hosted/overview ; https://tina.io/docs/reference/self-hosted/auth-provider/overview |
