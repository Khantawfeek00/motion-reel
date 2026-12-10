import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Character, IDENTITY } from './character.jsx';
import { C, F } from './lib.jsx';

const CELLS = [
  { label: 'neutral / idle', expression: 'neutral', pose: 'idle', hands: 'none' },
  { label: 'smile / wave', expression: 'smile', pose: 'idle', hands: 'wave' },
  { label: 'grin / thumbs-up', expression: 'grin', pose: 'tilt', hands: 'thumbs-up' },
  { label: 'surprised / open', expression: 'surprised', pose: 'idle', hands: 'open' },
  { label: 'thinking / chin', expression: 'thinking', pose: 'lean', hands: 'chin' },
  { label: 'wink / point-up', expression: 'wink', pose: 'tilt', hands: 'point-up' },
  { label: 'skeptical / shrug', expression: 'skeptical', pose: 'idle', hands: 'shrug' },
  { label: 'talk / point-left', expression: 'talk', pose: 'lean', hands: 'point-left' },
];

export const CharacterSheet = () => (
  <AbsoluteFill style={{ background: C.cream }}>
    <div style={{ position: 'absolute', left: 50, top: 36, fontFamily: F.head, fontWeight: 900, fontSize: 44, letterSpacing: -1, color: C.ink }}>
      {IDENTITY.name} <span style={{ color: C.muted, fontWeight: 700, fontSize: 28 }}>({IDENTITY.id})</span>
    </div>
    <div style={{ position: 'absolute', left: 50, top: 92, fontFamily: F.mono, fontSize: 18, color: C.muted }}>
      Locked identity. Only expression, pose, hands change.
    </div>
    {CELLS.map((c, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const x = 40 + col * 255;
      const y = 150 + row * 700;
      const dark = idx % 2 === 1;
      return (
        <div
          key={c.label}
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: 240,
            height: 640,
            background: dark ? C.dark : C.paper,
            border: `4px solid ${C.ink}`,
            borderRadius: 20,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: -20, top: 60, width: 280, height: 500 }}>
            <Character expression={c.expression} pose={c.pose} hands={c.hands} changeAt={-10} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 14,
              top: 14,
              fontFamily: F.mono,
              fontWeight: 700,
              fontSize: 16,
              color: dark ? C.paper : C.ink,
            }}
          >
            {c.label}
          </div>
        </div>
      );
    })}
  </AbsoluteFill>
);
