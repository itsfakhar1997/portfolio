import { SectionLabel } from '../components/ui/SectionLabel';
import { useSearchParams } from 'react-router-dom';
import { filterProjects, type ProjectFilter } from '@application/use-cases/projects';
import { ProjectGrid } from '../components/project/ProjectGrid';
import { usePortfolio } from '../context/PortfolioContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All work' },
  { value: 'saas', label: 'SaaS & web' },
  { value: 'enterprise', label: 'Enterprise & dashboards' },
  { value: 'mobile', label: 'Mobile apps' },
];

export function WorkPage() {
  useDocumentTitle('Work');
  const repo = usePortfolio();
  const [params, setParams] = useSearchParams();
  const active = FILTERS.find((f) => f.value === params.get('type'))?.value ?? 'all';
  const projects = filterProjects(repo, active);

  const select = (value: ProjectFilter) =>
    setParams(value === 'all' ? {} : { type: value }, { replace: true, state: { keepScroll: true } });

  return (
    <section className="page">
      <div className="container">
        <SectionLabel icon="grid">Portfolio</SectionLabel>
        <h1>Work</h1>
        <p className="page__intro">SaaS platforms, enterprise dashboards and mobile apps across HR, construction, real estate, sales, operations, banking, the creator economy, fitness and wellness.</p>
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((filter) => (
            <button key={filter.value} type="button" aria-pressed={active === filter.value} onClick={() => select(filter.value)}>
              {filter.label}
              <span>{filterProjects(repo, filter.value).length}</span>
            </button>
          ))}
        </div>
        <ProjectGrid key={active} projects={projects} />
      </div>
    </section>
  );
}
