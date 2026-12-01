import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

const LINKS = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Process', to: '/#process' },
  { label: 'Resume', to: '/resume' },
];

/** Top bar with the brand, plus a floating dock on desktop and a drop-down menu on small screens. */
export function Navigation() {
  const profile = usePortfolio().getProfile();
  const { pathname, key } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // On the resume itself the top button leads on to the projects instead.
  const cta = pathname.startsWith('/resume')
    ? { label: 'Portfolio', to: '/work' }
    : { label: 'Resume', to: '/resume' };

  const current = (to: string) =>
    !to.includes('#') && pathname.startsWith(to) ? ('page' as const) : undefined;

  return (
    <>
      <header className={`header ${scrolled || open ? 'header--solid' : ''}`}>
        <div className="header__inner">
          <Link to="/" className="brand" aria-label={`${profile.name} — home`}>
            {profile.photos.avatar && <img src={profile.photos.avatar} alt="" width="40" height="40" />}
            <span>
              Fakhar<i aria-hidden="true" />Abbas
            </span>
          </Link>
          <div className="header__end">
            <a className="header__email" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="header__resume">
              <Button to={cta.to} variant="ghost" icon="arrowRight">{cta.label}</Button>
            </div>
          </div>
          <button type="button" className="header__toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
        {open && (
          <nav id="mobile-nav" className="menu" aria-label="Primary" data-lenis-prevent>
            {[...LINKS, { label: 'Contact', to: '/#contact' }].map((item) => (
              <Link key={item.to} to={item.to} aria-current={current(item.to)}>{item.label}</Link>
            ))}
          </nav>
        )}
      </header>

      <nav className="dock" aria-label="Primary">
        {/* Resume already sits in the top bar wherever the dock is visible. */}
        {LINKS.filter((item) => item.to !== '/resume').map((item) => (
          <Link key={item.to} to={item.to} aria-current={current(item.to)}>{item.label}</Link>
        ))}
        <Link to="/#contact" className="dock__cta">
          {profile.photos.avatar && <img src={profile.photos.avatar} alt="" />}
          Let’s talk
        </Link>
      </nav>
    </>
  );
}
