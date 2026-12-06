import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../../config/business';

export const RouteMetadataManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  useEffect(() => {
    if (pathname === '/encomendas') {
      document.title = `Encomendas de Bolos, Kits Café e Salgados | ${BUSINESS_CONFIG.name} — Itinga, Araquari`;
    } else {
      document.title = `${BUSINESS_CONFIG.name} | Pães Quentinhos, Confeitaria e Encomendas no Itinga, Araquari - SC`;
    }
  }, [pathname]);

  return null;
};
