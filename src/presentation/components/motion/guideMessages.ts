/**
 * What the cursor says. The first selector matching the hovered element (or one of
 * its parents) wins, so list specific targets before whole sections.
 */
export const GUIDE_MESSAGES: ReadonlyArray<readonly [selector: string, message: string]> = [
  ['.dock__cta, a[href^="mailto:"]', 'Say hello, I’d love to hear from you'],
  ['a[href="/resume"]', 'Here’s my full resume'],
  ['.card, .show, .index__row, .next, .reel__item', 'Open this case study'],
  ['.contact__links a', 'Find me here'],
  ['.role summary', 'Click to see what I did'],
  ['.skill--design', 'Where ideas take shape'],
  ['.skill--ux', 'Research comes first'],
  ['.skill--ai', 'AI speeds up my workflow'],
  ['.skill--team', 'Great products are a team effort'],
  ['.skill--code', 'I speak developer too'],
  ['.filters button', 'Filter by platform'],
  ['.process__tab', 'Pick a step'],
  ['.resume__bar .btn', 'Save a copy'],
  ['.hero', 'Hi! Scroll to explore'],
  ['.now', 'My work at a glance'],
  ['.statement', 'This is what drives me'],
  ['#work', 'My featured projects'],
  ['#about', 'A bit about me'],
  ['#experience', 'My journey so far'],
  ['#process', 'How I work, step by step'],
  ['#skills', 'My skills and tools'],
  ['#contact', 'Let’s build something'],
  ['.resume', 'The details, all in one place'],
  ['.project', 'A closer look at this project'],
  ['.page', 'Browse my work'],
  ['.index', 'More of my projects'],
  ['.section', 'More of my projects'],
];
