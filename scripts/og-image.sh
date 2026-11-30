#!/usr/bin/env bash
# Renders scripts/og-image.html to public/og.png (the image shown when the site link is shared).
set -euo pipefail

cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [[ ! -x "$CHROME" ]]; then
  echo "Google Chrome not found. Set CHROME=/path/to/chrome." >&2
  exit 1
fi

OUT="public/og.png"
rm -f "$OUT"
PROFILE_DIR="$(mktemp -d)"
"$CHROME" --headless --disable-gpu --no-first-run --no-default-browser-check --hide-scrollbars \
  --user-data-dir="$PROFILE_DIR" --window-size=1200,630 --virtual-time-budget=4000 \
  --screenshot="$PWD/$OUT" "file://$PWD/scripts/og-image.html" >/dev/null 2>&1 &
CHROME_PID=$!

# Some managed Chrome installs keep running after the screenshot, so wait for the file and then stop Chrome.
for _ in $(seq 1 60); do
  [[ -s "$OUT" ]] && break
  sleep 1
done
sleep 1
kill "$CHROME_PID" 2>/dev/null || true
wait "$CHROME_PID" 2>/dev/null || true
rm -rf "$PROFILE_DIR"

if [[ ! -s "$OUT" ]]; then
  echo "Image was not created." >&2
  exit 1
fi
echo "Created $OUT"
