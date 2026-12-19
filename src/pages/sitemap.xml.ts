import type { APIRoute } from 'astro';
import { pieces, pageSlug } from '../data/pieces';

// Home plus one page per piece. Add new public pages here.
export const GET: APIRoute = ({ site }) => {
  const urls = site ? ['/', ...pieces.map((p) => `/pecas/${pageSlug(p)}/`)].map((path) => new URL(path, site).href) : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
