import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, CLAMP, F, HALFTONE, POP, SNAP, SOFT, Panel, WinBar, Cursor, useCursor, i, useSp } from './lib.jsx';

// -------- CardFan --------
export const CardFan = ({ items = [], top = 760, delay = 20, highlight = -1, spread = 8 }) => {
  const sp = useSp();
  const n = items.length;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top }}>
      {items.map((label, idx) => {
        const p = sp(delay + idx * 3, SOFT);
        const offset = idx - (n - 1) / 2;
        const rot = offset * spread * p;
        const tx = offset * 170 * p;
        const ty = Math.abs(offset) * 28 * p - (idx === highlight ? 28 : 0);
        const isHi = idx === highlight;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: 540 - 150,
              top: 0,
              width: 300,
              height: 200,
              transform: `translate(${tx}px, ${ty + (1 - p) * 160}px) rotate(${rot}deg)`,
              background: isHi ? C.red : C.paper,
              color: isHi ? C.paper : C.ink,
              border: `4px solid ${C.ink}`,
              borderRadius: 22,
              boxShadow: `10px 10px 0 ${C.ink}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
              fontFamily: F.head,
              fontWeight: 900,
              fontSize: 34,
              textAlign: 'center',
              zIndex: isHi ? 10 : idx,
            }}
          >
            {label}
          </div>
        );
      })}
    </div>
  );
};

// -------- Terminal --------
export const Terminal = ({
  x = 70,
  y = 520,
  w = 940,
  h = 640,
  title = 'terminal',
  cmd = '',
  typeAt = 10,
  cps = 1.6,
  lines = [],
  dark = true,
  enterAt = 0,
}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const p = sp(enterAt, SOFT);
  const typed = cmd.slice(0, Math.max(0, Math.floor((f - typeAt) * cps)));
  const fg = dark ? C.paper : C.ink;
  return (
    <Panel
      x={x}
      y={y}
      w={w}
      h={h}
      bg={dark ? C.darkCard : C.paper}
      style={{ transform: `translateY(${(1 - p) * 120}px)`, opacity: Math.min(1, p * 1.5) }}
    >
      <WinBar title={title} dark={dark} />
      <div style={{ padding: '26px 28px', fontFamily: F.mono, fontSize: 24, lineHeight: 1.55, color: fg }}>
        <div>
          <span style={{ color: C.red, fontWeight: 700 }}>$ </span>
          <span>{typed}</span>
          {f % 16 < 8 && <span style={{ background: C.red, display: 'inline-block', width: 14, height: 26, verticalAlign: 'middle', marginLeft: 4 }} />}
        </div>
        <div style={{ marginTop: 18 }}>
          {lines.map((ln, idx) => {
            if (f < (ln.t ?? 0)) return null;
            const col = ln.tone === 'ok' ? C.green : ln.tone === 'accent' ? C.red : ln.tone === 'muted' ? C.muted : fg;
            return (
              <div key={idx} style={{ color: col, fontWeight: ln.bold ? 700 : 400 }}>
                {ln.text}
              </div>
            );
          })}
        </div>
      </div>
    </Panel>
  );
};

// -------- ChatPrompt --------
export const ChatPrompt = ({
  x = 80,
  y = 660,
  w = 920,
  h = 260,
  label = 'New chat',
  placeholder = 'Message...',
  text = '',
  pasteAt = 24,
  typeAt,
  cps = 1.6,
  sendAt = 70,
  enterAt = 0,
}) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const p = sp(enterAt, SOFT);
  const shownText =
    typeAt != null
      ? text.slice(0, Math.max(0, Math.floor((f - typeAt) * cps)))
      : f >= pasteAt
        ? text
        : '';
  const sent = sendAt != null && f >= sendAt;
  const cur = useCursor(f, { from: [w + 40, h + 40], to: [w - 64, h - 60], start: (sendAt || 70) - 18, arrive: (sendAt || 70) - 4, click: sendAt });

  return (
    <Panel x={x} y={y} w={w} h={h} style={{ transform: `translateY(${(1 - p) * 100}px)`, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ padding: '22px 28px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: F.mono, fontSize: 18, fontWeight: 700, color: C.muted, textTransform: 'uppercase' }}>{label}</div>
        <div style={{ fontFamily: F.sans, fontSize: 32, fontWeight: 700, color: shownText ? C.ink : C.muted, lineHeight: 1.3 }}>
          {shownText || placeholder}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            style={{
              padding: '12px 26px',
              borderRadius: 14,
              background: sent ? C.green : C.red,
              color: C.paper,
              fontFamily: F.mono,
              fontWeight: 700,
              fontSize: 22,
              border: `3px solid ${C.ink}`,
            }}
          >
            {sent ? 'SENT' : 'SEND'}
          </div>
        </div>
      </div>
      {sendAt != null && cur.visible && <Cursor x={cur.x} y={cur.y} press={cur.press} />}
    </Panel>
  );
};

// -------- Stamp --------
export const Stamp = ({ text = 'VERIFIED', x = 540, y = 1120, rot = -10, at = 30, tone = 'accent', size = 64 }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  if (f < at) return null;
  const p = sp(at, POP);
  const col = tone === 'ok' ? C.green : tone === 'ink' ? C.ink : C.red;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${2 - p})`,
        opacity: Math.min(1, p * 2),
        border: `8px solid ${col}`,
        borderRadius: 18,
        padding: '10px 28px',
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: size,
        color: col,
        letterSpacing: 2,
        background: 'rgba(255,253,249,0.92)',
        zIndex: 20,
      }}
    >
      {text}
    </div>
  );
};

