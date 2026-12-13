#!/usr/bin/env bash
# GitHub Actions build only. No user photos or private data are involved.
set -euo pipefail
ROOT="$(pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
npm install --prefix "$TMP" --ignore-scripts --no-audit --no-fund --save-exact tesseract.js@6.0.1 tesseract.js-core@6.1.2 @tesseract.js-data/eng@1.0.0 @tesseract.js-data/kor@1.0.0
M="$TMP/node_modules"
O="$TMP/publish-ocr"
mkdir -p "$O/core" "$O/lang" "$O/licenses"
cp "$M/tesseract.js/dist/tesseract.min.js" "$M/tesseract.js/dist/worker.min.js" "$O/"
find "$M/tesseract.js-core" -maxdepth 1 -type f \( -name 'tesseract-core*.wasm' -o -name 'tesseract-core*.wasm.js' \) -exec cp {} "$O/core/" \;
for f in tesseract-core-lstm.wasm.js tesseract-core-simd-lstm.wasm.js; do test -s "$O/core/$f"; done
for lang in kor eng; do
  D="$M/@tesseract.js-data/$lang"
  F="$D/4.0.0_best_int/$lang.traineddata.gz"
  if [[ ! -s "$F" ]]; then F="$D/4.0.0/$lang.traineddata.gz"; fi
  if [[ ! -s "$F" ]]; then F="$(find "$D" -name "$lang.traineddata.gz" -type f -print -quit)"; fi
  test -n "$F" && test -s "$F"
  gzip -t "$F"
  cp "$F" "$O/lang/$lang.traineddata.gz"
done
for p in tesseract.js tesseract.js-core @tesseract.js-data/eng @tesseract.js-data/kor; do
  for f in "$M/$p"/LICENSE* "$M/$p"/NOTICE*; do
    if [[ -f "$f" ]]; then cp "$f" "$O/licenses/${p//\//-}-$(basename "$f")"; fi
  done
done
rm -rf "$ROOT/ocr"
mv "$O" "$ROOT/ocr"
echo 'Local Korean/English OCR assets prepared.'
