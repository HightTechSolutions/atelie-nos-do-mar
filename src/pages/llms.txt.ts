import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { pieces } from '../data/pieces';

// Plain-text summary for AI assistants and their crawlers (llms.txt convention).
// Built from the same data as the page, so it never drifts from the site.
export const GET: APIRoute = ({ site: address }) => {
  const home = address ? new URL('/', address).href : '';
  const body = `# ${site.name}

> ${site.description}

${site.name} é um ateliê de bolsas artesanais. Cada peça é feita à mão pela Sarah, em ${[...new Set(pieces.map((p) => p.material))].join(' e ')}, sob encomenda e nas cores que a cliente escolher. Cada bolsa é única.

- Site: ${home}
- Instagram: ${site.instagramUrl} (@${site.instagram})
- Encomendas: por mensagem direta no Instagram (${site.dmUrl})

## Peças
${pieces.map((p) => `- ${p.name}: ${p.text.replace(/\s+/g, ' ').trim()}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