// -------- RankPanel --------
export const RankPanel = ({ x = 70, y = 520, w = 940, title = 'RANKING', rows = [], dark = false, stagger = 8, enterAt = 0 }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const p = sp(enterAt, SOFT);
  const h = 110 + rows.length * 108;
  return (
    <Panel x={x} y={y} w={w} h={h} bg={dark ? C.darkCard : C.paper} style={{ transform: `translateY(${(1 - p) * 100}px)`, opacity: Math.min(1, p * 1.5) }}>
      <WinBar title={title} dark={dark} />
      <div style={{ padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {rows.map((r, idx) => {
          const rp = sp(enterAt + 8 + idx * stagger, SNAP);
          const col = r.tone === 'ok' ? C.green : r.tone === 'accent' ? C.red : dark ? C.paper : C.ink;
          return (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 18, opacity: rp, transform: `translateX(${(1 - rp) * 40}px)` }}>
              <div style={{ width: 76, fontFamily: F.head, fontWeight: 900, fontSize: 38, color: col }}>{r.score}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 26, color: dark ? C.paper : C.ink }}>{r.text}</div>
                <div style={{ height: 10, borderRadius: 6, background: dark ? C.darkLine : C.track, marginTop: 8, overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min(100, (r.score || 0) * rp)}%`, height: '100%', background: col }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};

// -------- PhonePost --------
export const PhonePost = ({ x = 190, y = 520, w = 700, h = 920, handle = '@creator', caption = '', cutAt = 125, enterAt = 0 }) => {
  const sp = useSp();
  const p = sp(enterAt, SOFT);
  const visible = caption.slice(0, cutAt);
  const cut = caption.slice(cutAt);
  return (
    <Panel x={x} y={y} w={w} h={h} style={{ transform: `translateY(${(1 - p) * 120}px)`, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ padding: '20px 26px', borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, background: C.red, border: `3px solid ${C.ink}` }} />
        <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 26, color: C.ink }}>{handle}</div>
      </div>
      <div style={{ height: 420, background: C.cream, borderBottom: `3px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.mono, fontSize: 24, color: C.muted }}>
        POST PREVIEW
      </div>
      <div style={{ padding: '24px 28px', fontFamily: F.sans, fontSize: 26, lineHeight: 1.45, color: C.ink }}>
        <span style={{ fontWeight: 800 }}>{handle} </span>
        <span>{visible}</span>
        {cut && <span style={{ color: C.muted, textDecoration: 'line-through', opacity: 0.55 }}>{cut}</span>}
      </div>
    </Panel>
  );
};

// -------- CheckRows --------
export const CheckRows = ({ x = 70, y = 540, w = 940, rows = [], at = 12, stagger = 8, gap = 18, dark = false }) => {
  const sp = useSp();
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap }}>
      {rows.map((r, idx) => {
        const p = sp(at + idx * stagger, SNAP);
        const ok = r.status === 'PASS' || r.status === 'OK';
        return (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '20px 26px',
              borderRadius: 18,
              background: dark ? C.darkCard : C.paper,
              border: `4px solid ${C.ink}`,
              boxShadow: `8px 8px 0 ${C.ink}`,
              transform: `translateY(${(1 - p) * 32}px)`,
              opacity: Math.min(1, p * 1.5),
            }}
          >
            <div>
              <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 28, color: dark ? C.paper : C.ink }}>{r.label}</div>
              {r.detail && <div style={{ fontFamily: F.mono, fontSize: 20, color: C.muted, marginTop: 4 }}>{r.detail}</div>}
            </div>
            <div
              style={{
                padding: '8px 18px',
                borderRadius: 12,
                background: ok ? C.green : C.red,
                color: C.paper,
                fontFamily: F.mono,
                fontWeight: 700,
                fontSize: 22,
              }}
            >
              {r.status}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// -------- WordSwap --------
