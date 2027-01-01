import { useEffect } from 'react';
import { fetchPublishedContent } from '../../services/publishing';
import { useSiteStore } from '../../store/useSiteStore';

/** Busca o conteúdo publicado e o aplica, sem tocar em um rascunho em edição. */
export const PublishedContentLoader = () => {
  useEffect(() => {
    const load = async () => {
      try {
        const published = await fetchPublishedContent();
        const { hasDraft, publishedVersion, applyPublished } = useSiteStore.getState();
        if (published.version && published.version !== publishedVersion && !hasDraft) {
          applyPublished(published);
        }
      } catch (error) {
        // O site segue com o último conteúdo conhecido
        console.warn('Conteúdo publicado não carregado:', error);
      }
    };
    void load();
  }, []);

  return null;
};
