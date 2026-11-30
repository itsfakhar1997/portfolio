import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { AboutSection } from '../sections/AboutSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { FeaturedWorkSection } from '../sections/FeaturedWorkSection';
import { HeroSection } from '../sections/HeroSection';
import { NowSection } from '../sections/NowSection';
import { ProcessSection } from '../sections/ProcessSection';
import { SkillsSection } from '../sections/SkillsSection';
import { StatementSection } from '../sections/StatementSection';

export function HomePage() {
  useDocumentTitle();
  return (
    <>
      <HeroSection />
      <div className="after-hero">
        <NowSection />
        <StatementSection />
        <FeaturedWorkSection />
        <AboutSection />
        <ExperienceSection />
        <ProcessSection />
        <SkillsSection />
      </div>
    </>
  );
}
