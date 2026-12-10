# Design System (Reconstructed Reference)

## Canvas & Timing
- Resolution: 1080 x 1920 (9:16 vertical), 30 fps.
- Safe margins: keep core UI inside `x: 60..1020`, `y: 66..1600`.
- Platform UI overlays: Instagram / TikTok captions and action buttons cover the bottom ~320 px and right ~120 px.
- Presenter safe zone: when `PRESENTER` is active, keep `x > 580, y > 1300` clear.

## Color Tokens (`C` in `src/lib.jsx`)
- Light background: `C.cream` (`#F5EFE6`), panel fill `C.paper` (`#FFFDF9`)
- Dark background: `C.dark` (`#141114`), card `C.darkCard` (`#201C20`)
- Ink / outlines: `C.ink` (`#1B161A`), 4 px solid borders + halftone offset shadow
- Single accent: `C.red` (`#E4511F`) — can be re-themed via `setTheme({ red: '#...' })`

## Typography (`F` in `src/lib.jsx`)
- Headlines & Captions: `Archivo` 800/900
- Body UI: `Manrope` 500/700
- Technical labels / badges / terminals: `JetBrains Mono` 400/700
- Quotes: `Instrument Serif` 400 / Italic

## Motion Rules
- Hard cuts between scenes (`Series.Sequence`).
- Every scene wraps in `<Stage>` for a subtle 1.00 -> 1.03 push-in so no frame is static.
- Springs: `POP` (stamps/chips), `SOFT` (panels/charts), `SNAP` (rows/caption words).
