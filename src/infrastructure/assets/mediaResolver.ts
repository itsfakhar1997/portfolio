import type { ProfilePhotos } from '../../domain/entities/Profile';
import type { ProjectMedia } from '../../domain/entities/Project';

// Vite resolves these globs at build time, so adding an image file is all it takes.
const projectFiles = import.meta.glob<string>(
  '/src/assets/projects/*/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP}',
  { eager: true, query: '?url', import: 'default' },
);

const photoFiles = import.meta.glob<string>('/src/assets/photos/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const photo = (name: string): string | undefined =>
  Object.entries(photoFiles).find(([path]) => path.replace(/\.\w+$/, '').endsWith(`/${name}`))?.[1];

export const resolvePhotos = (): ProfilePhotos => ({
  avatar: photo('avatar'),
  heroCutout: photo('hero-cutout'),
  summit: photo('summit'),
  about: photo('about'),
});

/** `cover.*` is the cover (else the first file); the rest form the gallery in natural filename order. */
export function resolveProjectMedia(slug: string): ProjectMedia {
  const files = Object.keys(projectFiles)
    .filter((path) => path.startsWith(`/src/assets/projects/${slug}/`))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const coverPath = files.find((path) => /\/cover\.\w+$/i.test(path)) ?? files[0];

  return {
    cover: coverPath ? projectFiles[coverPath] : undefined,
    gallery: files.filter((path) => path !== coverPath).map((path) => projectFiles[path]),
  };
}