export const WordSwap = ({ x = 70, y = 600, w = 940, tokens = [], dark = false }) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: 54,
        lineHeight: 1.35,
        color: dark ? C.paper : C.ink,
      }}
    >
      {tokens.map((tok, idx) => {
        if (typeof tok === 'string') return <span key={idx}>{tok} </span>;
        const active = f >= (tok.at || 0);
        if (tok.swap) {
          return (
            <span key={idx} style={{ display: 'inline-block', marginRight: 12 }}>
              <span style={{ textDecoration: active ? 'line-through' : 'none', opacity: active ? 0.35 : 1 }}>{tok.w}</span>
              {active && <span style={{ color: C.red, marginLeft: 10 }}>{tok.swap}</span>}
            </span>
          );
        }
        if (tok.cut) {
          return (
            <span key={idx} style={{ textDecoration: active ? 'line-through' : 'none', color: active ? C.red : 'inherit', opacity: active ? 0.45 : 1, marginRight: 12 }}>
              {tok.w}
            </span>
          );
        }
        return <span key={idx}>{tok.w} </span>;
      })}
    </div>
  );
};

// -------- SortTable --------
export const SortTable = ({ x = 60, y = 520, w = 960, title = 'TABLE', rows = [], sortAt = 40, dark = false }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const sorted = f >= sortAt;
  const list = sorted ? [...rows].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : rows;
  const h = 110 + list.length * 92;
  return (
    <Panel x={x} y={y} w={w} h={h} bg={dark ? C.darkCard : C.paper}>
      <WinBar title={title} dark={dark} />
      <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {list.map((r, idx) => (
          <div
            key={r.title || idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 20px',
              borderRadius: 14,
              background: idx === 0 && sorted ? 'rgba(228,81,31,0.12)' : 'transparent',
              border: `2px solid ${idx === 0 && sorted ? C.red : dark ? C.darkLine : C.track}`,
            }}
          >
            <div>
              <div style={{ fontFamily: F.head, fontWeight: 800, fontSize: 26, color: dark ? C.paper : C.ink }}>{r.title}</div>
              {r.sub && <div style={{ fontFamily: F.mono, fontSize: 18, color: C.muted }}>{r.sub}</div>}
            </div>
            <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 26, color: idx === 0 && sorted ? C.red : dark ? C.paper : C.ink }}>
              {r.right}
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
};

// -------- CompareCards --------
export const CompareCards = ({ x = 60, y = 1040, w = 960, cards = [], dark = false }) => {
  const sp = useSp();
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', gap: 22 }}>
      {cards.map((c, idx) => {
        const p = sp(10 + idx * 8, SOFT);
        return (
          <div
            key={idx}
            style={{
              flex: 1,
              padding: '26px 24px',
              borderRadius: 22,
              background: dark ? C.darkCard : C.paper,
              border: `4px solid ${C.ink}`,
              boxShadow: `10px 10px 0 ${C.ink}`,
              transform: `translateY(${(1 - p) * 60}px)`,
              opacity: Math.min(1, p * 1.5),
            }}
          >
            <div style={{ fontFamily: F.mono, fontSize: 20, fontWeight: 700, color: C.muted }}>{c.title}</div>
            <div style={{ fontFamily: F.head, fontWeight: 900, fontSize: 54, color: c.accent ? C.red : dark ? C.paper : C.ink, marginTop: 8 }}>{c.big}</div>
            {c.sub && <div style={{ fontFamily: F.sans, fontSize: 22, color: C.muted, marginTop: 6 }}>{c.sub}</div>}
          </div>
        );
      })}
    </div>
  );
};

