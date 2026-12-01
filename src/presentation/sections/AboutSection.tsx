import { formatMonth, getCurrentRole } from '@application/use-cases/career';
import { getProjectMilestone } from '@application/use-cases/projects';
import { CountUp } from '../components/motion/CountUp';
import { Reveal } from '../components/ui/Reveal';
import { Section } from '../components/ui/Section';
import { usePortfolio } from '../context/PortfolioContext';
import { usePointerVars } from '../hooks/usePointerVars';

export function AboutSection() {
  const repo = usePortfolio();
  const profile = repo.getProfile();
  const current = getCurrentRole(repo);
  const pointer = usePointerVars();
  const vitals = [
    current && ['Role', `${current.role}, ${current.company}`],
    ['Focus', 'SaaS, B2B, web and mobile'],
    ...repo.getEducation().map((e) => ['Education', `${e.degree}, ${formatMonth(e.completed)}`]),
    ['Email', profile.email],
  ].filter((row) => !!row);
  const stats = [
    { value: profile.yearsOfExperience, suffix: '+', label: 'Years designing' },
    { value: getProjectMilestone(repo), suffix: '+', label: 'Selected projects' },
    { value: repo.getExperience().length, label: 'Design roles' },
  ];

  return (
    <Section id="about" label="About me" icon="user" title="Research-driven design," accent="built to ship.">
      <div className={`about ${profile.photos.about ? '' : 'about--plain'}`}>
        {profile.photos.about && (
          <Reveal className="about__photo">
            <figure>
              <img src={profile.photos.about} alt={`${profile.name} sitting among rocks below a mountain range`} loading="lazy" />
              <figcaption>{profile.name} · {profile.title}</figcaption>
            </figure>
          </Reveal>
        )}
        <Reveal className="about__text">
          {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <ul className="stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <strong><CountUp value={stat.value} suffix={stat.suffix} /></strong>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
          <dl className="vitals">
            {vitals.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </Reveal>
      </div>
      <div className="grid grid--services">
        {repo.getServices().map((service, i) => (
          <Reveal key={service.title} delay={i * 90}>
            <div className="panel spotlight" {...pointer}>
              <span className="panel__index">0{i + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
