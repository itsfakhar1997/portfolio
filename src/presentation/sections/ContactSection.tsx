import { InquiryForm } from '../components/contact/InquiryForm';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollProgress, viewProgress } from '../hooks/useScrollProgress';

export function ContactSection() {
  const profile = usePortfolio().getProfile();
  const ref = useScrollProgress<HTMLElement>(viewProgress);

  return (
    <section ref={ref} id="contact" className="contact">
      <div className="container">
        <SectionLabel icon="mail">Contact</SectionLabel>
        <Reveal>
          <h2 className="contact__title"><span>Let’s</span> <span><em>talk.</em></span></h2>
        </Reveal>
        <Reveal>
          <div className="contact__card">
            <header className="contact__bar">
              <h3 id="inquiry-title">Reach out to me</h3>
              <ul className="contact__links">
                {profile.socials.map((social) => (
                  <li key={social.platform}>
                    <a href={social.url} target="_blank" rel="noreferrer">
                      {social.label}
                      {social.platform === 'whatsapp' && <small>{profile.phone}</small>}
                      <Icon name="arrowUpRight" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </header>
            <InquiryForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
