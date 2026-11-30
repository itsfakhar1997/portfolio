import { SectionLabel } from '../components/ui/SectionLabel';
import { Link } from 'react-router-dom';
import { formatMonth, formatPeriod, getTimeline } from '@application/use-cases/career';
import { Button } from '../components/ui/Button';
import { usePortfolio } from '../context/PortfolioContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/** The resume, built from the same content as the rest of the site. Prints as a clean document. */
export function ResumePage() {
  useDocumentTitle('Resume');
  const repo = usePortfolio();
  const profile = repo.getProfile();
  const links = profile.socials.filter((social) => social.platform !== 'whatsapp');

  return (
    <article className="page resume">
      <div className="resume__bar">
        <SectionLabel icon="file">Resume</SectionLabel>
        <Button icon="download" onClick={() => window.print()}>Download PDF</Button>
      </div>

      <div className="resume__sheet">
        <header className="resume__head">
          {profile.photos.avatar && <img src={profile.photos.avatar} alt="" />}
          <div>
            <h1>{profile.name}</h1>
            <p>{profile.title}</p>
          </div>
          <ul>
            <li><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            {links.map((link) => (
              <li key={link.platform}><a href={link.url} target="_blank" rel="noreferrer">{link.label}</a></li>
            ))}
          </ul>
        </header>

        <section className="resume__section">
          <h2>Profile</h2>
          <div><p className="resume__text">{profile.resumeSummary}</p></div>
        </section>

        <section className="resume__section">
          <h2>Experience</h2>
          <div>
            {getTimeline(repo).map((job) => (
              <div key={job.company} className="resume__item">
                <div className="resume__row">
                  <h3>{job.role} <span>· {job.company}{job.note && ` (${job.note})`}</span></h3>
                  <p>{formatPeriod(job.start, job.end)}</p>
                </div>
                <ul className="bullets">{job.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="resume__section">
          <h2>Projects</h2>
          <div className="resume__projects">
            {repo.getProjects().filter((project) => !project.portfolioOnly).map((project) => (
              <div key={project.slug} className="resume__item">
                <h3><Link to={`/work/${project.slug}`}>{project.name}</Link></h3>
                <p className="resume__type">{project.type}</p>
                <p className="resume__text">{project.focus.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume__section">
          <h2>Skills</h2>
          <dl>
            {repo.getSkillGroups().map((group) => (
              <div key={group.title} className="resume__item">
                <dt>{group.title}</dt>
                <dd className="resume__text">{[...group.skills, ...(group.practices ?? [])].join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume__section">
          <h2>Education</h2>
          <div>
            {repo.getEducation().map((item) => (
              <div key={item.degree} className="resume__item resume__row">
                <h3>{item.degree}</h3>
                <p>{formatMonth(item.completed)}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
