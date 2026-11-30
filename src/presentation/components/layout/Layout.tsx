import { Outlet, useLocation } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import { useSmoothScroll } from '../../hooks/smoothScroll';
import { ContactSection } from '../../sections/ContactSection';
import { Backdrop } from '../motion/Backdrop';
import { GuideCursor } from '../motion/GuideCursor';
import { Preloader } from '../motion/Preloader';
import { RouteCurtain } from '../motion/RouteCurtain';
import { ScrollProgressBar } from '../motion/ScrollProgressBar';
import { Footer } from './Footer';
import { Navigation } from './Navigation';
import { ScrollManager } from './ScrollManager';
import { ThemeSwitcher } from './ThemeSwitcher';

export function Layout() {
  const { pathname } = useLocation();
  const { name } = usePortfolio().getProfile();
  useSmoothScroll();
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Backdrop />
      <Preloader name={name} />
      <RouteCurtain />
      <ScrollManager />
      <ScrollProgressBar />
      <Navigation />
      <ThemeSwitcher />
      <main id="main">
        <div key={pathname} className="route">
          <Outlet />
        </div>
        <ContactSection />
      </main>
      <Footer />
      <GuideCursor name={name.split(' ')[0]} />
    </>
  );
}
