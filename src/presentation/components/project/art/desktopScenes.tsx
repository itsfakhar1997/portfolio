import { Avatar, Bars, Floating, Line, Panel, Ring, Text, Trend, Window } from './primitives';

const Stats = ({ labels }: { labels: string[] }) => (
  <>
    {labels.map((label, i) => (
      <g key={label}>
        <Panel x={142 + i * 136} y={54} w={126} h={66} />
        <Text x={154 + i * 136} y={76} size={10} tone="muted">{label}</Text>
        <rect className={i === 0 ? 'a-accent' : 'a-lineStrong'} x={154 + i * 136} y={90} width={[66, 44, 54][i]} height="13" rx="4" />
      </g>
    ))}
  </>
);

const Rows = ({ y, people, status }: { y: number; people: string[]; status: string }) => (
  <>
    {people.map((initials, i) => (
      <g key={initials}>
        <Panel x={142} y={y + i * 36} w={398} h={30} r={8} tone="soft" />
        <Avatar x={162} y={y + 15 + i * 36} r={9} label={initials} />
        <Line x={182} y={y + 12 + i * 36} w={86 - i * 9} strong />
        <Line x={310} y={y + 12 + i * 36} w={60} />
        <Panel x={466} y={y + 6 + i * 36} w={62} h={18} r={9} tone="tint" />
        <Text x={497} y={y + 19 + i * 36} size={9} tone="accentText" anchor="middle">{status}</Text>
      </g>
    ))}
  </>
);

export const HrScene = () => (
  <>
    <Window title="Talent Tree — People" nav={['Overview', 'Employees', 'Attendance', 'Leave', 'Payroll']} active={1}>
      <Stats labels={['Headcount', 'On leave', 'Open roles']} />
      <Panel x={142} y={130} w={250} h={150} />
      <Text x={156} y={152}>Attendance</Text>
      <Bars x={160} y={162} h={102} values={[52, 70, 62, 84, 58, 92, 74]} gap={32} />
      <Panel x={402} y={130} w={138} h={150} />
      <Text x={416} y={152}>Team mix</Text>
      <Ring x={471} y={214} r={40} value={72} width={11} />
      <Rows y={290} people={['AK', 'SM', 'RT']} status="Active" />
    </Window>
    <Floating x={424} y={22} w={182} h={62}>
      <Avatar x={30} y={31} r={15} label="HN" />
      <Text x={54} y={28}>Leave request</Text>
      <Text x={54} y={44} size={10} tone="accentText">Ready to approve</Text>
    </Floating>
  </>
);

export const ConstructionScene = () => (
  <>
    <Window title="ConstructIQ — Site operations" nav={['Dashboard', 'Daily logs', 'Crews', 'Timesheets', 'Reports']}>
      <Stats labels={['Active sites', 'Crew on site', 'Open logs']} />
      <Panel x={142} y={130} w={398} h={150} />
      <Text x={156} y={152}>Schedule</Text>
      {['Foundation', 'Framing', 'Electrical', 'Finishing'].map((task, i) => (
        <g key={task}>
          <Text x={156} y={180 + i * 28} size={10} tone="muted">{task}</Text>
          <Panel x={228} y={170 + i * 28} w={298} h={13} r={6} tone="soft" />
          <rect className={`a-grow-x ${i === 1 ? 'a-accent' : 'a-tint'}`} x={228 + i * 48} y={170 + i * 28} width={[130, 150, 120, 100][i]} height="13" rx="6" style={{ animationDelay: `${i * 160}ms` }} />
        </g>
      ))}
      <Rows y={290} people={['MJ', 'DL', 'KP']} status="On site" />
    </Window>
    <Floating x={430} y={330} w={178} h={74}>
      <circle className="a-accent a-pulse" cx="24" cy="26" r="6" />
      <Text x={40} y={30}>Field check-in</Text>
      <Text x={18} y={56} size={10} tone="muted">Daily log submitted</Text>
    </Floating>
  </>
);

export const SalesScene = () => (
  <>
    <Window title="optIVIO — Sales performance" nav={['Overview', 'Leads', 'Territories', 'Teams', 'Reports']}>
      <Stats labels={['Pipeline', 'Visits', 'Closed']} />
      <Panel x={142} y={130} w={398} h={156} />
      <Text x={156} y={152}>Revenue trend</Text>
      <Trend d="M158 258C190 250 200 220 232 228S284 252 314 214S368 224 398 196S458 204 484 172S514 168 524 160" area="M158 258C190 250 200 220 232 228S284 252 314 214S368 224 398 196S458 204 484 172S514 168 524 160V272H158Z" />
      <Rows y={296} people={['JB', 'AN', 'CW']} status="Won" />
    </Window>
    <Floating x={438} y={24} w={166} h={104} slow>
      <Text x={16} y={24}>Target</Text>
      <Ring x={83} y={64} r={27} value={78} width={8} />
    </Floating>
  </>
);

