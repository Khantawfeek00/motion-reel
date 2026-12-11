// The saved presenter character (Remi, id remi-01) and the real-face block.
//
// IDENTITY IS LOCKED. Do not edit IDENTITY, the head/hair/glasses/outfit drawing,
// or add props that change them. Per video / per beat, only these may change:
//   expression, pose, hands  (see EXPRESSIONS, POSES, HANDS below)
// Placement and size are fixed too (bottom-right), so Remi looks the same in every
// video.
// A different character is a skill update, not a per-video choice.

import React from 'react';
import { Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Panel } from './lib.jsx';

export const IDENTITY = Object.freeze({
  id: 'remi-01',
  name: 'Remi',
  skin: '#E2A57C',
  skinShade: '#C98760',
  hair: '#2A1C17',
  hairShine: '#4A332A',
  outfit: '#F7F6F1',         // cream hoodie, so Remi reads on cream, dark and accent backgrounds
  outfitShade: '#DCD8CC',
  accent: '#EE4519',         // fixed: drawstring tips, chest patch, blush (does not follow setTheme)
  line: '#18161A',
  lineW: 8,
});

export const EXPRESSIONS = ['neutral', 'smile', 'grin', 'surprised', 'thinking', 'wink', 'skeptical', 'talk'];
export const POSES = ['idle', 'lean', 'tilt'];
export const HANDS = ['none', 'wave', 'point-up', 'point-left', 'thumbs-up', 'chin', 'shrug', 'open'];

// Fixed on-screen placement (bottom-right); content must stay out of x > 600 when y > 1300
export const PRESENTER_BOX = { x: 600, y: 1215, w: 470, h: 705 };
export const REAL_CARD = { x: 640, y: 1290, w: 370, h: 470 };

const L = IDENTITY.line;
const LW = IDENTITY.lineW;

const Eyes = ({ expr, blink }) => {
  const cy = 285;
  const lx = 240;
  const rx = 355;
  if (blink) {
    return (
      <>
        <path d={`M ${lx - 18} ${cy} Q ${lx} ${cy + 10} ${lx + 18} ${cy}`} fill="none" stroke={L} strokeWidth={LW} strokeLinecap="round" />
        <path d={`M ${rx - 18} ${cy} Q ${rx} ${cy + 10} ${rx + 18} ${cy}`} fill="none" stroke={L} strokeWidth={LW} strokeLinecap="round" />
      </>
    );
  }
  const dot = (x, dy = 0, r = 11) => <circle cx={x} cy={cy + dy} r={r} fill={L} />;
  if (expr === 'wink') {
    return (
      <>
        {dot(lx)}
        <path d={`M ${rx - 18} ${cy + 2} Q ${rx} ${cy - 12} ${rx + 18} ${cy + 2}`} fill="none" stroke={L} strokeWidth={LW} strokeLinecap="round" />
      </>
    );
  }
  if (expr === 'surprised') {
    return (
      <>
        <circle cx={lx} cy={cy} r={18} fill="#FFF" stroke={L} strokeWidth={6} />
        <circle cx={lx} cy={cy} r={8} fill={L} />
        <circle cx={rx} cy={cy} r={18} fill="#FFF" stroke={L} strokeWidth={6} />
        <circle cx={rx} cy={cy} r={8} fill={L} />
      </>
    );
  }
  if (expr === 'thinking') return <>{dot(lx + 5, -5)}{dot(rx + 5, -5)}</>;
  return <>{dot(lx)}{dot(rx)}</>;
};

