/* Small SVG building blocks shared by the concept-art scenes. Colours come from CSS (--hue). */
import type { ReactNode } from 'react';

interface Box { x: number; y: number; w: number; h: number }

export const Panel = ({ x, y, w, h, r = 12, tone = 'panel' }: Box & { r?: number; tone?: 'panel' | 'soft' | 'accent' | 'tint' | 'frame' }) => (
  <rect className={`a-${tone}`} x={x} y={y} width={w} height={h} rx={r} />
);

export const Text = ({ x, y, children, size = 11, tone = 'text', anchor }: { x: number; y: number; children: ReactNode; size?: number; tone?: 'text' | 'muted' | 'accentText' | 'ink'; anchor?: 'middle' | 'end' }) => (
  <text className={`a-${tone}`} x={x} y={y} fontSize={size} textAnchor={anchor}>{children}</text>
);

export const Line = ({ x, y, w, strong = false }: { x: number; y: number; w: number; strong?: boolean }) => (
  <rect className={strong ? 'a-lineStrong' : 'a-line'} x={x} y={y} width={w} height="6" rx="3" />
);

export const Avatar = ({ x, y, r = 11, label }: { x: number; y: number; r?: number; label: string }) => (
  <g>
    <circle className="a-tint" cx={x} cy={y} r={r} />
    <Text x={x} y={y + r * 0.34} size={r * 0.9} tone="accentText" anchor="middle">{label}</Text>
  </g>
);

export const Ring = ({ x, y, r, value, width = 8 }: { x: number; y: number; r: number; value: number; width?: number }) => (
  <g transform={`rotate(-90 ${x} ${y})`}>
    <circle className="a-track" cx={x} cy={y} r={r} strokeWidth={width} />
    <circle className="a-stroke a-draw" cx={x} cy={y} r={r} strokeWidth={width} pathLength={100} style={{ '--to': 100 - value } as React.CSSProperties} />
  </g>
);

export const Bars = ({ x, y, h, values, gap = 30, w = 16 }: { x: number; y: number; h: number; values: number[]; gap?: number; w?: number }) => (
  <g>
    {values.map((value, i) => (
      <rect key={i} className={`a-grow ${i === values.length - 2 ? 'a-accent' : 'a-tint'}`} x={x + i * gap} y={y + h - (h * value) / 100} width={w} height={(h * value) / 100} rx="4" style={{ animationDelay: `${i * 90}ms` }} />
    ))}
  </g>
);

export const Trend = ({ d, area }: { d: string; area?: string }) => (
  <g>
    {area && <path className="a-area" d={area} />}
    <path className="a-stroke a-draw" d={d} strokeWidth="3" pathLength={100} />
  </g>
);

/** Browser-style product window with a labelled sidebar. */
export function Window({ title, nav, active = 0, children }: { title: string; nav: string[]; active?: number; children: ReactNode }) {
  return (
    <g transform="translate(40 44)">
      <Panel x={0} y={0} w={560} h={420} r={18} tone="frame" />
      {[20, 34, 48].map((x) => <circle key={x} className="a-line" cx={x} cy={20} r="4" />)}
      <path className="a-divider" d="M0 40H560M126 40V420" />
      <Text x={72} y={24} size={11} tone="muted">{title}</Text>
      {nav.map((item, i) => (
        <g key={item}>
          {i === active && <Panel x={10} y={56 + i * 34} w={106} h={26} r={8} tone="tint" />}
          <circle className={i === active ? 'a-accent' : 'a-line'} cx={24} cy={69 + i * 34} r="4" />
          <Text x={36} y={73 + i * 34} size={11} tone={i === active ? 'text' : 'muted'}>{item}</Text>
        </g>
      ))}
      {children}
    </g>
  );
}

export function Phone({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <Panel x={0} y={0} w={188} h={390} r={32} tone="frame" />
      <rect className="a-notch" x="66" y="12" width="56" height="15" rx="7.5" />
      {children}
    </g>
  );
}

/** Card that hovers above a scene. */
export function Floating({ x, y, w, h, slow, children }: { x: number; y: number; w: number; h: number; slow?: boolean; children: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`a-float ${slow ? 'a-float--slow' : ''}`}>
        <Panel x={0} y={0} w={w} h={h} r={14} tone="frame" />
        {children}
      </g>
    </g>
  );
}
