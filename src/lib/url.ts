/**
 * Prefixes a root path with the site's `base` (astro.config), so files in
 * public/ resolve if the site lives under a sub-path. Today it is served at the root
 * (Cloudflare Pages), so withBase('/videos/a.mp4') -> '/videos/a.mp4'.
 */
export function withBase(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
