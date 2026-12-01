import { getFeaturedProjects } from '@application/use-cases/projects';
import { ProjectIndex } from '../components/project/ProjectIndex';
import { ProjectShowcase } from '../components/project/ProjectShowcase';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { usePortfolio } from '../context/PortfolioContext';

/** How many catalogue rows the home page previews before sending visitors to /work. */
const PREVIEW_COUNT = 4;

export function FeaturedWorkSection() {
  const repo = usePortfolio();
  const featured = getFeaturedProjects(repo);
  const others = repo.getProjects().filter((project) => !project.featured);
  return (
    <>
      <Section id="work" label="Case studies" icon="grid" title="Featured" accent="projects.">
        <ProjectShowcase projects={featured} />
      </Section>
      <Section
        label="The catalogue"
        icon="list"
        title="More work across"
        accent="industries."
        action={<Button to="/work" variant="ghost" icon="arrowRight">Browse all</Button>}
      >
        <ProjectIndex projects={others.slice(0, PREVIEW_COUNT)} startAt={featured.length + 1} />
        <div className="index__more">
          <Button to="/work" icon="arrowRight">Load more</Button>
        </div>
      </Section>
    </>
  );
}
