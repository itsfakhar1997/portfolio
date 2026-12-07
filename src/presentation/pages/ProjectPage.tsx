import { Link, useParams } from 'react-router-dom';
import { getBehanceLink, getProjectDetail } from '@application/use-cases/projects';
import type { CaseStudy } from '@domain/entities/Project';
import { hueStyle } from '../components/project/art/ProjectArt';
import { ProjectCover } from '../components/project/ProjectCover';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { scrollToTarget } from '../hooks/smoothScroll';
import { usePortfolio } from '../context/PortfolioContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollProgress, viewProgress } from '../hooks/useScrollProgress';
import { NotFoundPage } from './NotFoundPage';

const STORY: { key: keyof CaseStudy; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'challenge', label: 'Challenge' },
  { key: 'approach', label: 'Approach' },
  { key: 'outcome', label: 'Outcome' },
];

export function ProjectPage() {
  const { slug = '' } = useParams();
  const repo = usePortfolio();
  const detail = getProjectDetail(repo, slug);
  const hero = useScrollProgress<HTMLDivElement>(viewProgress);
  useDocumentTitle(detail?.project.name ?? 'Not found');

  if (!detail) return <NotFoundPage />;
  const { project, next } = detail;
  const behance = getBehanceLink(repo, project);

  return (
    <article className="page project" key={project.slug} style={hueStyle(project.slug)}>
      <div className="container">
        <Link to="/work" className="back"><Icon name="arrowLeft" /> All work</Link>
        <div className="project__top">
          <div className="project__head">
            <p className="eyebrow">{project.type}</p>
            <h1>{project.name}</h1>
            <p className="project__headline">{project.headline}</p>
            <p className="page__intro">{project.summary}</p>
          </div>
          <div ref={hero} className="project__hero rise" style={{ animationDelay: '150ms' }}><ProjectCover project={project} eager /></div>
        </div>
        {!project.media.cover && <p className="project__note">The visual above is concept art made for this site, not a screenshot of the product.</p>}

        <div className="project__body">
          <aside>
            {project.facts && (
              <dl className="facts">
                {project.facts.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            )}
            <h2 className="label">Design focus</h2>
            <ul className="bullets">{project.focus.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
          <div>
            {STORY.map(({ key, label }) => {
              const text = project.caseStudy?.[key];
              return text ? (
                <section key={key} className="story">
                  <h2>{label}</h2>
                  <p>{text}</p>
                </section>
              ) : null;
            })}
            {project.pageSections && (
              <section className="story">
                <h2>What’s on the page</h2>
                <ol className="sections-list">
                  {project.pageSections.map((item) => <li key={item}>{item}</li>)}
                </ol>
                <div className="actions">
                  <Button variant="ghost" icon="arrowRight" onClick={() => scrollToTarget(document.getElementById('full-design')!)}>
                    See the full design
                  </Button>
                </div>
              </section>
            )}
            {behance && (
              <section className="story">
                <h2>Explore the design work</h2>
                <p>
                  {behance.direct
                    ? `See the full ${project.name} project, with more screens and flows, on Behance.`
                    : 'Browse more of my screens, flows and visual explorations on my Behance profile.'}
                </p>
                <div className="actions">
                  <Button href={behance.url} icon="arrowUpRight">{behance.direct ? 'View on Behance' : 'My Behance profile'}</Button>
                </div>
              </section>
            )}
          </div>
        </div>

        {project.media.gallery.length > 0 && (
          <section id="full-design" className="gallery" aria-labelledby="full-design-title">
            <h2 id="full-design-title">Full design</h2>
            {project.media.gallery.map((src, i) => (
              <Reveal key={src}>
                <figure>
                  {project.galleryLabels?.[i] && <figcaption>{project.galleryLabels[i]}</figcaption>}
                  <img src={src} alt={`${project.name} ${project.galleryLabels?.[i] ?? 'full design'}`} loading="lazy" decoding="async" />
                </figure>
              </Reveal>
            ))}
          </section>
        )}

        <Link to={`/work/${next.slug}`} className="next">
          <span><small>Next project</small>{next.name}</span>
          <Icon name="arrowRight" size={28} />
        </Link>
      </div>
    </article>
  );
}