const Brows = ({ expr }) => {
  const b = (x1, y1, x2, y2) => (
    <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 8} ${x2} ${y2}`} fill="none" stroke={IDENTITY.hair} strokeWidth={13} strokeLinecap="round" />
  );
  switch (expr) {
    case 'surprised': return <>{b(210, 232, 272, 224)}{b(326, 224, 388, 232)}</>;
    case 'thinking':  return <>{b(210, 246, 272, 242)}{b(326, 230, 388, 236)}</>;
    case 'skeptical': return <>{b(210, 248, 272, 250)}{b(326, 232, 388, 246)}</>;
    default:          return <>{b(210, 244, 272, 240)}{b(326, 240, 388, 244)}</>;
  }
};

const Mouth = ({ expr, talkOpen }) => {
  const s = { fill: 'none', stroke: L, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (expr) {
    case 'smile':     return <path d="M 262 356 Q 298 386 334 356" {...s} />;
    case 'grin':      return <path d="M 256 352 Q 298 400 340 352 Z" fill="#FFF" stroke={L} strokeWidth={7} strokeLinejoin="round" />;
    case 'surprised': return <ellipse cx="298" cy="366" rx="18" ry="22" fill={L} />;
    case 'thinking':  return <path d="M 272 364 Q 302 358 326 364" {...s} />;
    case 'skeptical': return <path d="M 268 366 Q 298 358 330 354" {...s} />;
    case 'talk':      return <ellipse cx="298" cy="364" rx="20" ry={talkOpen ? 18 : 8} fill={L} />;
    case 'wink':      return <path d="M 264 356 Q 300 384 334 354" {...s} />;
    default:          return <path d="M 270 362 Q 298 370 326 362" {...s} />;
  }
};

const Sleeve = ({ d }) => (
  <>
    <path d={d} fill="none" stroke={L} strokeWidth={64} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={IDENTITY.outfit} strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const Palm = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x="-26" y="-26" width="52" height="52" rx="22" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
  </g>
);

const Hands = ({ hands, f }) => {
  const w = Math.sin(f / 3.5) * 14;
  switch (hands) {
    case 'wave':
      return (
        <>
          <Sleeve d="M 420 560 Q 490 520 520 420" />
          <g transform={`translate(520 400) rotate(${w})`}>
            <Palm x={0} y={0} />
          </g>
        </>
      );
    case 'point-up':
      return (
        <>
          <Sleeve d="M 420 560 Q 480 510 500 410" />
          <Palm x={500} y={395} />
          <rect x="490" y="328" width="20" height="54" rx="10" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
        </>
      );
    case 'point-left':
      return (
        <>
          <Sleeve d="M 180 560 Q 110 540 72 480" />
          <Palm x={64} y={475} />
          <rect x="4" y="464" width="54" height="20" rx="10" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
        </>
      );
    case 'thumbs-up':
      return (
        <>
          <Sleeve d="M 420 560 Q 480 530 500 460" />
          <Palm x={500} y={455} />
          <rect x="492" y="396" width="20" height="44" rx="10" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
        </>
      );
    case 'chin':
      return (
        <>
          <Sleeve d="M 410 570 Q 430 490 360 440" />
          <Palm x={346} y={428} rot={-20} />
        </>
      );
    case 'shrug':
      return (
        <>
          <Sleeve d="M 176 560 Q 112 540 88 470" />
          <Palm x={82} y={462} rot={-18} />
          <Sleeve d="M 424 560 Q 488 540 512 470" />
          <Palm x={518} y={462} rot={18} />
        </>
      );
    case 'open':
      return (
        <>
          <Sleeve d="M 176 570 Q 130 610 110 540" />
          <Palm x={106} y={534} />
          <Sleeve d="M 424 570 Q 470 610 490 540" />
          <Palm x={494} y={534} />
        </>
      );
    default:
      return null;
  }
};

export const beatAt = (beats = [{ t: 0 }], f = 0) => {
  let cur = beats[0] || { t: 0, expression: 'neutral', pose: 'idle', hands: 'none' };
  let changedFrame = cur.t || 0;
  for (const b of beats) {
    if (f >= b.t) {
      if (b.t !== cur.t) changedFrame = b.t;
      cur = b;
    }
  }
  return { ...cur, changedAt: Math.max(0, f - changedFrame) };
};

export const Remi = ({ expression = 'neutral', pose = 'idle', hands = 'none', changedAt = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const breathe = Math.sin(f / 20);
  const blink = f % 110 >= 105;
  const talkOpen = expression === 'talk' && Math.sin(f * 0.9) > 0;
  const headRot = pose === 'tilt' ? -7 : pose === 'lean' ? 5 : 0;
  const headX = pose === 'lean' ? -14 : 0;
  const handIn = spring({ frame: changedAt, fps, config: { damping: 14, stiffness: 160 } });

  return (
    <svg viewBox="0 0 600 900" width="100%" height="100%" style={{ overflow: 'visible' }}>
      <g transform={`translate(0 ${breathe * 5})`}>
        {/* Hoodie torso */}
        <path
          d="M 110 900 L 125 600 Q 135 500 220 480 L 380 480 Q 465 500 475 600 L 490 900 Z"
          fill={IDENTITY.outfit}
          stroke={L}
          strokeWidth={LW}
          strokeLinejoin="round"
        />
        {/* Collar */}
        <path
          d="M 218 480 Q 298 546 378 480"
          fill="none"
          stroke={IDENTITY.outfitShade}
          strokeWidth={20}
          strokeLinecap="round"
        />
        <path
          d="M 218 480 Q 298 546 378 480"
          fill="none"
          stroke={L}
          strokeWidth={LW}
          strokeLinecap="round"
        />
        {/* Drawstrings with locked accent tips */}
        <path d="M 262 518 L 254 635" stroke={L} strokeWidth={7} strokeLinecap="round" />
        <path d="M 334 518 L 342 635" stroke={L} strokeWidth={7} strokeLinecap="round" />
        <rect x="247" y="624" width="14" height="24" rx="6" fill={IDENTITY.accent} stroke={L} strokeWidth={5} />
        <rect x="335" y="624" width="14" height="24" rx="6" fill={IDENTITY.accent} stroke={L} strokeWidth={5} />
        {/* Chest patch (viewer's right chest) */}
        <rect x="366" y="576" width="44" height="24" rx="6" fill={IDENTITY.accent} stroke={L} strokeWidth={6} />

        {/* Neck */}
        <rect x="262" y="420" width="72" height="76" rx="28" fill={IDENTITY.skinShade} stroke={L} strokeWidth={LW} />

        {/* Head group */}
        <g transform={`translate(${headX} 0) rotate(${headRot} 298 300)`}>
          {/* Ears */}
          <circle cx="176" cy="306" r="24" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
          <circle cx="420" cy="306" r="24" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
          {/* Head */}
          <rect x="180" y="156" width="236" height="280" rx="112" fill={IDENTITY.skin} stroke={L} strokeWidth={LW} />
          {/* Hair with side-swept fringe to viewer's left */}
          <path
            d="M 174 265 Q 168 126 300 120 Q 430 124 424 265 Q 406 205 352 196 Q 272 192 222 232 Q 192 246 174 265 Z"
            fill={IDENTITY.hair}
            stroke={L}
            strokeWidth={LW}
            strokeLinejoin="round"
          />
          <path
            d="M 244 150 Q 308 136 356 164"
            fill="none"
            stroke={IDENTITY.hairShine}
            strokeWidth={10}
            strokeLinecap="round"
          />
          {/* Brows & Eyes */}
          <Brows expr={expression} />
          <Eyes expr={expression} blink={blink} />
          {/* Glasses: rounded-rectangle black frames */}
          <rect x="200" y="254" width="84" height="68" rx="20" fill="rgba(255,255,255,0.16)" stroke={L} strokeWidth={LW} />
          <rect x="312" y="254" width="84" height="68" rx="20" fill="rgba(255,255,255,0.16)" stroke={L} strokeWidth={LW} />
          <line x1="284" y1="284" x2="312" y2="284" stroke={L} strokeWidth={LW} />
          {/* Nose */}
          <path d="M 294 306 Q 286 326 302 330" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
          {/* Cheek blush */}
          {(expression === 'smile' || expression === 'grin' || expression === 'wink') && (
            <>
              <circle cx="222" cy="340" r="16" fill={IDENTITY.accent} opacity={0.22} />
              <circle cx="374" cy="340" r="16" fill={IDENTITY.accent} opacity={0.22} />
            </>
          )}
          {/* Mouth */}
          <Mouth expr={expression} talkOpen={talkOpen} />
        </g>

        {/* Hands */}
        <g transform={`translate(0 ${(1 - handIn) * 160})`} opacity={Math.min(1, handIn * 1.4)}>
          <Hands hands={hands} f={f} />
        </g>
      </g>
    </svg>
  );
};

export const Presenter = ({ beats = [{ t: 0 }], enterAt = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cur = beatAt(beats, f);
  const ent = spring({ frame: f - enterAt, fps, config: { damping: 15, stiffness: 120 } });
  const B = PRESENTER_BOX;
  return (
    <div
      style={{
        position: 'absolute',
        left: B.x,
        top: B.y,
        width: B.w,
        height: B.h,
        transform: `translateY(${(1 - ent) * 700}px)`,
        opacity: f >= enterAt ? 1 : 0,
      }}
    >
      <Remi
        expression={cur.expression || 'neutral'}
        pose={cur.pose || 'idle'}
        hands={cur.hands || 'none'}
        changedAt={cur.changedAt}
      />
    </div>
  );
};

// Real face: only media the user uploaded of themselves or a consenting person.
export const RealFace = ({ src, kind = 'video', shape = 'card', startFrom = 0, enterAt = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ent = spring({ frame: f - enterAt, fps, config: { damping: 15, stiffness: 120 } });
  const url = staticFile('presenter/' + src);
  const mediaStyle = {
    width: '100%',
    height: '100%',
    objectFit: shape === 'cutout' ? 'contain' : 'cover',
    objectPosition: 'bottom',
  };
  const media =
    kind === 'video' ? (
      <OffthreadVideo src={url} startFrom={startFrom} muted transparent={shape === 'cutout'} style={mediaStyle} />
    ) : (
      <Img src={url} style={mediaStyle} />
    );

  if (shape === 'cutout') {
    const B = PRESENTER_BOX;
    return (
      <div
        style={{
          position: 'absolute',
          left: B.x,
          top: B.y,
          width: B.w,
          height: B.h,
          transform: `translateY(${(1 - ent) * 700}px)`,
        }}
      >
        {media}
      </div>
    );
  }

  const R = REAL_CARD;
  return (
    <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - ent) * 700}px)` }}>
      <Panel x={R.x} y={R.y} w={R.w} h={R.h} r={34}>
        {media}
      </Panel>
    </div>
  );
};
