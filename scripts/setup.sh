#!/usr/bin/env bash
# Create a new motion-reel project from the template and install everything.
#   bash <skill>/scripts/setup.sh /home/claude/my-topic-reel
# Takes ~1-3 minutes (npm install + browser check). Safe to re-run on an existing project.
set -euo pipefail
SKILL_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEST="${1:?usage: setup.sh <project-dir>}"
if [ ! -f "$DEST/src/video.jsx" ]; then
  mkdir -p "$DEST"
  cp -r "$SKILL_DIR/assets/template/." "$DEST/"
  echo "project created at $DEST"
fi
cd "$DEST"
# --omit=dev skips @remotion/cli (only needed for `npm run studio` on a desktop)
if [ ! -d node_modules/@remotion/renderer ]; then
  npm install --omit=dev --no-audit --no-fund --loglevel=error
fi
node tools/browser.mjs
echo "SETUP_DONE: cd $DEST && node tools/stills.mjs --auto"
