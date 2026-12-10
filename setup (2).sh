#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-/home/claude/motion-reel-project}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -d "$SCRIPT_DIR/assets/template" ]; then
  SKILL_DIR="$SCRIPT_DIR"
else
  SKILL_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
fi

mkdir -p "$TARGET_DIR"
cp -rn "$SKILL_DIR/assets/template/." "$TARGET_DIR/" || cp -r "$SKILL_DIR/assets/template/." "$TARGET_DIR/"

cd "$TARGET_DIR"
if [ ! -d node_modules ]; then
  npm install --no-audit --no-fund
fi

# Fetch WOFF2 fonts via Fontsource if missing
FONT_DIR="$TARGET_DIR/public/fonts"
mkdir -p "$FONT_DIR"
if [ ! -f "$FONT_DIR/archivo-latin-800-normal.woff2" ]; then
  echo "[setup] Downloading local WOFF2 fonts via @fontsource..."
  npm install --no-save --no-audit --no-fund     @fontsource/archivo @fontsource/instrument-serif @fontsource/jetbrains-mono @fontsource/manrope >/dev/null 2>&1 || true
  for f in     archivo/files/archivo-latin-800-normal.woff2     archivo/files/archivo-latin-900-normal.woff2     instrument-serif/files/instrument-serif-latin-400-italic.woff2     instrument-serif/files/instrument-serif-latin-400-normal.woff2     jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2     jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2     manrope/files/manrope-latin-500-normal.woff2     manrope/files/manrope-latin-700-normal.woff2; do
    if [ -f "node_modules/@fontsource/$f" ]; then
      cp "node_modules/@fontsource/$f" "$FONT_DIR/"
    fi
  done
fi

node -e "import('./tools/browser.mjs').then(m => m.ensureBrowser())"
echo "[setup] Ready at $TARGET_DIR"
