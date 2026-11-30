import type { CSSProperties } from 'react';

const delay = (n: number) => ({ '--n': n }) as CSSProperties;

/** Research board: a sweep that uncovers findings. */
const Discover = () => (
  <>
    <div className="pv-radar"><i /><i /><i /><b /></div>
    {['Business goals', 'User needs', 'Pain points'].map((note, n) => (
      <span key={note} className={`pv-note pv-note--${n + 1}`} style={delay(n)}>{note}</span>
    ))}
  </>
);

/** Site map drawing itself. */
const Define = () => (
  <svg viewBox="0 0 400 300">
    {['M200 62V104H80V138', 'M200 62V138', 'M200 104H320V138', 'M80 178V224', 'M200 178V224', 'M320 178V224'].map((d, n) => (
      <path key={d} className="pv-link" d={d} pathLength={1} style={delay(n)} />
    ))}
    {[
      [140, 22, 'Home'], [24, 138, 'Browse'], [144, 138, 'Task'], [264, 138, 'Account'],
      [24, 224, 'Search'], [144, 224, 'Confirm'], [264, 224, 'Settings'],
    ].map(([x, y, label], n) => (
      <g key={label} className="pv-node" style={delay(n)}>
        <rect x={x as number} y={y as number} width="112" height="40" rx="10" />
        <text x={(x as number) + 56} y={(y as number) + 25}>{label}</text>
      </g>
    ))}
  </svg>
);

/** A wireframe that turns into the finished interface. */
const Design = () => (
  <div className="pv-screen">
    <div className="pv-screen__bar"><i /><i /><i /><span>Wireframe → UI</span></div>
    <div className="pv-screen__body">
      <b className="pv-block pv-block--hero" style={delay(0)} />
      <b className="pv-block" style={delay(1)} />
      <b className="pv-block" style={delay(2)} />
      <b className="pv-block" style={delay(3)} />
      <b className="pv-block pv-block--wide" style={delay(4)} />
      <b className="pv-block pv-block--button" style={delay(5)} />
    </div>
  </div>
);

/** Checklist ticking through to release. */
const Deliver = () => (
  <div className="pv-checks">
    {['Prototype tested', 'Feedback applied', 'Handoff to developers', 'Ready to ship'].map((item, n) => (
      <div key={item} style={delay(n)}>
        <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" /><path d="m7 12.5 3.2 3.2L17 9" pathLength={1} /></svg>
        <span>{item}</span>
      </div>
    ))}
  </div>
);

const VISUALS = [Discover, Define, Design, Deliver];

export function ProcessVisual({ index }: { index: number }) {
  const Visual = VISUALS[index % VISUALS.length];
  return (
    <div className={`pv pv--${index % VISUALS.length}`} aria-hidden="true">
      <Visual />
    </div>
  );
}
