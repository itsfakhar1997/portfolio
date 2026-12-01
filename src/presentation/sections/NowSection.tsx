import { formatMonth, getCurrentRole } from '@application/use-cases/career';
import { ProjectReel } from '../components/project/ProjectReel';
import { usePortfolio } from '../context/PortfolioContext';

/** A status strip answering "what are you doing now?" */
export function NowSection() {
  const repo = usePortfolio();
  const current = getCurrentRole(repo);
  const degree = repo.getEducation()[0];
  const items = [
    current && { label: 'Currently', value: current.role, note: `${current.company} · since ${formatMonth(current.start)}` },
    { label: 'Designing', value: 'SaaS & B2B', note: 'Web and mobile products' },
    { label: 'Craft', value: 'Design systems', note: 'Figma, components and tokens' },
    degree && { label: 'Education', value: 'Master in IT', note: formatMonth(degree.completed) },
  ].filter((item) => !!item);

  return (
    <section className="now" aria-label="At a glance">
      <dl className="container now__grid">
        {items.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}<small>{item.note}</small></dd>
          </div>
        ))}
      </dl>
      {/* A selection keeps the home page quick to load as the portfolio grows. */}
      <ProjectReel projects={repo.getProjects().slice(0, 12)} />
    </section>
  );
}