// -------- CheckGrid --------
export const CheckGrid = ({ x = 70, y = 580, w = 940, items = [], at = 15, stagger = 6, dark = false }) => {
  const sp = useSp();
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
      {items.map((it, idx) => {
        const p = sp(at + idx * stagger, POP);
        return (
          <div
            key={idx}
            style={{
              padding: '22px 24px',
              borderRadius: 18,
              background: dark ? C.darkCard : C.paper,
              border: `4px solid ${C.ink}`,
              boxShadow: `8px 8px 0 ${C.ink}`,
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              transform: `scale(${0.85 + p * 0.15})`,
              opacity: Math.min(1, p * 1.5),
            }}
          >
            <div style={{ width: 42, height: 42, borderRadius: 21, background: it.ok ? C.green : C.red, color: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 24 }}>
              {it.ok ? '✓' : '✕'}
            </div>
            <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: dark ? C.paper : C.ink }}>{it.label}</div>
          </div>
        );
      })}
    </div>
  );
};

// -------- Coin --------
export const Coin = ({ x = 540, y = 1050, size = 180, at = 20, symbol = '?' }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const p = sp(at, POP);
  const spin = Math.cos(Math.max(0, f - at) * 0.25);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: '50%',
        background: C.red,
        border: `6px solid ${C.ink}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: F.head,
        fontWeight: 900,
        fontSize: size * 0.45,
        color: C.paper,
        transform: `scale(${p}) scaleX(${Math.max(0.18, Math.abs(spin))})`,
      }}
    >
      {symbol}
    </div>
  );
};

// -------- ProCon --------
export const ProCon = ({ x = 60, y = 560, w = 960, proTitle = 'PRO', conTitle = 'CON', pro = [], con = [], dark = false }) => {
  const sp = useSp();
  const p = sp(8, SOFT);
  const colStyle = {
    flex: 1,
    padding: 24,
    borderRadius: 22,
    background: dark ? C.darkCard : C.paper,
    border: `4px solid ${C.ink}`,
    boxShadow: `10px 10px 0 ${C.ink}`,
  };
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', gap: 22, opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px)` }}>
      <div style={colStyle}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: C.green, marginBottom: 14 }}>{proTitle}</div>
        {pro.map((t, idx) => <div key={idx} style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: dark ? C.paper : C.ink, marginBottom: 10 }}>+ {t}</div>)}
      </div>
      <div style={colStyle}>
        <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: C.red, marginBottom: 14 }}>{conTitle}</div>
        {con.map((t, idx) => <div key={idx} style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: dark ? C.paper : C.ink, marginBottom: 10 }}>- {t}</div>)}
      </div>
    </div>
  );
};

