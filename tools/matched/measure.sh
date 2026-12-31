#!/usr/bin/env bash
# Matched-content protocol (Section VIII-A): same posts, same host, same gzip proxy,
# Lighthouse 12.8.2, three runs x desktop/mobile x home/section/story; medians via
# tools/lighthouse-table.mjs. Usage, one call per system:
#   tools/matched/measure.sh fe   http://127.0.0.1:9081/index.html http://127.0.0.1:9081/news.html http://127.0.0.1:9081/stories/<slug>.html
#   tools/matched/measure.sh hugo http://127.0.0.1:9082/ http://127.0.0.1:9082/categories/news/ http://127.0.0.1:9082/posts/<slug>/
#   tools/matched/measure.sh wp   http://127.0.0.1:9083/ http://127.0.0.1:9083/category/news/ http://127.0.0.1:9083/<year>/<slug>/
#   node tools/lighthouse-table.mjs measurements/matched
set -euo pipefail
SYSTEM="$1"; shift
OUT="${OUT:-measurements/matched}"; mkdir -p "$OUT"
LH="${LH:-npx --yes lighthouse@12.8.2}"
echo "lighthouse $($LH --version)  $(date -u +%FT%TZ)  $(uname -sm)" >> "$OUT/versions.txt"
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
