import type { APIRoute } from 'astro';

// One-page site: the sitemap lists the home page only. Add new public pages here.
export const GET: APIRoute = ({ site }) => {
  const urls = site ? [new URL('/', site).href] : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((loc) => `  <url><loc>${loc}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
