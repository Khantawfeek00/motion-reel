// Visual catalog of every component (composition id "Showcase").
// Render stills of it to see what each block looks like before choosing one.
// Content here is placeholder; never ship it.
import React from 'react';
import {AbsoluteFill, Series} from 'remotion';
import {C, Bg, Header, Caption, Stage, toneOf} from './lib.jsx';
import {
  Tags, Terminal, TickRow, DealCards, RankPanel, Stamp, PhonePost,
  CheckRows, Redline, ScorePanel, SortTable, CompareCards, ProCon, Coin, Timeline,
  StatLockup, BarChart, QuoteCard, Approval, ChatPrompt, ChipCloud,
} from './components.jsx';
import {Presenter} from './character.jsx';

const Frame = ({dur, tone, name, caption, children}) => (
  <>
    <Header left={`// showcase — ${name}`} right="" tone={tone} />
    <Caption tone={tone} phrases={[{t: 0, text: caption}]} />
    <Stage dur={dur}>{children}</Stage>
  </>
);

const S = {
  tags: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Tags" caption="Attributes as *stickers.*">
      <Tags items={[
        {t: 'FREE', x: 150, y: 560, rot: -8, tone: 'accent', size: 150},
        {t: 'MIT', x: 690, y: 610, rot: 7, size: 96},
        {t: 'NO SIGNUP', x: 150, y: 860, rot: 4, tone: 'ink'},
        {t: '5 MINUTES', x: 330, y: 1070, rot: -5},
      ]} />
    </Frame>
  ),
  terminal: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Terminal + TickRow + DealCards" caption="A command in, options out.">
      <Terminal command="/make-reel bees" status={[{from: 34, text: 'picking 3 of 20 angles', dots: true}, {from: 78, text: '3 angles written', ok: true}]} />
      <TickRow count={20} picked={[{index: 2, at: 50}, {index: 7, at: 60}, {index: 15, at: 70}]} left="20 angles" right="3 picked" rightAt={70} />
      <DealCards cards={[{tag: '#3 MYTH', text: 'Bees do not see red the way we do.'}, {tag: '#8 HOW IT WORKS', text: 'A waggle dance encodes direction.'}, {tag: '#16 NUMBER', text: 'One sourced number goes here.'}]} />
    </Frame>
  ),
  rank: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="RankPanel + Stamp" caption="Scores that *count up.*">
      <RankPanel
        dark
        title="RANKING"
        meta="tool.py"
        focusIndex={3}
        focusAt={80}
        rows={[
          {score: 85.6, verdict: 'STRONG', text: 'First option text goes here', note: 'weakest: X'},
          {score: 81.4, verdict: 'STRONG', text: 'Second option text'},
          {score: 54.4, verdict: 'OK', tone: 'mid', text: 'Third option text'},
          {score: 9.6, verdict: 'WEAK', tone: 'bad', text: 'The bad option', note: 'weakest: Y'},
        ]}
      />
      <Stamp text="DEALBREAKER" x={430} y={1080} at={96} />
    </Frame>
  ),
  phone: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="PhonePost + CheckRows" caption="A post, cut where the feed *cuts.*">
      <PhonePost
        mediaBig="$18,000"
        mediaSub="placeholder"
        caption="This caption types out and gets cut at the character limit so you can see exactly what the feed hides behind more."
        limit={90}
        cutAt={92}
        counter
        scaleTo={0.8}
        scaleAt={100}
        typeTo={80}
      />
      <CheckRows
        y={1300}
        at={110}
        rows={[
          ['PASS', 'LENGTH', '120 / 2200'],
          ['WARN', 'FIRST LINE', 'cut mid-thought'],
          ['PASS', 'ONE ASK', 'comment a keyword'],
        ]}
      />
    </Frame>
  ),
  redline: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Redline + ScorePanel" caption="Edits you can *see.*">
      <Redline
        dark
        meta="--report"
        dimAt={70}
        counters={[{label: 'swaps', kind: 'swap'}, {label: 'hidden', kind: 'reveal'}]}
        segments={[
          'The plan',
          {swap: [' — ', ', '], at: 40},
          'honestly',
          {del: ' basically', at: 52},
          ' works',
          {reveal: 'ZWSP', show: 30, gone: 60},
          '. Ship it',
          {add: ' today', at: 64},
          '.',
        ]}
      />
      <ScorePanel dark title="SCORE" meta="5 checks" from={32.5} to={79.7} enterAt={70} changeAt={100} />
    </Frame>
  ),
  sort: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="SortTable + CompareCards" caption="Same data, *different* order.">
      <SortTable
        title="LIST"
        labelA="raw"
        labelB="relative"
        columns={['relative', 'item', 'raw']}
        sortAt={50}
        dimAt={90}
        rows={[
          {lead: '60.0x', title: 'Item A', sub: 'detail line', right: '180,000', orderA: 2, orderB: 0},
          {lead: '37.5x', title: 'Item B', sub: 'detail line', right: '412,000', orderA: 1, orderB: 1},
          {lead: '1.3x', title: 'Item C', sub: 'detail line', right: '1,200,000', orderA: 0, orderB: 2},
        ]}
      />
      <CompareCards
        at={92}
        dimColdAt={115}
        cards={[
          {title: '@big', sub: '2,000,000 followers', big: '400K', bigLabel: 'views', verdict: 'a quiet day'},
          {title: '@small', sub: '4,000 followers', big: '400K', bigLabel: 'views', verdict: 'found something', hot: true},
        ]}
      />
    </Frame>
  ),
  procon: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="ProCon + Coin" caption="What it does. What it *doesn't.*">
      <ProCon
        at={10}
        rows={[
          {ok: true, title: 'Catches bad hooks', note: 'measured claim + source'},
          {ok: false, title: 'Picks winners', note: 'honest limitation'},
        ]}
      />
      <Coin at={70} />
    </Frame>
  ),
  timeline: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Timeline" caption="Four steps, *in order.*">
      <Timeline
        steps={[
          {label: 'Find', detail: 'scouts leave the hive'},
          {label: 'Dance', detail: 'angle = direction'},
          {label: 'Recruit', detail: 'others follow'},
          {label: 'Return', detail: 'loop repeats'},
        ]}
      />
    </Frame>
  ),
  stat: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="StatLockup" caption="One number, *sourced.*">
      <StatLockup value={1234567} label="label for the number" source="source: name of report, 2026" y={700} size={170} dark={tone === 'dark'} />
    </Frame>
  ),
  bars: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="BarChart" caption="Compare a few *values.*">
      <BarChart
        title="VALUES"
        meta="source, year"
        rows={[
          {label: 'Option A', value: 72, display: '72%'},
          {label: 'Option B', value: 41, display: '41%'},
          {label: 'Option C', value: 88, display: '88%', hot: true},
          {label: 'Option D', value: 19, display: '19%'},
        ]}
      />
    </Frame>
  ),
  quote: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="QuoteCard" caption="Short quotes, *attributed.*">
      <QuoteCard quote="Keep quotes under fifteen words, always with a source." source="Speaker name, outlet, year" />
    </Frame>
  ),
  approval: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Approval" caption="A decision, *clicked.*">
      <Approval title="Publish this?" sub="you stay in control" at={10} clickAt={60} />
    </Frame>
  ),
  presenter: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Presenter (Remi)" caption="Same face, *new* pose.">
      <Presenter
        enterAt={0}
        beats={[
          {t: 0, expression: 'smile', hands: 'wave'},
          {t: 30, expression: 'neutral', hands: 'point-up'},
          {t: 60, expression: 'thinking', hands: 'chin'},
          {t: 90, expression: 'grin', hands: 'thumbs-up'},
          {t: 120, expression: 'skeptical', hands: 'shrug'},
        ]}
      />
    </Frame>
  ),
  chat: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="ChatPrompt + ChipCloud" caption="Paste it into *Claude.*">
      <ChatPrompt link="github.com/owner/repo" text="Install this skill, then try it." pasteAt={20} sendAt={80} />
      <ChipCloud items={['/one', '/two', '/three', '/four', '/five', '/six', '/seven']} at={90} highlight="/one" />
    </Frame>
  ),
};

const LIST = [
  ['tags', 'cream'], ['terminal', 'dark'], ['rank', 'dark'],
  ['phone', 'cream'], ['redline', 'dark'], ['sort', 'cream'], ['procon', 'dark'],
  ['timeline', 'cream'], ['stat', 'cream'], ['bars', 'cream'], ['quote', 'dark'],
  ['approval', 'cream'], ['presenter', 'dark'], ['chat', 'red'],
];

export const SHOW_DURS = LIST.map(() => 150);
export const SHOW_TOTAL = SHOW_DURS.reduce((a, b) => a + b, 0);

export const Showcase = () => (
  <AbsoluteFill style={{background: C.cream, overflow: 'hidden'}}>
    <Series>
      {LIST.map(([k, bg], i) => {
        const Comp = S[k];
        return (
          <Series.Sequence key={k} durationInFrames={150}>
            <Bg kind={bg} />
            <Comp dur={150} tone={toneOf(bg)} />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
