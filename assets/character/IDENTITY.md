# Saved presenter: Remi (id `remi-01`) — LOCKED

This is the one illustrated character used in every motion-reel video when the user picks "Illustrated character". The drawing lives in `assets/template/src/character.jsx`; this file and `character-sheet.jpg` are the reference for what must never change.

## Fixed identity (never changes, in any video)
- Face: rounded head, warm medium skin (`#F2A57C`, shade `#C9876B`), small curved nose, no facial hair
- Hair: short, very dark brown (`#2A1C17`), side-swept fringe falling to the viewer's left, one highlight
- Glasses: rounded-rectangle black frames, always on
- Eyebrows: thick, same colour as the hair
- Outfit: cream hoodie (`#F7F3EB`) with two drawstrings tipped in the accent colour and a small accent patch on the viewer's right chest
- Drawing style: flat vector, 8 px ink outlines (`#1B161A`), same proportions, front-facing
- Placement and size: bottom-right box (`x 600, y 1215, 470 x 705 px`), same in every video

## Allowed to change (per beat)
- `expression`: neutral, smile, grin, surprised, thinking, wink, skeptical, talk
- `pose`: idle, lean, tilt
- `hands`: none, wave, point-up, point-left, thumbs-up, chin, shrug, open

Anything else (hair, glasses, skin, clothes, accessories, colours, art style, mirroring, another character beside Remi) is a change of identity. Per-video requests like that are declined with a short explanation; a permanent redesign is a deliberate skill update that replaces this file, the drawing and the sheet together, after which the new design is the only one used.

Remi's accent details (drawstring tips, chest patch, blush) stay `#E4511F` even when the video is re-themed with `setTheme`, so the character is identical in every video.
