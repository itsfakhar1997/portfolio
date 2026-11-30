import type { CSSProperties } from 'react';
import type { SkillGroup } from '@domain/entities/Career';
import { usePointerVars } from '../../hooks/usePointerVars';
import { useReveal } from '../../hooks/useReveal';
import { SkillVisual, type SkillKind } from './SkillVisual';

interface SkillCardProps {
  group: SkillGroup;
  index: number;
  hue: number;
  kind: SkillKind;
}

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export function SkillCard({ group, index, hue, kind }: SkillCardProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const pointer = usePointerVars();
  const practices = group.practices ?? [];

  return (
    <div ref={ref} className={`skill skill--${kind} ${visible ? 'is-visible' : ''}`} style={{ '--hue': hue } as CSSProperties}>
      <article className="skill__card" {...pointer}>
        <div className="skill__head">
          <span className="skill__number">{String(index + 1).padStart(2, '0')}</span>
          <h3>{group.title}</h3>
          <span className="skill__count">{group.skills.length + practices.length} skills</span>
        </div>
        <SkillVisual kind={kind} />
        <div className="skill__lists">
          <ul className="skill__chips">
            {group.skills.map((skill, i) => (
              <li key={skill} style={order(i)}>
                <span>
                  {kind === 'ai' && <b aria-hidden="true">{skill[0]}</b>}
                  {skill}
                </span>
              </li>
            ))}
          </ul>
          {practices.length > 0 && (
            <ul className="skill__practices">
              {practices.map((practice, i) => (
                <li key={practice} style={order(group.skills.length + i)}><span>{practice}</span></li>
              ))}
            </ul>
          )}
        </div>
      </article>
    </div>
  );
}
