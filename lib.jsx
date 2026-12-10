import React from 'react';
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const FPS = 30;
export const W = 1080;
export const H = 1920;

export const C = {
  cream: '#F5EFE6',       // light background
  paper: '#FFFDF9',       // panel fill
  ink: '#1B161A',         // primary text / dark background
  dark: '#141114',        // dark background
  darkCard: '#201C20',
  darkLine: '#383238',
  red: '#E4511F',         // the single accent (name kept as "red" even if re-themed)
  green: '#2E7D32',
  muted: '#6B6268',
  track: '#E5DDD1',
};

export const setTheme = (overrides) => Object.assign(C, overrides);

export const F = {
  sans: 'Manrope, sans-serif',
  head: 'Archivo, sans-serif',
  mono: 'JetBrains Mono, monospace',
  serif: '"Instrument Serif", serif',
};

export const FONTS = [
  ['Archivo', '800', 'normal', 'fonts/archivo-latin-800-normal.woff2'],
  ['Archivo', '900', 'normal', 'fonts/archivo-latin-900-normal.woff2'],
  ['Instrument Serif', '400', 'normal', 'fonts/instrument-serif-latin-400-normal.woff2'],
  ['Instrument Serif', '400', 'italic', 'fonts/instrument-serif-latin-400-italic.woff2'],
  ['JetBrains Mono', '400', 'normal', 'fonts/jetbrains-mono-latin-400-normal.woff2'],
  ['JetBrains Mono', '700', 'normal', 'fonts/jetbrains-mono-latin-700-normal.woff2'],
  ['Manrope', '500', 'normal', 'fonts/manrope-latin-500-normal.woff2'],
  ['Manrope', '700', 'normal', 'fonts/manrope-latin-700-normal.woff2'],
];

let fontsLoaded = false;
if (typeof document !== 'undefined' && typeof FontFace !== 'undefined' && !fontsLoaded) {
  fontsLoaded = true;
  const handle = delayRender('Loading local fonts');
  Promise.all(
    FONTS.map(([family, weight, style, file]) =>
      new FontFace(family, `url(${staticFile(file)}) format('woff2')`, { weight, style })
        .load()
        .then((loaded) => document.fonts.add(loaded))
        .catch(() => null)
    )
  ).finally(() => continueRender(handle));
}

// -------- motion helpers --------
export const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' };
export const EASE = Easing.bezier(0.2, 0.8, 0.2, 1);
export const EASE_OUT = Easing.out(Easing.cubic);
export const LINEAR = (t) => t;

export const i = (v, from, to, easing = EASE) =>
  interpolate(v, from, to, { ...CLAMP, easing });

export const useSp = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (delay = 0, config = { damping: 14, stiffness: 140, mass: 0.85 }) =>
    spring({ frame: f - delay, fps, config });
};

export const POP = { damping: 10, stiffness: 220, mass: 0.7 };    // stickers, stamps, chips
export const SOFT = { damping: 18, stiffness: 110, mass: 0.9 };   // big panels, moves
export const SNAP = { damping: 16, stiffness: 220, mass: 0.65 };  // rows, words, small UI

export const HALFTONE = (color) => ({
  backgroundImage: `radial-gradient(${color} 2.3px, transparent 2.8px)`,
  backgroundSize: '8px 8px',
});

export const bg = (tone = 'cream') => {
  const background = tone === 'dark' ? C.dark : tone === 'red' ? C.red : C.cream;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background,
        backgroundImage:
          tone === 'dark'
            ? 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.05), rgba(0,0,0,0.28) 75%)'
            : 'radial-gradient(ellipse at 50% 40%, rgba(255,255,255,0.25), rgba(0,0,0,0.05) 75%)',
      }}
    />
  );
};

export const toneOf = (bgName) => (bgName === 'dark' ? 'dark' : bgName === 'red' ? 'red' : 'cream');

