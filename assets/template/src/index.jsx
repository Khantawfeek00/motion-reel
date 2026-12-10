import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Main, TOTAL_DURS } from './Main.jsx';
import { Showcase, SHOW_TOTAL } from './Showcase.jsx';
import { CharacterSheet } from './CharacterSheet.jsx';
import { W, H, FPS } from './lib.jsx';

export const RemotionRoot = () => (
  <>
    <Composition
      id="Main"
      component={Main}
      durationInFrames={TOTAL_DURS}
      fps={FPS}
      width={W}
      height={H}
    />
    <Composition
      id="Showcase"
      component={Showcase}
      durationInFrames={SHOW_TOTAL}
      fps={FPS}
      width={W}
      height={H}
    />
    <Composition
      id="CharacterSheet"
      component={CharacterSheet}
      durationInFrames={1}
      fps={FPS}
      width={1080}
      height={1620}
    />
  </>
);

registerRoot(RemotionRoot);
