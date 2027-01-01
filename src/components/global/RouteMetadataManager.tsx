import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ENCOMENDAS_METADATA, HOME_METADATA, SITE_URL } from '../../config/pages';
import { useSiteStore } from '../../store/useSiteStore';
import { buildStructuredData } from '../../utils/structuredData';

function setAttribute(selector: string, attribute: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

export const RouteMetadataManager = () => {
  const { pathname, hash, key } = useLocation();
  const business = useSiteStore((s) => s.business);

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));
      if (element) {
        element.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0 });
    // key muda a cada toque, mesmo quando o destino é a mesma seção
  }, [pathname, hash, key]);

  useEffect(() => {
    if (pathname.startsWith('/admin')) {
      document.title = `Painel Administrador | ${business.name}`;
      return;
    }
    setAttribute(
      'meta[name="theme-color"]',
      'content',
      pathname === '/encomendas' ? '#3E2723' : '#FAF6F0'
    );
    const page = pathname === '/encomendas' ? ENCOMENDAS_METADATA : HOME_METADATA;
    document.title = page.title;
    setAttribute('meta[name="description"]', 'content', page.description);
    setAttribute('link[rel="canonical"]', 'href', `${SITE_URL}${page.path}`);
  }, [pathname, business.name]);

  // Mantém os dados lidos pelo Google iguais aos publicados pelo painel
  useEffect(() => {
    const script = document.head.querySelector('script[type="application/ld+json"]');
    if (script) script.textContent = buildStructuredData(business);
  }, [business]);

  return null;
};
