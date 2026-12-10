# Presenter Rules (Reconstructed Reference)

## 1. Intake Question (Mandatory on every new video)
Ask before adding any person:
> Should a person appear in this video? 1. Illustrated character 2. Real face 3. Neither

## 2. Illustrated Character (`remi-01`)
- Set `export const PRESENTER = { mode: 'character' };` in `src/video.jsx`.
- Identity is strictly locked in `assets/character/IDENTITY.md` and `src/character.jsx`.
- Per-scene beats: `presenter: [{ t: 0, expression: 'smile', pose: 'idle', hands: 'wave' }]`.

## 3. Real Face
- Only use footage or photos explicitly uploaded by the user of themselves or a consenting person.
- Copy uploaded media to `public/presenter/` and set:
  `export const PRESENTER = { mode: 'real', src: 'presenter/<file>', kind: 'video' | 'image', shape: 'card' | 'cutout' };`

## 4. Neither
- Set `export const PRESENTER = null;`.

## 5. Layout Safe Zone
- When `PRESENTER` is non-null, reserve `x > 580, y > 1300` for the presenter so panels and chips never collide with Remi or the real-face card.
