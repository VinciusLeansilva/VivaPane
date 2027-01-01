import type { Plugin } from 'vite';
import { BUSINESS_CONFIG } from '../src/config/business';
import { ENCOMENDAS_METADATA, HOME_METADATA, PageMetadata, SITE_URL } from '../src/config/pages';
import { buildStructuredData } from '../src/utils/structuredData';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function buildHeadTags(page: PageMetadata): string {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    '<meta name="robots" content="index, follow" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<link rel="canonical" href="${SITE_URL}${page.path}" />`,
    `<meta property="og:url" content="${SITE_URL}${page.path}" />`,
    `<script type="application/ld+json">${buildStructuredData(BUSINESS_CONFIG)}</script>`,
  ];
  return tags.join('\n    ');
}

const ADMIN_HEAD = `<title>Painel Administrador | ${BUSINESS_CONFIG.name}</title>
    <meta name="robots" content="noindex, nofollow" />`;

const PLACEHOLDER = '<!--seo-head-->';

/**
 * Gera um HTML por página: WhatsApp e Instagram não executam JavaScript,
 * então título e descrição precisam estar prontos no arquivo.
 */
export function seoPlugin(): Plugin {
  return {
    name: 'viva-pane-seo',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // No build, o marcador é trocado em generateBundle, uma vez por página
        return ctx.server ? html.replace(PLACEHOLDER, buildHeadTags(HOME_METADATA)) : html;
      },
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') this.error('index.html não encontrado no build');
        const template = String(index.source);
        if (!template.includes(PLACEHOLDER)) this.error(`Falta ${PLACEHOLDER} no index.html`);
        const render = (head: string) => template.replace(PLACEHOLDER, () => head);
        const emit = (fileName: string, source: string) =>
          this.emitFile({ type: 'asset', fileName, source });

        index.source = render(buildHeadTags(HOME_METADATA));
        emit('encomendas.html', render(buildHeadTags(ENCOMENDAS_METADATA)));
        emit('admin.html', render(ADMIN_HEAD));

        const urls = [HOME_METADATA, ENCOMENDAS_METADATA]
          .map((page) => `  <url><loc>${SITE_URL}${page.path}</loc></url>`)
          .join('\n');
        emit(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        );
        emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
      },
    },
  };
}
