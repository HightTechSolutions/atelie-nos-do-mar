/**
 * Prefixes a root path with the site's `base` (astro.config), so files in
 * public/ resolve on GitHub Pages, where the site lives under /atelie-nos-do-mar/.
 * withBase('/videos/a.mp4') -> '/atelie-nos-do-mar/videos/a.mp4'
 */
export function withBase(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
