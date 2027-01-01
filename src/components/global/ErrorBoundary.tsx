import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Evita tela branca: mostra uma saída quando algum componente falha. */
export class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Erro ao exibir o site:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-screen bg-cream flex items-center justify-center p-6">
        <div role="alert" className="max-w-md text-center space-y-4">
          <h1 className="font-display font-bold text-2xl text-coffee">
            Não conseguimos abrir esta página
          </h1>
          <p className="text-sm text-ink-muted">
            Recarregue para tentar de novo. Se continuar, chame a padaria pelo WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-3 rounded-xl bg-coffee text-cream font-bold text-sm"
          >
            Recarregar página
          </button>
        </div>
      </main>
    );
  }
}
