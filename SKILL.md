---
name: motion-reel
description: Produces a 1080x1920 vertical motion-graphics explainer video (Instagram Reel, TikTok, YouTube Short) on any topic with Remotion. Researches the topic on the web, writes a hook-first script and storyboard, builds word-by-word kinetic captions and animated UI-mockup scenes (terminals, scored rankings, phone posts, redlines, charts, timelines, stamps) in a bold editorial cream / near-black / single-accent style, optionally with a saved illustrated presenter or the user's own footage, and renders an MP4 plus an editable project. Use this whenever the user asks for a reel, short, vertical or 9:16 video, animated explainer, motion-graphics or kinetic-typography video, a promo video for a tool, product, repo or idea, or "a video like the last one" on a new topic, even if they only give the topic and never mention Remotion.
compatibility: Needs bash, Node 18+, npm registry access, ffmpeg. Works in claude.ai's sandbox (renders in chunks under the 300 s tool limit) and in Claude Code / Cowork.
---

# Motion Reel

You turn one topic into a ~45-60 s vertical motion-graphics reel: kinetic captions at the top, one animated "object" per scene (an app window, a scored list, a phone post, a chart), hard cuts between scenes, and a brand badge in the corner. The look comes from a reference reel the user liked; the system is in `references/design-system.md` and a finished example lives in `references/example-instagram/`.

Expect the whole job to take a while: research and storyboard, ~1-3 min of setup, a few rounds of review stills, then rendering at ~3-4 frames per second on a 1-core sandbox (a 55 s reel = 1,650 frames = 8-12 min, split over several tool calls). Tell the user this up front in one line. Apart from the presenter question in step 1, work without stopping to ask permission between steps.

## What this style can and can't do

The style works because every scene shows a concrete thing changing: a command typing, scores counting up, a caption getting cut off, a word being struck out. Software, AI tools, products, workflows and data topics map onto it directly. Other topics (history, health, science, money, culture) work too, but you have to choose an artifact for each beat: a timeline, a receipt-style checklist, a sourced bar chart, a stamped verdict, a comparison card. `references/components.md` has a mapping table. Floating text on a background is the failure mode; never ship a scene that is only a caption.

Defaults, unless the user says otherwise: silent video (no voiceover; captions carry the story, music gets added in the posting app), 45-60 s, English captions. Whether a person appears is never a default: the user chooses every time (step 1).

## Workflow

### 1. Intake, including the presenter question
Read whatever the user gave you (files, repo, links) before anything else: that material is the primary source and usually contains the best on-screen content. Work out: topic, audience, the one thing a viewer should remember, the call to action, and the badge text (product or channel name).

**Always ask the presenter question before a person is added to any video**, at the start of every new video, and wait for the answer:

> Should a person appear in this video? 1. Illustrated character 2. Real face 3. Neither

Use a tappable-options tool if available (e.g. `ask_user_input_v0`), otherwise plain text. Skip asking only when the user's request for this video already names one of the three; earlier videos' answers don't carry over. Put any other clarifying question in the same message (at most one, only if the topic is genuinely ambiguous, e.g. "Mercury" the planet, element or band). What each answer means, and what to do when "Real face" comes without a file, is in `references/presenter.md`. Read it as soon as the answer is anything but "Neither".

Pick sensible defaults for everything else and say what you assumed in the final summary.

### 2. Research
Run web searches to verify and enrich the topic: 3-6 searches for a normal topic, more for broad or fast-moving ones, separate searches per product or entity, and fetch primary sources (official docs, papers, company or government pages) rather than relying on snippets. Write `research.md` in the project with each usable fact, its exact value, the source URL and whether a second source confirms it. Read `references/storyboard.md` for how to research for a reel (what counts as screenable material) and the fact rules.

### 3. Angle, hook, storyboard
Pick one story archetype, write three hook candidates and keep the most concrete, then write `storyboard.md`: one row per scene with duration, background, header, caption phrases with timing, the visual (component + data) and the source for every claim. Rules and a worked example are in `references/storyboard.md`. Show the storyboard to the user as a compact table in your reply and keep going, unless they asked to approve it first.

