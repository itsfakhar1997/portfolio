import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { formatPeriod, getCurrentRole } from '../src/application/use-cases/career';
import { filterProjects, getBehanceLink, getProjectDetail } from '../src/application/use-cases/projects';
import { createStaticPortfolioRepository } from '../src/infrastructure/repositories/StaticPortfolioRepository';

const repo = createStaticPortfolioRepository();

describe('use cases', () => {
  it('filters by category and keeps every project under "all"', () => {
    const total = ['saas', 'enterprise', 'mobile', 'web'].reduce(
      (sum, c) => sum + filterProjects(repo, c as 'saas').length, 0);
    expect(total).toBe(filterProjects(repo, 'all').length);
  });

  it('wraps to the first project after the last, and rejects unknown slugs', () => {
    const all = repo.getProjects();
    expect(getProjectDetail(repo, all.at(-1)!.slug)?.next.slug).toBe(all[0].slug);
    expect(getProjectDetail(repo, 'missing')).toBeUndefined();
  });

  it('finds the current role and formats periods', () => {
    expect(getCurrentRole(repo)?.company).toBe('Preesoft');
    expect(formatPeriod({ year: 2023, month: 4 })).toBe('Apr 2023 — Present');
  });

  it('has a unique slug and an image folder for each project', () => {
    const slugs = repo.getProjects().map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(readdirSync('src/assets/projects')).toEqual(expect.arrayContaining(slugs));
  });
});

describe('project covers', () => {
  it('keeps full-page designs after the first twelve and out of the featured work', () => {
    const projects = repo.getProjects();
    const added = ['consultex', 'movejoy', 'gadger', 'jurid', 'mousse-care', 'thestore', 'bank',
      'dino-painting', 'flawless-finishing', 'just-bank', 'new-haven', 'preesoft', 'social-remit',
      'site-finder', 'neural-canopy', 'drivon', 'boulevard-construction', 'float-bot', 'urbane'];
    expect(projects.slice(12).map((p) => p.slug)).toEqual(added);
    for (const project of projects.slice(12)) {
      expect(project.featured).toBe(false);
      expect(project.media.gallery.length, project.slug).toBeGreaterThan(0);
      expect(project.caseStudy?.overview, project.slug).toBeDefined();
    }
  });

  it('adds no duplicate designs', () => {
    const files = readdirSync('src/assets/projects', { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.webp'))
      .map((file) => createHash('md5').update(readFileSync(join('src/assets/projects', file))).digest('hex'));
    expect(new Set(files).size).toBe(files.length);
    const names = repo.getProjects().map((p) => p.name.toLowerCase().replace(/[^a-z0-9]/g, ''));
    expect(new Set(names).size).toBe(names.length);
    expect(repo.getProjects().find((p) => p.slug === 'lift-buddy')!.media.gallery).toHaveLength(4);
  });

  it('shows both case studies for Deal Asan and Onkel Enno', () => {
    for (const slug of ['deal-asan', 'onkel-enno']) {
      const project = repo.getProjects().find((p) => p.slug === slug)!;
      expect(project.media.gallery, slug).toHaveLength(2);
      expect(Object.keys(project.caseStudy!), slug).toEqual(['overview', 'challenge', 'approach', 'outcome'].filter((k) => k in project.caseStudy!));
    }
  });

  it('captions every gallery image where captions are used', () => {
    for (const project of repo.getProjects().filter((p) => p.galleryLabels)) {
      expect(project.galleryLabels, project.slug).toHaveLength(project.media.gallery.length);
    }
  });

  it('never shows hidden projects, and every visible one has a real cover', () => {
    for (const project of repo.getProjects()) {
      expect(project.hidden, project.slug).toBeFalsy();
      expect(project.media.cover, project.slug).toBeDefined();
    }
    expect(getProjectDetail(repo, 'golden-ops')).toBeUndefined();
    expect(getProjectDetail(repo, 'tecaudex')).toBeUndefined();
  });

  it('feature only projects that have a real cover', () => {
    for (const project of repo.getProjects().filter((p) => p.featured)) {
      expect(readdirSync(`src/assets/projects/${project.slug}`), project.slug).toContain('cover.webp');
    }
  });
});

describe('behance links', () => {
  it('opens a project page when it has one, otherwise the profile', () => {
    for (const project of repo.getProjects()) {
      const link = getBehanceLink(repo, project)!;
      expect(link.direct, project.slug).toBe(Boolean(project.behanceUrl));
      expect(link.url).toMatch(link.direct ? /behance\.net\/gallery\/\d+\/[\w-]+$/ : /behance\.net\/fakharabbas26$/);
    }
  });

  it('uses each project link only once and offers no Figma link', () => {
    const urls = repo.getProjects().flatMap((p) => p.behanceUrl ?? []);
    expect(urls).toHaveLength(8);
    expect(new Set(urls).size).toBe(8);
    expect(JSON.stringify(repo.getProfile().socials)).not.toContain('figma.com');
  });
});

describe('resume', () => {
  it('is served by the site, with no external document link', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => /\.tsx?$/.test(f));
    for (const file of files) expect(readFileSync(join('src', file), 'utf8')).not.toContain('drive.google.com');
  });
});

describe('architecture boundaries', () => {
  const sources = (dir: string) =>
    readdirSync(dir, { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => readFileSync(join(dir, file), 'utf8'));

  const rules: [string, RegExp][] = [
    ['src/domain', /from ['"](react|.*(application|infrastructure|presentation|app)\/)/],
    ['src/application', /from ['"](react|.*(infrastructure|presentation|@app)\/)/],
    ['src/infrastructure', /from ['"](react|.*(presentation|@app)\/)/],
    ['src/presentation', /from ['"].*(infrastructure|@app)\//],
  ];

  it.each(rules)('%s does not depend on outer layers', (dir, forbidden) => {
    for (const source of sources(dir)) expect(source).not.toMatch(forbidden);
  });
});
