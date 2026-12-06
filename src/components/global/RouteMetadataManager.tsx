import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteStore } from '../../store/useSiteStore';

export const RouteMetadataManager = () => {
  const { pathname, hash } = useLocation();
  const businessName = useSiteStore((s) => s.business.name);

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
    if (pathname.startsWith('/admin')) {
      document.title = `Painel Administrador | ${businessName}`;
    } else if (pathname === '/encomendas') {
      document.title = `Encomendas de Bolos, Kits Café e Salgados | ${businessName} — Itinga, Araquari`;
    } else {
      document.title = `${businessName} | Pães Quentinhos, Confeitaria e Encomendas no Itinga, Araquari - SC`;
    }
  }, [pathname, businessName]);

  return null;
};
