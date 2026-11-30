export type SkillKind = 'design' | 'ux' | 'ai' | 'team' | 'code';

const FLOW = ['Research', 'Flows', 'Prototype', 'Test'];
const FLOW_PATH = 'M48 78C90 78 90 34 140 34S200 82 244 82S296 38 344 38';
const NODES = [[48, 78], [140, 34], [244, 82], [344, 38]];
const TEAM = ['Design', 'Product', 'Dev', 'Clients'];

/** Decorative, animated illustration for each skill group. */
export function SkillVisual({ kind }: { kind: SkillKind }) {
  return (
    <div className={`viz viz--${kind}`} aria-hidden="true">
      {kind === 'design' && (
        <>
          <div className="viz__frame">
            <i /><i /><i /><i />
            <b>Aa</b>
            <span className="viz__button">Button</span>
            <span className="viz__swatches"><em /><em /><em /><em /></span>
          </div>
          <div className="viz__cursor">
            <svg viewBox="0 0 16 16" width="18" height="18"><path d="M1 1l5 14 2.2-5.8L14 7z" /></svg>
            <span>Fakhar</span>
          </div>
        </>
      )}
      {kind === 'ux' && (
        <svg viewBox="0 0 392 124">
          <path className="viz__path" d={FLOW_PATH} />
          <circle className="viz__runner" r="5">
            <animateMotion dur="4.5s" repeatCount="indefinite" path={FLOW_PATH} />
          </circle>
          {NODES.map(([x, y], i) => (
            <g key={FLOW[i]}>
              <circle className="viz__halo" cx={x} cy={y} r="17" style={{ animationDelay: `${i * 1.1}s` }} />
              <circle className="viz__node" cx={x} cy={y} r="8" />
              <text x={x} y={y + 32}>{FLOW[i]}</text>
            </g>
          ))}
        </svg>
      )}
      {kind === 'ai' && (
        <div className="viz__orbit">
          <span /><span /><span />
          <b>✦</b>
        </div>
      )}
      {kind === 'team' && (
        <ul className="viz__team">
          {TEAM.map((role, i) => (
            <li key={role} style={{ animationDelay: `${i * 0.35}s` }}>
              <b>{role[0]}</b>
              <small>{role}</small>
            </li>
          ))}
        </ul>
      )}
      {kind === 'code' && (
        <pre className="viz__code">
          <span><em>&lt;section</em> class=<q>hero</q><em>&gt;</em></span>
          <span>  <em>&lt;h1&gt;</em>Design to code<em>&lt;/h1&gt;</em></span>
          <span><em>&lt;/section&gt;</em></span>
          <span>.hero {'{'} <u>display</u>: grid; {'}'}</span>
        </pre>
      )}
    </div>
  );
}
