import { BUSINESS_CONFIG } from '../config/business';

const ALLOWED_HOSTS = ['maps.google.com', 'www.google.com'];

/** Só incorpora mapas do Google; qualquer outro endereço cai no mapa padrão. */
export function getSafeMapsEmbedUrl(url: string): string {
  try {
    const { protocol, hostname } = new URL(url);
    if (protocol === 'https:' && ALLOWED_HOSTS.includes(hostname)) return url;
  } catch {
    // URL incompleta ou inválida: usa o mapa padrão
  }
  return BUSINESS_CONFIG.googleMapsEmbedUrl;
}
