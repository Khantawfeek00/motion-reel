// Reference sheet of the saved presenter (composition "CharacterSheet", render frame 40).
// Shows every allowed expression and hand pose. Identity never changes between cells.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, F} from './lib.jsx';
import {Remi, IDENTITY, EXPRESSIONS} from './character.jsx';

const CELLS = [
  ...EXPRESSIONS.map((e) => ({expression: e, hands: 'none', label: `expression: ${e}`})),
  {expression: 'smile', hands: 'wave', label: 'hands: wave'},
  {expression: 'neutral', hands: 'point-up', label: 'hands: point-up'},
  {expression: 'neutral', hands: 'point-left', label: 'hands: point-left'},
  {expression: 'grin', hands: 'thumbs-up', label: 'hands: thumbs-up'},
  {expression: 'thinking', hands: 'chin', label: 'hands: chin'},
  {expression: 'skeptical', hands: 'shrug', label: 'hands: shrug'},
  {expression: 'smile', hands: 'open', label: 'hands: open'},
  {expression: 'neutral', hands: 'none', pose: 'lean', label: 'pose: lean'},
];
export const SHEET = {w: 2160, h: 3400};

export const CharacterSheet = () => (
  <AbsoluteFill style={{background: C.cream}}>
    <div style={{position: 'absolute', left: 80, top: 50, fontFamily: F.head, fontWeight: 900, fontSize: 90, letterSpacing: -3, color: C.ink}}>{IDENTITY.name} <span style={{fontFamily: F.mono, fontWeight: 500, fontSize: 40, color: C.mute}}>id {IDENTITY.id} Â· locked identity Â· only expression, pose, hands change</span></div>
    {CELLS.map((c, i) => {
      const col = i % 4, row = Math.floor(i / 4);
      const x = 40 + col * 525, y = 190 + row * 800;
      return (
        <div key={i} style={{position: 'absolute', left: x, top: y, width: 500, height: 780, background: i >= 8 && i % 2 ? C.dark : C.paper, border: `6px solid ${C.ink}`, borderRadius: 28, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 10, top: 40, width: 470, height: 705}}>
            <Remi expression={c.expression} hands={c.hands} pose={c.pose || 'idle'} changedAt={99} />
          </div>
          <div style={{position: 'absolute', left: 20, top: 16, fontFamily: F.mono, fontWeight: 700, fontSize: 30, color: i >= 8 && i % 2 ? C.paper : C.ink}}>{c.label}</div>
        </div>
      );
    })}
  </AbsoluteFill>
);