### 4. Set up the project
```bash
bash <skill-dir>/scripts/setup.sh /home/claude/<topic-slug>-reel
cd /home/claude/<topic-slug>-reel
```
This copies `assets/template`, installs Remotion and makes sure a headless browser exists (it falls back to a Chromium shipped through npm when Remotion's own download host is blocked). Re-running it is safe.

### 5. Build `src/video.jsx`
`src/video.jsx` is the only file you rewrite per topic. Read `references/design-system.md` (canvas map, type, motion rules) and `references/components.md` (what each block does, its props and screen footprint) before writing it. If you are unsure what a component looks like, render the catalog: `node tools/stills.mjs --comp Showcase --auto --out stills-show --cols 9` and view `stills-show/sheet.jpg`.

Use components for speed, then make each scene specific to the topic: real names, real numbers from `research.md`, and timing that lands each visual change on the caption word it illustrates. Write bespoke JSX or SVG for a scene when no component fits; reuse the tokens (`C`, `F`), `Panel`, `Chip` and the springs so it still looks like the same video. `references/example-instagram/` shows hand-built scenes at full quality.

Set `PRESENTER` in `video.jsx` from the user's answer only. Illustrated character means `{ mode: 'character' }` plus `presenter` beats on scenes: that draws Remi, the saved character (`assets/character/character-sheet.jpg`), and only his expression, pose and hands may change. Real face means `{ mode: 'real', src: ... }` with the user's uploaded or confirmed footage. Neither means `null`. With a presenter, the bottom-right (`x > 580, y > 1300`) belongs to it; lay scenes out around it (`references/presenter.md`, section 5).

### 6. Review stills until clean
```bash
node tools/stills.mjs --auto          # 2 stills per scene (mid + end state) -> stills/sheet.jpg
```
View `stills/sheet.jpg` (and individual PNGs for detail), fix, and repeat. Run through the QA checklist in `references/rendering.md` every round: captions colliding with panels, things peaking in before their arrival, text overflowing, empty frames, contrast in dark mode. Do not start the full render until a round comes back clean, because a fix after rendering costs minutes per chunk.

### 7. Render and assemble
```bash
node tools/render.mjs                 # repeat until it prints ALL_CHUNKS_DONE
node tools/assemble.mjs out/<topic-slug>.mp4
```
`render.mjs` renders fixed-size chunks, stops before the 300 s tool limit, and resumes where it left off. If you change code afterwards, it re-renders stale chunks; for a fix that only touches some frames use `--invalidate <from>-<to> --keep-stills`. `assemble.mjs` joins chunks, adds a silent audio track, checks frame count and size, and writes `out/contact-sheet.jpg`. View that sheet before delivering. Details and troubleshooting: `references/rendering.md`.

### 8. Deliver
Copy the MP4 to `/mnt/user-data/outputs/` (or the place the user's environment uses), zip the project without heavy folders, and present both files:
```bash
cd /home/claude && zip -qr /mnt/user-data/outputs/<topic-slug>-remotion.zip <project-dir> \
  -x '*/node_modules/*' '*/.cache/*' '*/stills/*' '*/out/*' '*/.browser.json'
```
In the reply, keep it short: length and scene list in one or two sentences, which presenter option was used, the sources the numbers came from, anything you assumed, that it is silent so they should add music in the posting app, and that Instagram's caption and buttons cover the bottom ~320 px and the right edge.

## Non-negotiables

- **Every claim on screen traces to `research.md`.** Numbers, rankings, quotes and outcomes come from a source you read, with the value unchanged. Never invent statistics, view counts, testimonials, results or before/after numbers to make a scene work; redesign the scene around what is verifiable instead. If a number is the user's own (their follower count, their price), ask or leave it out.
- **Quotes stay under 15 words**, attributed, and rare. Paraphrase otherwise. No song lyrics, poems or passages from articles in captions.
- **No third-party logos, brand marks, mascots or copyrighted characters.** Suggest a product through generic UI (a feed, a chat box, a terminal) and its name in text.
- **Real faces only from the user's own uploads**, of themselves or someone they confirm agreed to appear, and only after they choose "Real face". Never generate, search for or imitate a real person's face, and never use a public figure.
- **The illustrated character is locked.** Every video uses the same saved design (Remi, `remi-01`): same face, hair, glasses, outfit, colours, size and placement. Only expression, pose and hands change. Never edit `IDENTITY` or the drawing in `character.jsx` for a video; decline per-video look changes and explain why.
- **Credit the creators** when a reel is about someone else's work (end card or badge), and write neutrally ("try this free skill") unless the user says it is theirs.
- **Contested political, medical, legal or financial topics**: present sourced facts, avoid advice framing, and give the main opposing view its own beat.
- **Include the honest limitation** when the source states it. It costs one scene and makes everything else believable.
