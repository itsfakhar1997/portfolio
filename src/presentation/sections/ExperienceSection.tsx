import { formatPeriod, getTimeline } from '@application/use-cases/career';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';
import { usePortfolio } from '../context/PortfolioContext';

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export function ExperienceSection() {
  const repo = usePortfolio();

  return (
    <Section id="experience" label="Experience" icon="briefcase" title="From intern to" accent="leading a design team.">
      <div className="career">
        <ol>
          {getTimeline(repo).map((job, i) => (
            <li key={job.company}>
              <Reveal delay={i * 80}>
                <details className="role" open={!job.end}>
                  <summary>
                    <span className="role__numeral">{NUMERALS[i]}.</span>
                    <span className="role__title">
                      <strong>{job.role}</strong>
                      <small>{job.company}{job.note && ` · ${job.note}`}</small>
                    </span>
                    <span className="role__period">{formatPeriod(job.start, job.end)}</span>
                    <span className="role__toggle" aria-hidden="true" />
                  </summary>
                  <ul className="bullets">
                    {job.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </details>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
