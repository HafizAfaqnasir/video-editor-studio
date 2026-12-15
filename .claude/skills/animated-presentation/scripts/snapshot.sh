#!/usr/bin/env bash
# Screenshot every scene of a deck at its resting state, and report console errors.
# Usage: snapshot.sh <deck.html> <out-dir> [scene-count]
# Each scene is opened by its hash (#1, #2, ...), which boots straight into that scene's resting state.
# Headless Chrome does not advance CSS transitions, so a copy with transitions disabled is shot instead;
# JS-driven motion (the engine) still runs, under virtual time.
set -euo pipefail
deck="$1"; out="$2"; count="${3:-}"
mkdir -p "$out"

browser=""
for c in "${CHROME:-}" \
  "/c/Program Files/Google/Chrome/Application/chrome.exe" \
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "$(command -v google-chrome 2>/dev/null || true)" "$(command -v chromium 2>/dev/null || true)" "$(command -v chromium-browser 2>/dev/null || true)"; do
  if [ -n "$c" ] && [ -x "$c" ]; then browser="$c"; break; fi
done
[ -n "$browser" ] || { echo "No Chrome/Edge/Chromium found; set CHROME=/path/to/browser" >&2; exit 1; }

# count scenes from the SC array if not given: one "{ name:" per scene
if [ -z "$count" ]; then count=$(grep -cE "^\s*\{ name: '" "$deck" || true); fi
[ "$count" -gt 0 ] || { echo "Could not count scenes; pass scene-count as the third argument" >&2; exit 1; }

# the browser needs native absolute paths (C:/... under Git Bash on Windows)
dir=$(cd "$out" && (pwd -W 2>/dev/null || pwd))
shot="$dir/.shot.html"
sed 's#</head>#<style>*,*::before,*::after{transition:none!important}</style></head>#' "$deck" > "$shot"
url="file:///${shot#/}"

for n in $(seq 1 "$count"); do
  "$browser" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 \
    --virtual-time-budget=9000 --screenshot="$dir/scene-$n.png" "$url#$n" >/dev/null 2>&1 || true
  if [ -f "$dir/scene-$n.png" ]; then echo "scene $n -> $dir/scene-$n.png"; else echo "scene $n: screenshot FAILED" >&2; fi
done

# console problems: unknown variables, uncaught errors
"$browser" --headless=new --disable-gpu --enable-logging=stderr --v=0 --virtual-time-budget=9000 \
  --dump-dom "$url#$count" 2>&1 >/dev/null | grep -E "CONSOLE|Uncaught|deck: unknown" || echo "no console errors"
rm -f "$shot"
