import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from '@app/App';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import 'lenis/dist/lenis.css';
import '@fontsource-variable/bricolage-grotesque';
import '@presentation/styles/tokens.css';
import '@presentation/styles/base.css';
import '@presentation/styles/layout.css';
import '@presentation/styles/sections.css';
import '@presentation/styles/projects.css';
import '@presentation/styles/motion.css';
import '@presentation/styles/scroll.css';
import '@presentation/styles/skills.css';
import '@presentation/styles/process.css';
import '@presentation/styles/contact.css';
import '@presentation/styles/gallery.css';
import '@presentation/styles/resume.css';
import '@presentation/styles/themes.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
