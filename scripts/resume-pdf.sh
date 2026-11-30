#!/usr/bin/env bash
# Builds a private resume PDF that includes your phone number.
# Output: private/Hazimi-Muhammad-Resume.pdf (the private/ folder is git-ignored).
set -euo pipefail

cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [[ ! -x "$CHROME" ]]; then
  echo "Google Chrome not found. Set CHROME=/path/to/chrome or print /resume from your browser." >&2
  exit 1
fi

OUT_DIR=".resume-build"
PDF="private/Hazimi-Muhammad-Resume.pdf"

SHOW_PHONE=true npx astro build --outDir "$OUT_DIR" >/dev/null
mkdir -p private
rm -f "$PDF"

# A throwaway profile keeps headless Chrome separate from your normal Chrome window.
PROFILE_DIR="$(mktemp -d)"
"$CHROME" --headless --disable-gpu --no-first-run --no-default-browser-check \
  --user-data-dir="$PROFILE_DIR" --no-pdf-header-footer \
  --print-to-pdf="$PWD/$PDF" "file://$PWD/$OUT_DIR/resume/index.html" >/dev/null 2>&1 &
CHROME_PID=$!

# Some managed Chrome installs keep running after printing, so wait for the file and then stop Chrome.
for _ in $(seq 1 60); do
  [[ -s "$PDF" ]] && break
  sleep 1
done
sleep 2
kill "$CHROME_PID" 2>/dev/null || true
wait "$CHROME_PID" 2>/dev/null || true
rm -rf "$OUT_DIR" "$PROFILE_DIR"

if [[ ! -s "$PDF" ]]; then
  echo "PDF was not created. Open /resume in your browser and use Print → Save as PDF instead." >&2
  exit 1
fi
echo "Created $PDF"
