import type { ReactNode } from 'react';
import type { IconName } from './Icon';
import { Reveal } from './Reveal';
import { SectionLabel } from './SectionLabel';

interface SectionProps {
  id?: string;
  label: string;
  icon: IconName;
  title: string;
  /** Closing words of the title, set in the accent serif. */
  accent?: string;
  action?: ReactNode;
  children: ReactNode;
}

export function Section({ id, label, icon, title, accent, action, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="container">
        <Reveal className="section__head">
          <div>
            <SectionLabel icon={icon}>{label}</SectionLabel>
            <h2>
              {title} {accent && <em>{accent}</em>}
            </h2>
          </div>
          {action}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
