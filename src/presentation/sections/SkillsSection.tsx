import { SkillCard } from '../components/skills/SkillCard';
import type { SkillKind } from '../components/skills/SkillVisual';
import { Section } from '../components/ui/Section';
import { usePortfolio } from '../context/PortfolioContext';

/** Look of each group, matched by title. Unknown groups get the last style. */
const THEMES: Record<string, { kind: SkillKind; hue: number }> = {
  Design: { kind: 'design', hue: 28 },
  UX: { kind: 'ux', hue: 168 },
  'AI Tools & Workflow': { kind: 'ai', hue: 262 },
  Collaboration: { kind: 'team', hue: 42 },
  Development: { kind: 'code', hue: 208 },
};

export function SkillsSection() {
  const groups = usePortfolio().getSkillGroups();
  return (
    <Section id="skills" label="Capabilities" icon="layers" title="Skills and" accent="tools.">
      <div className="skills">
        {groups.map((group, i) => (
          <SkillCard key={group.title} group={group} index={i} {...(THEMES[group.title] ?? THEMES.Development)} />
        ))}
      </div>
    </Section>
  );
}
