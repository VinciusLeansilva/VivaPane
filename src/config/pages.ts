/**
 * Endereço público do site, sem barra no final. Usado no link canônico, no
 * sitemap e no compartilhamento. ATUALIZAR ao conectar um domínio próprio.
 */
export const SITE_URL = 'https://agreeable-aqua-opossum-76.hostingersite.com';

export interface PageMetadata {
  path: string;
  title: string;
  description: string;
}

/** Título e descrição de cada página, usados no HTML gerado e na navegação. */
export const HOME_METADATA: PageMetadata = {
  path: '/',
  title: 'Viva Pane Panificadora | Pães, Bolos e Encomendas no Itinga, Araquari - SC',
  description:
    'Viva Pane Panificadora no Bairro Itinga, Araquari - SC. Pães, confeitaria, salgados, kits de café e bolos sob encomenda pelo WhatsApp.',
};

export const ENCOMENDAS_METADATA: PageMetadata = {
  path: '/encomendas',
  title: 'Encomendas de Bolos, Kits de Café e Salgados | Viva Pane — Itinga, Araquari',
  description:
    'Encomende bolos festivos, kits de café e centos de salgados na Viva Pane, no Itinga, Araquari - SC. Monte o pedido online e confirme pelo WhatsApp.',
};
