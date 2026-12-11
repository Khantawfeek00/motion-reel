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
      <Tags items={['FREE', 'MIT', 'NO SIGNUP', '5 MINUTES']} />
    </Frame>
  ),
  terminal: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Terminal + TickRow + DealCards" caption="A command in, options out.">
      <Terminal command="/make-reel bees" status={[{t: 25, text: 'researching topic...'}, {t: 55, text: 'ready'}]} />
      <TickRow items={['Research', 'Script', 'Motion', 'Render']} at={70} />
      <DealCards cards={[{title: 'OPTION A', sub: 'fast setup'}, {title: 'OPTION B', sub: 'full custom'}]} at={95} />
    </Frame>
  ),
  rank: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="RankPanel + Stamp" caption="Scores that *count up.*">
      <RankPanel
        title="RANKING"
        meta="tool.py"
        focusIndex={3}
        focusAt={80}
        rows={[
          {score: 85.6, label: 'STRONG', tone: 'good', note: 'Primary source verified'},
          {score: 81.4, label: 'STRONG', tone: 'good', note: 'Concrete visual beat'},
          {score: 54.4, label: 'OK', tone: 'mid', note: 'Needs sharper hook'},
          {score: 9.6, label: 'WEAK', tone: 'bad', note: 'Unverified claim'},
        ]}
      />
      <Stamp text="DEALBREAKER" x={430} y={1080} at={96} />
    </Frame>
  ),
  phone: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="PhonePost + CheckRows" caption="A post, cut where the feed *cuts.*">
      <PhonePost
        mediaBig="$18,000"
        mediaSub="reported cost"
        caption="Hook viewers in the first two lines before the feed truncates the rest of your post behind a read more toggle."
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
          ['PASS', 'SOURCE', 'verified'],
        ]}
      />
    </Frame>
  ),
  redline: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="Redline + ScorePanel" caption="Edits you can *see.*">
      <Redline
        meta="— report"
        dimAt={70}
        counters={[{label: 'CLAIMS', value: 4}, {label: 'EDITS', value: 2}]}
        segments={[
          {text: 'Keep '},
          {text: 'vague', strike: true, swap: 'concrete', at: 30},
          {text: ' numbers '},
          {text: 'always', strike: true, at: 50},
          {text: ' sourced.'},
        ]}
      />
      <ScorePanel from={32.5} to={79.7} enterAt={70} changeAt={100} />
    </Frame>
  ),
  sort: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="SortTable + CompareCards" caption="Same data, *different* order.">
      <SortTable
        columns={['ITEM', 'METRIC']}
        sortAt={50}
        dimAt={90}
        rows={[
          {lead: 'Option A', value: '180K', orderA: 0, orderB: 1},
          {lead: 'Option B', value: '420K', orderA: 1, orderB: 0},
        ]}
      />
      <CompareCards
        at={92}
        dimColdAt={115}
        cards={[
          {title: 'BEFORE', big: '2.1K', verdict: 'COLD'},
          {title: 'AFTER', big: '48K', hot: true, verdict: 'HOT'},
        ]}
      />
    </Frame>
  ),
  procon: ({dur, tone}) => (
    <Frame dur={dur} tone={tone} name="ProCon + Coin" caption="What it does. What it *doesn't.*">
      <ProCon
        at={10}
        pro={['Concrete visual beats', 'Sourced claims only']}
        con={['No floating text', 'No invented numbers']}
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
          {label: 'Row A', value: 72, display: '72%'},
          {label: 'Row B', value: 41, display: '41%'},
          {label: 'Row C', value: 88, display: '88%', hot: true},
          {label: 'Row D', value: 19, display: '19%'},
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
      <ChatPrompt link="github.com/owner/repo" text="Install this skill, then try it." />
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
      {LIST.map(([key, bg]) => {
        const Comp = S[key];
        return (
          <Series.Sequence key={key} durationInFrames={150}>
            <Bg kind={bg} />
            <Comp dur={150} tone={toneOf(bg)} />
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
