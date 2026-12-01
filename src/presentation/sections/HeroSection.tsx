import { getProjectMilestone } from '@application/use-cases/projects';
import { Button } from '../components/ui/Button';
import { usePortfolio } from '../context/PortfolioContext';
import { usePointerVars } from '../hooks/usePointerVars';
import { exitProgress, useScrollProgress } from '../hooks/useScrollProgress';

/**
 * Oversized type woven around the portrait. On large screens the hero stays pinned
 * while it recedes into the page background and the next section slides over it.
 */
export function HeroSection() {
  const repo = usePortfolio();
  const profile = repo.getProfile();
  const pointer = usePointerVars();
  const stage = useScrollProgress<HTMLDivElement>(exitProgress, '--exit');
  const { heroCutout, summit } = profile.photos;

  return (
    <div ref={stage} className="hero-stage">
      <section className="hero" {...pointer}>
        {summit && <div className="hero__sky" aria-hidden="true" style={{ backgroundImage: `url(${summit})` }} />}
        <div className="hero__glow" aria-hidden="true" />

        <h1 className="hero__title">
          <span className="sr-only">{profile.name} — {profile.title}</span>
          <span className="hero__word hero__word--1" aria-hidden="true"><b>Product</b></span>
          <span className="hero__word hero__word--2" aria-hidden="true"><b>UI/UX</b></span>
          <span className="hero__word hero__word--3" aria-hidden="true"><b>Designer</b></span>
        </h1>

        {heroCutout && (
          <div className="hero__figure">
            <img src={heroCutout} alt={`${profile.name} standing with hands in jacket pockets`} fetchPriority="high" />
          </div>
        )}

        <div className="hero__intro rise">
          <p>Hey, I’m <strong>{profile.name}</strong>. {profile.summary}</p>
          <div className="actions">
            <Button to="/#work" icon="arrowRight">See the work</Button>
            <Button to="/resume" variant="ghost" icon="arrowRight">Resume</Button>
          </div>
        </div>

        <ul className="hero__tiles rise">
          <li><strong>{profile.yearsOfExperience}+</strong><span>Years of experience</span></li>
          <li><strong>{getProjectMilestone(repo)}+</strong><span>Selected projects</span></li>
        </ul>

        <p className="hero__corner hero__corner--left" aria-hidden="true">Research-driven design</p>
        <p className="hero__corner hero__corner--right" aria-hidden="true">Scroll ↓</p>
      </section>
    </div>
  );
}
