import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { changePassword } from '../../services/publishing';
import { useSiteStore } from '../../store/useSiteStore';

interface AdminPasswordCardProps {
  /** true quando a senha é conferida pelo servidor, não só neste navegador. */
  isServerLogin: boolean;
  onNotify: (msg: string) => void;
}

const INPUT_CLASS = 'w-full px-3.5 py-2.5 rounded-xl border border-wheat-dark text-sm';
const LABEL_CLASS = 'block text-xs font-bold text-coffee mb-1';

export const AdminPasswordCard: React.FC<AdminPasswordCardProps> = ({
  isServerLogin,
  onNotify,
}) => {
  const setAdminPassword = useSiteStore((s) => s.setAdminPassword);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [error, setError] = useState<string | null>(null);
  const minLength = isServerLogin ? 12 : 4;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (next.trim().length < minLength) {
      setError(`Escolha uma senha com pelo menos ${minLength} caracteres.`);
      return;
    }
    try {
      if (isServerLogin) await changePassword(current, next.trim());
      else setAdminPassword(next.trim());
      setCurrent('');
      setNext('');
      onNotify('Nova senha do painel salva com sucesso!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível trocar a senha.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-wheat/30 shadow-artisan space-y-4">
      <h3 className="font-display font-bold text-xl text-coffee flex items-center gap-2">
        <KeyRound className="w-5 h-5 text-terracotta" />
        Senha de Acesso do Administrador
      </h3>
      <p className="text-xs text-ink-muted leading-relaxed">
        {isServerLogin
          ? 'Vale para todos os aparelhos. Ao trocar, os outros acessos abertos são encerrados.'
          : 'Por enquanto é só uma trava de tela neste navegador, não uma proteção de verdade.'}
      </p>

      <form onSubmit={handleSubmit} className="space-y-3">
        {isServerLogin && (
          <div>
            <label htmlFor="senha-atual" className={LABEL_CLASS}>
              Senha atual
            </label>
            <input
              id="senha-atual"
              type="password"
              autoComplete="current-password"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        )}
        <div>
          <label htmlFor="senha-nova" className={LABEL_CLASS}>
            Nova senha
          </label>
          <input
            id="senha-nova"
            type="password"
            autoComplete="new-password"
            value={next}
            onChange={(e) => setNext(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        {error && (
          <p role="alert" className="text-xs font-semibold text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-coffee hover:bg-coffee-light text-cream font-bold text-sm"
        >
          Atualizar Senha
        </button>
      </form>
    </div>
  );
};