// -------- slow push-in so no frame is ever fully static --------
export const Stage = ({ dur, tone = 'cream', children, origin = '50% 50%' }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, 1.03], CLAMP);
  return (
    <AbsoluteFill>
      {bg(tone)}
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: origin }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

// -------- header strip --------
export const Header = ({ left, right, tone = 'cream' }) => {
  const color = tone === 'dark' || tone === 'red' ? C.paper : C.ink;
  const muted = tone === 'dark' ? 'rgba(255,253,249,0.58)' : tone === 'red' ? 'rgba(255,253,249,0.75)' : C.muted;
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 66,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: F.mono,
        fontSize: 22,
        fontWeight: 700,
        letterSpacing: 1.5,
        textTransform: 'uppercase',
      }}
    >
      <span style={{ color }}>{left}</span>
      <span style={{ color: muted }}>{right}</span>
    </div>
  );
};

// -------- word-by-word caption (one phrase on screen at a time) --------
export const CAPTION_TOP = 160;
export const CAPTION_LINE = 92;

export const Caption = ({ beats = [], tone = 'cream', top = CAPTION_TOP, size = 76, gap = 16 }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const textCol = tone === 'dark' || tone === 'red' ? C.paper : C.ink;
  const ghostCol = tone === 'dark' ? 'rgba(255,253,249,0.22)' : tone === 'red' ? 'rgba(255,253,249,0.32)' : 'rgba(27,22,26,0.22)';
  const accentCol = tone === 'red' ? C.paper : C.red;

  let active = beats[0];
  for (const b of beats) {
    if (f >= b.t) active = b;
  }
  if (!active) return null;

  const words = (active.text || '').split(/\s+/).filter(Boolean);
  const start = active.t || 0;
  const perWord = active.step || 4;

  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top,
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.06,
        letterSpacing: -1.8,
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: gap,
        rowGap: 6,
      }}
    >
      {words.map((w, idx) => {
        const wStart = start + idx * perWord;
        const p = sp(wStart, SNAP);
        const shown = f >= wStart;
        const isHi = active.hi && w.toLowerCase().includes(active.hi.toLowerCase());
        return (
          <span
            key={`${start}-${idx}`}
            style={{
              display: 'inline-block',
              color: shown ? (isHi ? accentCol : textCol) : ghostCol,
              transform: `translateY(${(1 - p) * 18}px)`,
              opacity: shown ? Math.min(1, p * 1.4) : 0.45,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

// -------- panel: thick ink outline + halftone offset shadow --------
export const Panel = ({
  x,
  y,
  w,
  h,
  bg: fill = C.paper,
  shadow = true,
  shadowColor,
  style,
  innerStyle,
  children,
}) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, ...style }}>
    {shadow && (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: 'translate(14px, 14px)',
          borderRadius: 24,
          ...HALFTONE(shadowColor || C.ink),
          opacity: 0.9,
        }}
      />
    )}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 24,
        background: fill,
        border: `4px solid ${C.ink}`,
        overflow: 'hidden',
        ...innerStyle,
      }}
    >
      {children}
    </div>
  </div>
);

// -------- app-window title bar --------
export const WinBar = ({ title = '', dark = false }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 20px',
      borderBottom: `3px solid ${dark ? C.darkLine : C.ink}`,
      background: dark ? '#181418' : C.cream,
      fontFamily: F.mono,
      fontSize: 20,
      fontWeight: 700,
    }}
  >
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <span style={{ width: 14, height: 14, borderRadius: 7, background: C.red, display: 'inline-block' }} />
      <span style={{ width: 14, height: 14, borderRadius: 7, background: dark ? '#554E55' : C.track, display: 'inline-block' }} />
      <span style={{ width: 14, height: 14, borderRadius: 7, background: dark ? '#554E55' : C.track, display: 'inline-block' }} />
    </div>
    <span style={{ color: dark ? C.paper : C.ink, opacity: 0.8 }}>{title}</span>
    <span style={{ width: 62 }} />
  </div>
);

