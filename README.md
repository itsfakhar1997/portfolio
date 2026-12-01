# Fakhar Abbas — Portfolio

React 19, TypeScript, Vite. Dark theme, responsive.

## Run

```bash
npm install
npm run dev       # local development
npm test          # use cases and layer boundaries
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Structure

```
src/
  domain/           Entities and repository contract. No framework code.
  application/      Use cases (filtering, timeline, formatting).
  infrastructure/   Content, image resolution, repository implementation.
  presentation/     Components, sections, pages, hooks, styles.
  app/              Composition root and routes.
  assets/           Images.
```

Dependencies point inward: presentation → application → domain. Infrastructure
implements the domain contract, and only `app/` wires it in.

## Adding your portfolio graphics

Until a project has a cover image, the site draws labelled concept art for it.
Real images replace the art automatically.

**From Figma** (official API, your own token; never commit the token):

```bash
read -s FIGMA_TOKEN && export FIGMA_TOKEN   # paste the token, press Enter
npm run import:figma -- --list              # preview frames and matches
npm run import:figma                        # download matched frames
```

If frame or page names do not contain project names, create
`scripts/figma-map.json` such as `{ "12:34": "construct-iq" }` using ids from `--list`.

**From exported files** (Behance, Figma export, screenshots): run
`npm run import:images` once to create `portfolio-inbox/`, drop in files whose
names contain the project name (`constructiq-1.png`), then run it again.

**By hand:** `src/assets/projects/<slug>/cover.jpg`, then `01.jpg`, `02.jpg`, ...
### Your photos

The site reads these optimized files from `src/assets/photos/`: `hero-cutout`
(transparent background), `summit`, `about` and
`avatar` (header, menu and resume portrait). Browser tab icons are the PNGs in
`public/`. Replace a file with the same name to change a photo. The full-size
camera originals in `src/images/` are not used by the build and are git-ignored.

Use WebP or JPG around 1600px wide, ideally under 400 KB each.

## Editing content

All text lives in `src/infrastructure/data/`. To add a full story to a project:

```ts
caseStudy: { overview: '...', challenge: '...', approach: '...', outcome: '...' }
```

## Deploy

Upload `dist/` to Vercel or Netlify (SPA rewrites are included). On other hosts,
route all paths to `index.html`.

## Motion and background

- Hero recede and fade, background styling and page transitions:
  `src/presentation/styles/scroll.css` (strength is driven by `--exit`, 0 to 1).
- Contour-line background: `src/presentation/components/motion/Backdrop.tsx`
  (`SPACING` sets line density; the stroke colours set visibility).
- Visitors who enable "reduce motion" get a still, unpinned version.

## Resume

`/resume` is built from the content in `src/infrastructure/data/`, so editing that
content updates the resume. "Download PDF" opens the browser print dialog; choose
"Save as PDF".

## Themes

Dark (default), Light and High contrast, chosen from the floating icons in the
middle of the right edge and remembered in
the browser. Colours live in `styles/tokens.css` (dark) and `styles/themes.css`.

## Figma-style cursor

On mouse devices a named Figma-style cursor replaces the system pointer, with
short hints such as "View project". Edit its lines in
`components/motion/guideMessages.ts`. Removing `<GuideCursor />` from
`Layout.tsx` restores the normal pointer.

## Contact form

Submissions are emailed to the profile address through
[FormSubmit](https://formsubmit.co) (no account or server needed).

**One-time activation:** submit the form once from the running site, then open the
email from FormSubmit (check spam) and click the activation link. Until then the
form says it is waiting to be activated. Then submit again to confirm delivery.

To use another service or your own API, set `VITE_CONTACT_ENDPOINT` in `.env.local`.

## Project covers

Optimized covers live in `src/assets/projects/<slug>/cover.webp`. The full-size
files in `src/images/` are not used by the build. Projects marked `portfolioOnly`
are left off the resume page. Set `hidden: true` to take a project off the site
without deleting it; remove that line to bring it back.

## Behance links

Add `behanceUrl` to a project in `projects.ts` so its page opens that project on
Behance. Projects without one link to the Behance profile.
