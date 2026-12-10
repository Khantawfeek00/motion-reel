import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import { C, Stage, Header, Caption, toneOf } from './lib.jsx';
import {
  CardFan, Terminal, ChatPrompt, Stamp, RankPanel, PhonePost, CheckRows, WordSwap,
  SortTable, CompareCards, CheckGrid, Coin, ProCon, Timeline, StatLockup, BarChart,
  QuoteCard, Approval, ChipCloud,
} from './components.jsx';
import { Presenter } from './character.jsx';

const Frame = ({ dur, tone, name, caption, children }) => (
  <Stage dur={dur} tone={tone}>
    <Header left="CATALOG" right={name} tone={tone} />
    <Caption tone={tone} beats={[{ t: 0, text: caption }]} />
    {children}
  </Stage>
);

const ITEMS = [
  ['fan', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="CardFan" caption="Attributes or options as cards.">
      <CardFan items={['Research', 'Script', 'Motion', 'Render']} highlight={2} />
    </Frame>
  )],
  ['terminal', 'dark', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="Terminal" caption="A command typing and returning output.">
      <Terminal cmd="node tools/render.mjs" lines={[{ t: 30, text: 'Rendering chunk 1/6...', tone: 'muted' }, { t: 55, text: 'ALL_CHUNKS_DONE', tone: 'ok', bold: true }]} />
    </Frame>
  )],
  ['rank', 'dark', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="RankPanel + Stamp" caption="Scored options with a verdict.">
      <RankPanel dark title="HOOK SCORES" rows={[{ score: 94, text: 'Concrete first line', tone: 'ok' }, { score: 62, text: 'Generic intro', tone: 'accent' }]} />
      <Stamp text="WINNER" at={45} />
    </Frame>
  )],
  ['phone', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="PhonePost" caption="A social post with a caption cut-off.">
      <PhonePost handle="@motionreel" caption="Hook viewers in the first two lines before the fold hides everything else behind the more button." cutAt={62} />
    </Frame>
  )],
  ['rows', 'dark', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="CheckRows" caption="Verification checks with PASS/FAIL badges.">
      <CheckRows dark rows={[{ label: 'Sources verified', detail: 'research.md', status: 'PASS' }, { label: 'No invented stats', detail: 'audit', status: 'PASS' }]} />
    </Frame>
  )],
  ['swap', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="WordSwap" caption="Redline edits directly on copy.">
      <WordSwap tokens={['Write', { w: 'fluffy', swap: 'concrete', at: 30 }, 'captions', { w: 'always', cut: true, at: 50 }]} />
    </Frame>
  )],
  ['table', 'dark', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="SortTable + CompareCards" caption="Live sorting and summary cards.">
      <SortTable dark title="METRICS" rows={[{ title: 'Item A', sub: 'detail', right: '180,000', order: 2 }, { title: 'Item B', sub: 'detail', right: '420,000', order: 1 }]} />
      <CompareCards dark cards={[{ title: 'BEFORE', big: '2.1K' }, { title: 'AFTER', big: '48K', accent: true }]} />
    </Frame>
  )],
  ['timeline', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="Timeline" caption="Four steps, in order.">
      <Timeline steps={[{ label: 'Research', detail: 'verify primary sources' }, { label: 'Storyboard', detail: 'one visual per scene' }, { label: 'Render', detail: 'chunked MP4' }]} />
    </Frame>
  )],
  ['stat', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="StatLockup" caption="One number, sourced.">
      <StatLockup value={1650} label="Frames in a 55 s reel" source="30 fps @ 1080x1920" />
    </Frame>
  )],
  ['bars', 'dark', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="BarChart" caption="Compare a few values.">
      <BarChart dark rows={[{ label: 'Option A', value: 42 }, { label: 'Option B', value: 88, hot: true }]} />
    </Frame>
  )],
  ['quote', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="QuoteCard" caption="Short quotes, attributed.">
      <QuoteCard quote="Keep quotes under fifteen words, always with a source." source="Speaker name, outlet, year" />
    </Frame>
  )],
  ['approval', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="Approval" caption="A decision, actuated.">
      <Approval title="Publish this?" sub="You stay in control" />
    </Frame>
  )],
  ['presenter', 'cream', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="Presenter" caption="Same face, next beat.">
      <Presenter beats={[{ t: 0, expression: 'smile', pose: 'idle', hands: 'wave' }, { t: 45, expression: 'thinking', pose: 'lean', hands: 'chin' }]} />
    </Frame>
  )],
  ['chat', 'red', ({ dur, tone }) => (
    <Frame dur={dur} tone={tone} name="ChatPrompt + ChipCloud" caption="Paste it into chat.">
      <ChatPrompt label="Claude" text="Make a reel about how bees navigate." pasteAt={20} sendAt={80} />
      <ChipCloud items={['research', 'storyboard', 'render', 'deliver']} highlight={['render']} />
    </Frame>
  )],
];

export const SHOW_DURS = ITEMS.map(() => 110);
export const SHOW_TOTAL = SHOW_DURS.reduce((a, b) => a + b, 0);

export const Showcase = () => (
  <AbsoluteFill style={{ background: C.cream, overflow: 'hidden' }}>
    <Series>
      {ITEMS.map(([key, bgName, Comp], idx) => (
        <Series.Sequence key={key} durationInFrames={SHOW_DURS[idx]}>
          <Comp dur={SHOW_DURS[idx]} tone={toneOf(bgName)} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
