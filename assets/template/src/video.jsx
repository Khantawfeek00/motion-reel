// Rewrite this file for each new topic.

import React from 'react';
import { C, Stage, Header, Caption, Lockup, Folder } from './lib.jsx';
import { Timeline, ChatPrompt, ChipCloud } from './components.jsx';

// Optional re-theme (keep one light bg, one dark bg, one accent):
// setTheme({ red: '#FF5A1F' });

// Presenter: set ONLY from the user's answer to the presenter question (SKILL.md step 1):
//   'Neither'               -> export const PRESENTER = null;
//   'Illustrated character' -> export const PRESENTER = { mode: 'character' };  // the locked character, Remi
//   'Real face'             -> export const PRESENTER = { mode: 'real', src: 'reel.mp4', kind: 'video', shape: 'card' };
//                              (file uploaded by the user, copied into public/presenter/)
// Character beats go on scenes: presenter: [{ t: 0, expression: 'smile', hands: 'wave' }, ...]
// Allowed: expression neutral|smile|grin|surprised|thinking|wink|skeptical|talk, pose idle|lean|tilt,
//          hands none|wave|point-up|point-left|thumbs-up|chin|shrug|open. Nothing else about the character changes.
export const PRESENTER = null;

// Badge shown in the bottom-left after the hook. Set BRAND = null to hide it.
export const BRAND = { title: 'motion-reel', subtitle: 'REEL KIT', fromScene: 1 };

const CHIPS = ['research', 'hook', 'script', 'storyboard', 'scenes', 'stills', 'render'];

const Hook = ({ dur, tone }) => (
  <Stage dur={dur} tone={tone}>
    <Header left="// 01 — how it works" right="STEP 1/3" tone={tone} />
    <Caption tone={tone} beats={[{ t: 0, text: 'Any topic becomes a vertical reel.' }]} />
    <Lockup
      y={560}
      size={120}
      parts={[{ t: 'ANY', c: C.ink }, { t: 'TOPIC', c: C.red, u: true }]}
      underline
    />
    <Folder x={270} y={1080} brand="MOTION REEL" subtitle="TEMPLATE" />
  </Stage>
);

const Steps = ({ dur, tone }) => (
  <Stage dur={dur} tone={tone}>
    <Header left="// 02 — pipeline" right="STEP 2/3" tone={tone} />
    <Caption tone={tone} beats={[{ t: 0, text: 'Research, storyboard, then motion.' }]} />
    <Timeline
      dark
      steps={[
        { label: 'Research', detail: 'web search, sources kept' },
        { label: 'Storyboard', detail: 'one idea per scene' },
        { label: 'Build scenes', detail: 'components, then custom' },
        { label: 'Render', detail: 'chunked, then joined' },
      ]}
    />
  </Stage>
);

const Cta = ({ dur, tone }) => (
  <Stage dur={dur} tone={tone}>
    <Header left="// 03 — try it" right="STEP 3/3" tone={tone} />
    <Caption tone={tone} beats={[{ t: 0, text: 'Give it a topic.' }, { t: 45, text: 'Get a reel.' }]} />
    <ChatPrompt label="Claude" text="Make a reel about how bees navigate." pasteAt={20} sendAt={80} />
    <ChipCloud items={CHIPS} highlight={['render']} />
  </Stage>
);

export const SCENES = [
  { Comp: Hook, dur: 110, bg: 'cream' },
  { Comp: Steps, dur: 140, bg: 'dark', chip: 'storyboard' },
  { Comp: Cta, dur: 120, bg: 'red' },
];
