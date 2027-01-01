import React from 'react';
import { Download } from 'lucide-react';
import { useInstallApp } from '../../hooks/useInstallApp';

export const InstallAppCard: React.FC = () => {
  const { install, needsManualInstall } = useInstallApp();
  if (!install && !needsManualInstall) return null;

  return (
    <section className="px-4 sm:px-6 py-8 bg-cream">
      <div className="max-w-xl mx-auto p-4 rounded-2xl bg-white border border-wheat/30 shadow-artisan flex items-center gap-4">
        <img src="/marca/icon-192.png" alt="" width={56} height={56} className="w-14 h-14 rounded-2xl" />
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-coffee">Viva Pane no seu celular</h2>
          <p className="text-xs text-ink-muted mt-0.5 leading-relaxed">
            {install
              ? 'Instale o app e peça com um toque, sem ocupar espaço.'
              : 'Toque em Compartilhar e depois em "Adicionar à Tela de Início".'}
          </p>
        </div>
        {install && (
          <button
            type="button"
            onClick={install}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white text-sm font-bold"
          >
            <Download className="w-4 h-4" />
            Instalar
          </button>
        )}
      </div>
    </section>
  );
};