// -------- Timeline --------
export const Timeline = ({ x = 90, y = 560, w = 900, steps = [], at = 10, stagger = 18, dark = false }) => {
  const sp = useSp();
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {steps.map((s, idx) => {
        const p = sp(at + idx * stagger, SNAP);
        return (
          <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 24, opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 50}px)` }}>
            <div style={{ width: 58, height: 58, borderRadius: 29, background: C.red, border: `4px solid ${C.ink}`, color: C.paper, fontFamily: F.head, fontWeight: 900, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {idx + 1}
            </div>
            <div>
              <div style={{ fontFamily: F.head, fontWeight: 900, fontSize: 34, color: dark ? C.paper : C.ink }}>{s.label}</div>
              {s.detail && <div style={{ fontFamily: F.sans, fontSize: 24, color: C.muted, marginTop: 4 }}>{s.detail}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// -------- StatLockup --------
export const StatLockup = ({ value = 0, decimals = 0, prefix = '', suffix = '', label = '', source = '', at = 12, dur = 30, y = 660, size = 148, dark = false, accent = true }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const p = sp(at, SOFT);
  const v = interpolate(f, [at, at + dur], [0, value], CLAMP);
  const text = `${prefix}${v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
  return (
    <div style={{ position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 50}px)` }}>
      <div style={{ fontFamily: F.head, fontWeight: 900, fontSize: size, letterSpacing: -4, color: accent ? C.red : dark ? C.paper : C.ink, lineHeight: 1 }}>
        {text}
      </div>
      {label && <div style={{ fontFamily: F.sans, fontWeight: 700, fontSize: 34, color: dark ? C.paper : C.ink, marginTop: 18 }}>{label}</div>}
      {source && <div style={{ fontFamily: F.mono, fontSize: 20, color: C.muted, marginTop: 12 }}>{source}</div>}
    </div>
  );
};

// -------- BarChart --------
export const BarChart = ({ x = 70, y = 560, w = 940, title = 'COMPARISON', rows = [], at = 12, stagger = 8, dark = false }) => {
  const sp = useSp();
  const max = Math.max(1, ...rows.map((r) => r.value || 0));
  const h = 110 + rows.length * 104;
  return (
    <Panel x={x} y={y} w={w} h={h} bg={dark ? C.darkCard : C.paper}>
      <WinBar title={title} dark={dark} />
      <div style={{ padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {rows.map((r, idx) => {
          const p = sp(at + idx * stagger, SOFT);
          return (
            <div key={idx}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: F.sans, fontWeight: 700, fontSize: 24, color: dark ? C.paper : C.ink }}>
                <span>{r.label}</span>
                <span style={{ fontFamily: F.mono, color: r.hot ? C.red : dark ? C.paper : C.ink }}>{r.display ?? r.value}</span>
              </div>
              <div style={{ height: 26, borderRadius: 10, background: dark ? C.darkLine : C.track, marginTop: 8, overflow: 'hidden' }}>
                <div style={{ width: `${(r.value / max) * 100 * p}%`, height: '100%', background: r.hot ? C.red : dark ? C.paper : C.ink }} />
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
};

// -------- QuoteCard --------
export const QuoteCard = ({ quote = '', source = '', x = 70, y = 600, w = 940, h = 420, at = 10, dark = false }) => {
  const sp = useSp();
  const p = sp(at, SOFT);
  return (
    <Panel x={x} y={y} w={w} h={h} bg={dark ? C.darkCard : C.paper} style={{ transform: `translateY(${(1 - p) * 70}px)`, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ padding: '38px 42px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: F.serif, fontStyle: 'italic', fontSize: 56, lineHeight: 1.18, color: dark ? C.paper : C.ink }}>
          “{quote}”
        </div>
        {source && <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: C.red }}>— {source}</div>}
      </div>
    </Panel>
  );
};

// -------- Approval --------
export const Approval = ({ title = 'Approve?', sub = '', x = 90, y = 640, w = 900, h = 320, at = 10, clickAt = 48 }) => {
  const f = useCurrentFrame();
  const sp = useSp();
  const p = sp(at, SOFT);
  const done = f >= clickAt;
  const cur = useCursor(f, { from: [w + 40, h + 40], to: [w - 110, h - 66], start: clickAt - 18, arrive: clickAt - 4, click: clickAt });
  return (
    <Panel x={x} y={y} w={w} h={h} style={{ transform: `translateY(${(1 - p) * 80}px)`, opacity: Math.min(1, p * 1.5) }}>
      <div style={{ padding: '34px 36px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: F.head, fontWeight: 900, fontSize: 40, color: C.ink }}>{title}</div>
          {sub && <div style={{ fontFamily: F.sans, fontSize: 24, color: C.muted, marginTop: 8 }}>{sub}</div>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 16 }}>
          <div style={{ padding: '14px 28px', borderRadius: 14, border: `3px solid ${C.ink}`, fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: C.ink }}>Cancel</div>
          <div style={{ padding: '14px 28px', borderRadius: 14, border: `3px solid ${C.ink}`, background: done ? C.green : C.red, fontFamily: F.mono, fontWeight: 700, fontSize: 22, color: C.paper }}>
            {done ? 'Approved ✓' : 'Approve'}
          </div>
        </div>
      </div>
      {cur.visible && <Cursor x={cur.x} y={cur.y} press={cur.press} />}
    </Panel>
  );
};

// -------- ChipCloud --------
export const ChipCloud = ({ items = [], x = 80, y = 1040, w = 920, at = 20, stagger = 4, highlight = [] }) => {
  const sp = useSp();
  const hi = Array.isArray(highlight) ? highlight : [highlight];
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
      {items.map((label, idx) => {
        const p = sp(at + idx * stagger, POP);
        const hot = hi.includes(label) || hi.includes(idx);
        return (
          <div
            key={idx}
            style={{
              padding: '12px 22px',
              borderRadius: 999,
              background: hot ? C.red : C.paper,
              color: hot ? C.paper : C.ink,
              border: `3px solid ${C.ink}`,
              fontFamily: F.mono,
              fontWeight: 700,
              fontSize: 22,
              transform: `scale(${0.6 + p * 0.4})`,
              opacity: Math.min(1, p * 1.6),
            }}
          >
            {label}
          </div>
        );
      })}
    </div>
  );
};
