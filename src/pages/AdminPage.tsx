import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Image,
  Lock,
  LogOut,
  MessageSquareHeart,
  Package,
  Settings,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '../components/global/BrandLogo';
import { useStorageStatus } from '../store/safeStorage';
import { useSiteStore } from '../store/useSiteStore';
import { ApiUnavailableError, getAdminSession, login, logout } from '../services/publishing';
import { AdminServerContext } from '../components/admin/adminServerContext';
import { PublishBar } from '../components/admin/PublishBar';
import { AdminProductsTab } from '../components/admin/AdminProductsTab';
import { AdminKitsTab } from '../components/admin/AdminKitsTab';
import { AdminVisualsAndCategoriesTab } from '../components/admin/AdminVisualsAndCategoriesTab';
import { AdminSocialTestimonialsFaqTab } from '../components/admin/AdminSocialTestimonialsFaqTab';
import { AdminBusinessAndBackupTab } from '../components/admin/AdminBusinessAndBackupTab';

type AdminTabId = 'produtos' | 'kits' | 'capas' | 'conteudo' | 'padaria';

const SESSION_AUTH_KEY = 'viva_pane_admin_unlocked';

export const AdminPage: React.FC = () => {
  const adminPassword = useSiteStore((s) => s.adminPassword);
  const saveFailed = useStorageStatus((s) => s.saveFailed);
  const products = useSiteStore((s) => s.products);
  const specialKits = useSiteStore((s) => s.specialKits);

  // undefined = ainda consultando o servidor
  const [setupProblem, setSetupProblem] = useState<string | null | undefined>(undefined);
  const isServerLogin = setupProblem === null;
  const [connectionError, setConnectionError] = useState<string | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTabId>('produtos');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const isLocallyUnlocked = () => sessionStorage.getItem(SESSION_AUTH_KEY) === 'true';
    getAdminSession()
      .then((session) => {
        setSetupProblem(session.setupProblem);
        setIsUnlocked(session.setupProblem ? isLocallyUnlocked() : session.authenticated);
      })
      .catch((error: Error) => {
        // Uma falha passageira não pode trocar a senha do servidor pela local
        if (!(error instanceof ApiUnavailableError)) {
          setConnectionError(error.message);
          return;
        }
        setSetupProblem(error.message);
        setIsUnlocked(isLocallyUnlocked());
      });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    try {
      if (isServerLogin) {
        await login(passwordInput);
      } else if (passwordInput.trim() === adminPassword) {
        sessionStorage.setItem(SESSION_AUTH_KEY, 'true');
      } else {
        throw new Error('Senha incorreta. Tente novamente.');
      }
      setIsUnlocked(true);
      setPasswordInput('');
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Não foi possível entrar.');
    }
  };

  const handleLogout = async () => {
    try {
      if (isServerLogin) await logout();
      sessionStorage.removeItem(SESSION_AUTH_KEY);
      setIsUnlocked(false);
    } catch {
      window.alert('Não foi possível sair. Verifique a internet e tente de novo.');
    }
  };

  if (setupProblem === undefined) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        {connectionError ? (
          <div role="alert" className="text-center space-y-4 p-6">
            <p className="text-sm text-coffee font-semibold">{connectionError}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-coffee text-cream font-bold text-sm"
            >
              Tentar de novo
            </button>
          </div>
        ) : (
          <p role="status" className="text-sm text-ink-muted">
            Abrindo o painel...
          </p>
        )}
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-coffee via-coffee-dark to-[#1E1210] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-cream rounded-3xl max-w-md w-full p-7 sm:p-8 border border-wheat/35 shadow-2xl space-y-6"
        >
          <div className="flex flex-col items-center text-center space-y-3">
            <BrandLogo subtitle="Painel Administrador" />
            <p className="text-xs sm:text-sm text-ink-muted">
              Gerencie produtos, fotos, preços, kits de encomenda, horários e endereço da Viva Pane.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="login-campo-1" className="block text-xs font-bold text-coffee mb-1.5">
                Senha do Administrador
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-terracotta absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-campo-1"
                  type="password"
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Digite a senha de acesso..."
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-wheat/45 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta"
                />
              </div>
            </div>

            {loginError && (
              <p role="alert" className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3 py-2 rounded-xl">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-terracotta hover:bg-terracotta-hover text-white font-extrabold text-sm shadow-md transition-colors"
            >
              Entrar no Painel
            </button>
          </form>

          <div className="pt-3 border-t border-wheat/25 text-center">
            <Link
              to="/"
              className="text-xs font-bold text-coffee hover:text-terracotta transition-colors"
            >
              ← Voltar para o site público
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Não confirma como salvo o que o navegador recusou gravar
  const notify = (message: string) => {
    if (!useStorageStatus.getState().saveFailed) setToastMessage(message);
  };

  const TABS: { id: AdminTabId; label: string; icon: React.ElementType; count?: number }[] = [
    { id: 'produtos', label: 'Produtos do Cardápio', icon: Package, count: products.length },
    { id: 'kits', label: 'Kits & Encomendas', icon: Sparkles, count: specialKits.length },
    { id: 'capas', label: 'Fotos de Capa & Categorias', icon: Image },
    { id: 'conteudo', label: 'Galeria, Depoimentos & FAQ', icon: MessageSquareHeart },
    { id: 'padaria', label: 'Endereço, Horários & Backup', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Toast de Confirmação */}
      <div role="status" aria-live="polite">
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-4 inset-x-4 sm:left-auto z-50 bg-[#1B7F43] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-bold border border-white/20"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Topbar do Painel */}
      <header className="sticky top-0 z-40 bg-coffee text-cream border-b border-wheat/25 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <h1 className="sr-only">Painel do administrador</h1>
          <Link to="/" title="Ir para o site">
            <BrandLogo variant="light" subtitle="Gestão Administrativa" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-wheat-light transition-colors"
            >
              <span>Ver Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/encomendas"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-terracotta hover:bg-terracotta-hover text-xs font-bold text-white transition-colors"
            >
              <span>Ver /encomendas</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              title="Sair do painel"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-red-500/25 text-xs font-semibold text-cream/85 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navegação por Abas */}
      <div className="bg-cream-warm border-b border-wheat/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all ${
                  active
                    ? 'bg-coffee text-cream shadow-sm'
                    : 'bg-white text-coffee hover:bg-wheat/25 border border-wheat/30'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-wheat' : 'text-terracotta'}`} />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold ${
                      active ? 'bg-wheat text-coffee' : 'bg-cream-warm text-coffee'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Área Principal */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {saveFailed && (
          <p
            role="alert"
            className="mb-4 p-4 rounded-2xl bg-red-50 border border-red-300 text-red-800 text-sm font-semibold"
          >
            A última alteração NÃO foi salva: o navegador está sem espaço, provavelmente por excesso
            de fotos enviadas. Exporte um backup e troque algumas fotos por links antes de continuar.
          </p>
        )}
        <PublishBar setupProblem={setupProblem} onNotify={notify} />
        <AdminServerContext.Provider value={isServerLogin}>
          {activeTab === 'produtos' && <AdminProductsTab onNotify={notify} />}
          {activeTab === 'kits' && <AdminKitsTab onNotify={notify} />}
          {activeTab === 'capas' && (
            <AdminVisualsAndCategoriesTab onNotify={notify} />
          )}
          {activeTab === 'conteudo' && (
            <AdminSocialTestimonialsFaqTab onNotify={notify} />
          )}
          {activeTab === 'padaria' && (
            <AdminBusinessAndBackupTab isServerLogin={isServerLogin} onNotify={notify} />
          )}
        </AdminServerContext.Provider>
      </main>
    </div>
  );
};
