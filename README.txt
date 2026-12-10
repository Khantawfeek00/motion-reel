Required WOFF2 font files (not extractable from video frames):
- archivo-latin-800-normal.woff2
- archivo-latin-900-normal.woff2
- instrument-serif-latin-400-italic.woff2
- instrument-serif-latin-400-normal.woff2
- jetbrains-mono-latin-400-normal.woff2
- jetbrains-mono-latin-700-normal.woff2
- manrope-latin-500-normal.woff2
- manrope-latin-700-normal.woff2

These are standard Fontsource Latin WOFF2 files and can be downloaded via:
  npm i --no-save @fontsource/archivo @fontsource/instrument-serif @fontsource/jetbrains-mono @fontsource/manrope
and copied from node_modules/@fontsource/*/files/ into this directory.
The scripts/setup.sh helper automates this step when fonts are missing.
