// Generic timeline: plays SCENES from video.jsx back to back with hard cuts,
// and keeps the brand badge (+ optional "NOW" chip) in the bottom-left after the hook.
import React from 'react';
import {AbsoluteFill, Series, useCurrentFrame, spring, useVideoConfig} from 'remotion';
import {C, F, Bg, Folder, BADGE, Panel, SNAP, toneOf} from './lib.jsx';
import {SCENES, BRAND, PRESENTER} from './video.jsx';
import {Presenter, RealFace} from './character.jsx';

export const SCENE_DURS = SCENES.map((s) => s.dur);
export const TOTAL = SCENE_DURS.reduce((a, b) => a + b, 0);

// PRESENTER (from video.jsx): null | {mode: 'character', enterAt?} | {mode: 'real', src, kind, shape, startFrom?, enterAt?}
// Character beats live on each scene: presenter: [{t, expression, pose, hands}] (scene-local t).
// A scene without beats keeps the previous beat.
const PresenterLayer = () => {
  if (!PRESENTER) return null;
  if (PRESENTER.mode === 'real') return <RealFace {...PRESENTER} />;
  const beats = [];
  let acc = 0;
  SCENES.forEach((s) => {
    (s.presenter || []).forEach((b) => beats.push({...b, t: acc + (b.t || 0)}));
    acc += s.dur;
  });
  if (!beats.length || beats[0].t > 0) beats.unshift({t: 0, expression: 'neutral', pose: 'idle', hands: 'none'});
  // carry unspecified fields forward so a beat can change only the hands, say
  for (let i = 1; i < beats.length; i++) beats[i] = {...beats[i - 1], ...beats[i]};
  return <Presenter beats={beats} enterAt={PRESENTER.enterAt ?? 8} />;
};

const BadgeLayer = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (!BRAND) return null;
  let acc = 0, idx = 0, start = 0;
  SCENES.forEach((s, i) => { if (f >= acc) { idx = i; start = acc; } acc += s.dur; });
  if (idx < (BRAND.fromScene ?? 1)) return null;
  const chip = SCENES[idx].chip;
  const s = spring({frame: f - start, fps, config: SNAP});
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${BADGE.x}px, ${BADGE.y}px) scale(${BADGE.scale})`, transformOrigin: '0 0'}}>
        <Folder {...BRAND} />
      </div>
      {chip && !PRESENTER && (
        <div style={{position: 'absolute', left: 410, top: 1748, opacity: s, transform: `translateX(${(1 - s) * -40}px)`}}>
          <Panel x={0} y={0} w={Math.max(300, 150 + chip.length * 15)} h={92} r={18} bw={5}>
            <div style={{height: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '0 18px'}}>
              <span style={{background: C.red, color: C.paper, fontFamily: F.mono, fontWeight: 700, fontSize: 18, padding: '4px 10px', borderRadius: 8}}>NOW</span>
              <span style={{fontFamily: F.mono, fontWeight: 700, fontSize: 25, color: C.ink, whiteSpace: 'nowrap'}}>{chip}</span>
            </div>
          </Panel>
        </div>
      )}
    </>
  );
};

export const Main = () => (
  <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
    <Series>
      {SCENES.map(({Comp, dur, bg}, i) => (
        <Series.Sequence key={i} durationInFrames={dur}>
          <Bg kind={bg} />
          <Comp dur={dur} tone={toneOf(bg)} />
        </Series.Sequence>
      ))}
    </Series>
    <BadgeLayer />
    <PresenterLayer />
  </AbsoluteFill>
);