export const OpsScene = () => (
  <>
    <Window title="Golden Ops — Control centre" nav={['Overview', 'Workflows', 'Requests', 'Admin', 'Settings']} active={1}>
      {['Queued', 'In progress', 'Done'].map((column, i) => (
        <g key={column}>
          <Panel x={142 + i * 136} y={54} w={126} h={250} tone="soft" />
          <Text x={154 + i * 136} y={76}>{column}</Text>
          {Array.from({ length: [3, 2, 3][i] }, (_, j) => (
            <g key={j}>
              <Panel x={150 + i * 136} y={88 + j * 68} w={110} h={58} r={10} />
              <rect className={i === 1 ? 'a-accent' : 'a-tint'} x={160 + i * 136} y={98 + j * 68} width="30" height="6" rx="3" />
              <Line x={160 + i * 136} y={112 + j * 68} w={82 - j * 12} strong />
              <Avatar x={245 + i * 136} y={133 + j * 68} r={7} label={'ABC'[j]} />
            </g>
          ))}
        </g>
      ))}
      <Panel x={142} y={314} w={398} h={92} />
      <Text x={156} y={336}>Throughput</Text>
      <Bars x={250} y={328} h={64} values={[40, 58, 46, 72, 60, 88, 66, 94, 78]} />
    </Window>
  </>
);

export const ProductionScene = () => (
  <>
    <Window title="SHL London — Production schedule" nav={['Schedule', 'Shoots', 'Crew', 'Call sheets', 'Reports']}>
      <Text x={142} y={68}>This week</Text>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
        <g key={day}>
          <Text x={180 + i * 78} y={96} size={10} tone="muted" anchor="middle">{day}</Text>
          <Panel x={144 + i * 78} y={106} w={72} h={206} r={10} tone="soft" />
          <rect className={`a-grow ${i === 2 ? 'a-accent' : 'a-tint'}`} x={149 + i * 78} y={[116, 168, 130, 214, 150][i]} width="62" height={[78, 100, 140, 62, 92][i]} rx="8" style={{ animationDelay: `${i * 120}ms` }} />
        </g>
      ))}
      <Rows y={324} people={['EM', 'OL']} status="Confirmed" />
    </Window>
    <Floating x={420} y={20} w={186} h={64}>
      <path className="a-accent" d="M20 22l22 12-22 12z" />
      <Text x={56} y={30}>Studio call sheet</Text>
      <Text x={56} y={46} size={10} tone="muted">Shared with crew</Text>
    </Floating>
  </>
);

export const VendingScene = () => (
  <>
    <Window title="Smart Vend — Machines" nav={['Dashboard', 'Machines', 'Inventory', 'Refills', 'Analytics']} active={2}>
      <Stats labels={['Online', 'Low stock', 'Sales today']} />
      <Panel x={142} y={130} w={210} h={276} />
      <Text x={156} y={152}>Slot inventory</Text>
      {Array.from({ length: 16 }, (_, i) => {
        const x = 156 + (i % 4) * 47;
        const y = 166 + Math.floor(i / 4) * 58;
        const level = [90, 60, 22, 75, 48, 84, 66, 18, 95, 40, 70, 55, 30, 80, 62, 88][i];
        return (
          <g key={i}>
            <Panel x={x} y={y} w={40} h={50} r={8} tone="soft" />
            <rect className={`a-grow ${level < 35 ? 'a-accent' : 'a-tint'}`} x={x + 4} y={y + 46 - level * 0.42} width="32" height={level * 0.42} rx="5" style={{ animationDelay: `${i * 50}ms` }} />
          </g>
        );
      })}
      <Panel x={362} y={130} w={178} h={130} />
      <Text x={376} y={152}>Sales</Text>
      <Trend d="M376 236L402 212L428 224L456 186L484 200L526 166" />
      <Panel x={362} y={270} w={178} h={136} />
      <Text x={376} y={292}>Stock health</Text>
      <Ring x={451} y={350} r={36} value={68} width={10} />
    </Window>
    <Floating x={432} y={24} w={174} h={60}>
      <circle className="a-accent a-pulse" cx="24" cy="30" r="6" />
      <Text x={40} y={27}>IoT status</Text>
      <Text x={40} y={43} size={10} tone="muted">Machine connected</Text>
    </Floating>
  </>
);

export const SaasScene = () => (
  <>
    <Window title="Tecaudex — Platform" nav={['Home', 'Projects', 'Components', 'Clients', 'Settings']} active={2}>
      <Text x={142} y={70} size={14}>Design system</Text>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} className={i < 2 ? 'a-accent' : 'a-tint'} cx={156 + i * 34} cy={102} r="13" opacity={1 - i * 0.14} />)}
      <Panel x={142} y={130} w={194} h={128} />
      <Text x={156} y={152} size={10} tone="muted">Buttons</Text>
      <Panel x={156} y={164} w={90} h={28} r={14} tone="accent" />
      <Text x={201} y={182} size={10} tone="ink" anchor="middle">Primary</Text>
      <Panel x={156} y={206} w={90} h={28} r={14} tone="tint" />
      <Text x={201} y={224} size={10} tone="accentText" anchor="middle">Secondary</Text>
      <Panel x={346} y={130} w={194} h={128} />
      <Text x={360} y={152} size={10} tone="muted">Type scale</Text>
      <Text x={360} y={196} size={34}>Aa</Text>
      <Line x={420} y={176} w={96} strong /><Line x={420} y={190} w={70} />
      <Line x={360} y={218} w={156} /><Line x={360} y={234} w={120} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Panel x={142 + i * 136} y={268} w={126} h={138} />
          <Panel x={152 + i * 136} y={278} w={106} h={68} r={9} tone="tint" />
          <Line x={152 + i * 136} y={360} w={80} strong /><Line x={152 + i * 136} y={376} w={56} />
        </g>
      ))}
    </Window>
  </>
);