// -------- letter-stagger lockup (big headline word) --------
export const Lockup = ({ y = 680, size = 128, parts = [], align = 'center', delay = 0, underline = false }) => {
  const sp = useSp();
  return (
    <div
      style={{
        position: 'absolute',
        top: y,
        left: 60,
        right: 60,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        alignItems: 'baseline',
        columnGap: 24,
        rowGap: 10,
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 0.95,
        letterSpacing: -3,
      }}
    >
      {parts.map((part, pi) => {
        const text = typeof part === 'string' ? part : part.t;
        const color = typeof part === 'string' ? C.ink : part.c || C.ink;
        const letters = text.split('');
        return (
          <span
            key={pi}
            style={{
              display: 'inline-flex',
              color,
              borderBottom: underline && part.u ? `10px solid ${color}` : 'none',
              paddingBottom: underline && part.u ? 6 : 0,
            }}
          >
            {letters.map((ch, li) => {
              const p = sp(delay + pi * 6 + li * 1.5, POP);
              return (
                <span
                  key={li}
                  style={{
                    display: 'inline-block',
                    opacity: Math.min(1, p * 1.5),
                    transform: `translateY(${(1 - p) * 70}px) scale(${0.8 + p * 0.2})`,
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
};

// -------- Folder card --------
export const FOLDER_W = 540;
export const FOLDER_H = 340;

export const Folder = ({ x = 270, y = 1120, brand = 'BRAND', subtitle = '', color = C.red, delay = 10 }) => {
  const sp = useSp();
  const p = sp(delay, SOFT);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: FOLDER_W,
        height: FOLDER_H,
        transform: `translateY(${(1 - p) * 140}px) scale(${0.92 + p * 0.08})`,
        opacity: Math.min(1, p * 1.5),
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 220,
          height: 54,
          background: color,
          border: `4px solid ${C.ink}`,
          borderBottom: 'none',
          borderRadius: '18px 18px 0 0',
          padding: '10px 22px',
          fontFamily: F.mono,
          fontWeight: 700,
          fontSize: 20,
          color: C.paper,
        }}
      >
        {subtitle || 'REEL'}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 46,
          width: FOLDER_W,
          height: FOLDER_H - 46,
          background: C.paper,
          border: `4px solid ${C.ink}`,
          borderRadius: '0 22px 22px 22px',
          boxShadow: `12px 12px 0 ${C.ink}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 28,
        }}
      >
        <div
          style={{
            fontFamily: F.head,
            fontWeight: 900,
            fontSize: brand.length > 10 ? 44 : 56,
            letterSpacing: -1.5,
            color: C.ink,
            whiteSpace: 'nowrap',
          }}
        >
          {brand}
        </div>
      </div>
    </div>
  );
};

export const BADGE = { x: 110, y: 1700, scale: 0.42 };
export const PRESENTER_SAFE = { x: 580, y: 1300 };

// -------- pointer cursor --------
export const Cursor = ({ x, y, press = 0 }) => (
  <svg
    width="56"
    height="56"
    viewBox="0 0 40 40"
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `scale(${1 - press * 0.15})`,
      transformOrigin: '0 0',
      filter: 'drop-shadow(0px 6px 8px rgba(20,17,20,0.35))',
      pointerEvents: 'none',
      zIndex: 50,
    }}
  >
    <path
      d="M 4 3 L 4 32 L 12 24.5 L 17.5 36.5 L 22.5 34 L 17 22 L 28.5 22 Z"
      fill={C.paper}
      stroke={C.ink}
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

export const useCursor = (f, { from, to, start, arrive, click }) => {
  const x = i(f, [start, arrive], [from[0], to[0]]);
  const y = i(f, [start, arrive], [from[1], to[1]]);
  const press = click ? interpolate(f, [click, click + 3, click + 8], [0, 1, 0], CLAMP) : 0;
  return { x, y, press, visible: f >= start - 4 };
};
