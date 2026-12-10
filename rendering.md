# Rendering & QA Checklist (Reconstructed Reference)

## Still Review Loop
```bash
node tools/stills.mjs --auto
```
Inspect `stills/sheet.jpg` before rendering:
1. No caption colliding with panels or headers.
2. No element peeking before its arrival frame.
3. No overflowing or clipped text.
4. High contrast on dark (`C.dark`) and accent (`C.red`) scenes.
5. Presenter (`x > 580, y > 1300`) does not obscure UI labels.

## Chunked Render & Assembly
```bash
node tools/render.mjs
node tools/assemble.mjs out/<topic-slug>.mp4
```
- If a fix only affects specific frames, invalidate those chunks:
  `node tools/render.mjs --invalidate 120-260 --keep-stills`
- Inspect `out/contact-sheet.jpg` before final delivery.
