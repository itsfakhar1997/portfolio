import { getFeaturedProjects } from '@application/use-cases/projects';
import { ProjectIndex } from '../components/project/ProjectIndex';
import { ProjectShowcase } from '../components/project/ProjectShowcase';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { usePortfolio } from '../context/PortfolioContext';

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
        action={<Button to="/work" variant="ghost" icon="arrowRight">Browse all {repo.getProjects().length}</Button>}
      >
        <ProjectIndex projects={others} startAt={featured.length + 1} />
      </Section>
    </>
  );
}
