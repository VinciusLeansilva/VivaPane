import React, { useState } from 'react';
import { Loader2, Undo2, UploadCloud } from 'lucide-react';
import { fetchPublishedContent, publishContent } from '../../services/publishing';
import { getSiteSnapshot, useSiteStore } from '../../store/useSiteStore';

interface PublishBarProps {
  /** O que falta para publicar, ou null quando a publicação está ativa. */
  setupProblem: string | null;
  onNotify: (msg: string) => void;
}

export const PublishBar: React.FC<PublishBarProps> = ({ setupProblem, onNotify }) => {
  const hasDraft = useSiteStore((s) => s.hasDraft);
  const publishedVersion = useSiteStore((s) => s.publishedVersion);
  const applyPublished = useSiteStore((s) => s.applyPublished);
  const finishPublishing = useSiteStore((s) => s.finishPublishing);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    setError(null);
    setIsBusy(true);
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo deu errado. Tente de novo.');
    } finally {
      setIsBusy(false);
    }
  };

  const handlePublish = () =>
    run(async () => {
      const sent = getSiteSnapshot();
      finishPublishing(await publishContent(sent, publishedVersion), sent);
      onNotify('Publicado! Os clientes já veem as alterações.');
    });

  const handleDiscard = () => {
    if (!window.confirm('Descartar as alterações não publicadas e voltar ao que está no ar?')) return;
    void run(async () => {
      applyPublished(await fetchPublishedContent());
      onNotify('Rascunho descartado.');
    });
  };

  if (setupProblem) {
    return (
      <p className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 text-sm">
        <strong>As alterações ficam só neste navegador.</strong> Os clientes não as veem porque a
        publicação ainda não está ativa. {setupProblem}
      </p>
    );
  }

  return (
    <div
      className={`mb-6 p-4 rounded-2xl border ${
        hasDraft ? 'bg-amber-50 border-amber-300' : 'bg-white border-wheat/30'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p role="status" className="text-sm text-coffee">
          {hasDraft ? (
            <>
              <strong>Há alterações não publicadas.</strong> Só você as vê, neste navegador.
            </>
          ) : (
            'Tudo publicado. O site mostra exatamente o que está aqui.'
          )}
        </p>

        {hasDraft && (
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              disabled={isBusy}
              onClick={handleDiscard}
              className="px-4 py-2.5 rounded-xl bg-white border border-wheat/40 text-coffee font-bold text-sm flex items-center gap-1.5 disabled:opacity-60"
            >
              <Undo2 className="w-4 h-4" />
              Descartar
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={handlePublish}
              className="px-5 py-2.5 rounded-xl bg-[#0F7A3B] hover:bg-[#0C6431] text-white font-extrabold text-sm flex items-center gap-1.5 disabled:opacity-60"
            >
              {isBusy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <UploadCloud className="w-4 h-4" />
              )}
              {isBusy ? 'Aguarde...' : 'Publicar no site'}
            </button>
          </div>
        )}
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
};
