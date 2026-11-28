#!/usr/bin/env bash
# Table 2 measurement protocol: Lighthouse desktop + mobile, median of 3 runs,
# on matched pages for First Edition and each comparator.
#
# Run on ONE machine and network for every system. Needs Node 20+ and Chrome.
#   npx serve site -l 8080 &            # First Edition, served locally
#   tools/measure-lighthouse.sh fe http://localhost:8080/index.html http://localhost:8080/news.html \
#        "http://localhost:8080/article.html?id=science-wing-opens"
#   tools/measure-lighthouse.sh sno https://<sno demo home> https://<sno section> https://<sno story>
#   ... one call per system; results land in measurements/<system>-<page>-<preset>-<run>.json
#   and measurements/table2.csv (median of three per cell).
set -euo pipefail
SYSTEM="$1"; shift
OUT=measurements; mkdir -p "$OUT"
LH="npx --yes lighthouse@12.8.2"
echo "lighthouse $(npx --yes lighthouse@12.8.2 --version)  chrome $(google-chrome --version 2>/dev/null || chromium --version 2>/dev/null || echo unknown)  $(date -u +%FT%TZ)" >> "$OUT/versions.txt"
i=0
for URL in "$@"; do
  i=$((i+1))
  for PRESET in desktop mobile; do
    for RUN in 1 2 3; do
      F="$OUT/${SYSTEM}-p${i}-${PRESET}-${RUN}.json"
      if [ "$PRESET" = desktop ]; then P="--preset=desktop"; else P=""; fi
      $LH "$URL" $P --quiet --chrome-flags="--headless=new" --output=json --output-path="$F" >/dev/null
      echo "$SYSTEM p$i $PRESET run$RUN done"
    done
  done
done
node tools/lighthouse-table.mjs "$OUT"
