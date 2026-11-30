import { Avatar, Bars, Floating, Line, Panel, Phone, Ring, Text, Trend } from './primitives';

const Header = ({ hello, title }: { hello: string; title: string }) => (
  <>
    <Text x={18} y={52} size={10} tone="muted">{hello}</Text>
    <Text x={18} y={72} size={16}>{title}</Text>
    <Avatar x={156} y={60} r={14} label="FA" />
  </>
);

const List = ({ y, items }: { y: number; items: string[] }) => (
  <>
    {items.map((item, i) => (
      <g key={item}>
        <Panel x={16} y={y + i * 46} w={156} h={38} r={11} />
        <Panel x={24} y={y + 7 + i * 46} w={24} h={24} r={7} tone="tint" />
        <Text x={58} y={y + 18 + i * 46} size={10}>{item}</Text>
        <Line x={58} y={y + 25 + i * 46} w={60 - i * 8} />
      </g>
    ))}
  </>
);

const Cta = ({ label }: { label: string }) => (
  <>
    <Panel x={18} y={336} w={152} h={34} r={17} tone="accent" />
    <Text x={94} y={357} size={11} tone="ink" anchor="middle">{label}</Text>
  </>
);

export const FitnessScene = () => (
  <>
    <Phone x={112} y={46}>
      <Header hello="Good morning" title="Today’s lift" />
      <Panel x={16} y={90} w={156} h={142} r={18} tone="soft" />
      <Ring x={94} y={161} r={46} value={74} width={12} />
      <Text x={94} y={166} size={13} anchor="middle">Strength</Text>
      <List y={244} items={['Bench press', 'Deadlift']} />
      <Cta label="Start workout" />
    </Phone>
    <Phone x={340} y={92}>
      <Header hello="Progress" title="This week" />
      <Panel x={16} y={90} w={156} h={120} r={16} />
      <Bars x={28} y={104} h={92} values={[44, 70, 52, 88, 64, 96, 58]} gap={20} w={12} />
      <List y={222} items={['Squat', 'Overhead press', 'Pull-ups']} />
    </Phone>
    <Floating x={452} y={36} w={150} h={58}>
      <circle className="a-accent a-pulse" cx="24" cy="29" r="7" />
      <Text x={42} y={26}>New record</Text>
      <Text x={42} y={42} size={10} tone="muted">Keep it going</Text>
    </Floating>
  </>
);

export const WellnessScene = () => (
  <>
    <Phone x={112} y={46}>
      <Header hello="Take a breath" title="Your calm" />
      <g className="a-breathe">
        <circle className="a-tint" cx="94" cy="180" r="70" opacity="0.45" />
        <circle className="a-tint" cx="94" cy="180" r="50" />
        <circle className="a-accent" cx="94" cy="180" r="30" />
      </g>
      <Text x={94} y={278} size={13} anchor="middle">Breathe in</Text>
      <Line x={48} y={294} w={92} />
      <Cta label="Begin session" />
    </Phone>
    <Phone x={340} y={92}>
      <Header hello="For you" title="Journey" />
      <Panel x={16} y={90} w={156} h={104} r={16} tone="soft" />
      <Trend d="M26 166C46 120 62 186 84 150S122 112 140 146S156 150 162 130" />
      <List y={208} items={['Morning focus', 'Gratitude', 'Sleep story']} />
    </Phone>
    <Floating x={448} y={34} w={154} h={58}>
      <Text x={18} y={26}>Mood check-in</Text>
      <Text x={18} y={43} size={10} tone="accentText">Feeling steady</Text>
    </Floating>
  </>
);
