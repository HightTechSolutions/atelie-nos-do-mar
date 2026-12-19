import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { pieces, pageSlug } from '../data/pieces';
import { home as homeData } from '../data/home';

// Plain-text summary for AI assistants and their crawlers (llms.txt convention).
// Built from the same data as the page, so it never drifts from the site.
export const GET: APIRoute = ({ site: address }) => {
  const home = address ? new URL('/', address).href : '';
  const { faq } = homeData;
  const body = `# ${site.name}

> ${site.description}

${site.name} é um ateliê de bolsas artesanais em ${site.city} (${site.state}), do lado do mar, que inspira o nome. Cada peça é feita à mão pela Sarah, em ${[...new Set(pieces.map((p) => p.material))].join(' e ')}, sob encomenda e nas cores que a cliente escolher. Cada bolsa é única.

- Site: ${home}
- Instagram: ${site.instagramUrl} (@${site.instagram})
- Encomendas: por mensagem direta no Instagram (${site.dmUrl})

## Peças
${pieces.map((p) => `- [${p.name}](${new URL(`/pecas/${pageSlug(p)}/`, home).href}): ${p.text.replace(/\s+/g, ' ').trim()}`).join('\n')}

## Perguntas frequentes
${faq.items.map((it) => `- ${it.q} ${it.a}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
