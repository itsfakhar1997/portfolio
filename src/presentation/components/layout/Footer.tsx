import { usePortfolio } from '../../context/PortfolioContext';
import { scrollToTarget } from '../../hooks/smoothScroll';

export function Footer() {
  const profile = usePortfolio().getProfile();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="footer__links">
          {profile.socials.map((social) => (
            <li key={social.platform}>
              <a href={social.url} target="_blank" rel="noreferrer">{social.label}</a>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => scrollToTarget(document.body)}>Back to top ↑</button>
      </div>
    </footer>
  );
}
