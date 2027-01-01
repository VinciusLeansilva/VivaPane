import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, Menu, ShoppingBag, Sparkles, X } from 'lucide-react';
import { BrandLogo } from '../global/BrandLogo';
import { OpenStatus } from '../global/OpenStatus';
import { useCart } from '../../hooks/useCart';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Localização', href: '#localizacao' },
];

export const HeaderMain: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount } = useCart();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const business = useSiteStore((s) => s.business);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-cream/85 backdrop-blur-md border-b border-wheat/25 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3">
        <a href="#inicio" title="Ir ao topo">
          <BrandLogo />
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Menu principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink/85 hover:text-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ações à Direita */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <OpenStatus />
          <Link
            to="/encomendas"
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-terracotta hover:bg-terracotta-hover text-white font-bold text-xs sm:text-sm shadow-sm transition-all hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            Encomendas & Kits
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            data-cart-trigger
            aria-label={`Pedido ${totalCount} ${totalCount === 1 ? 'item' : 'itens'}`}
            className="relative hidden lg:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-coffee hover:bg-coffee-light text-cream text-sm font-semibold transition-colors"
          >
            <ShoppingBag className="w-4 h-4 text-wheat" />
            <span className="hidden md:inline">Pedido</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-wheat text-coffee text-xs font-extrabold flex items-center justify-center">
              {totalCount}
            </span>
          </button>

          {/* Botão Menu Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            ref={menuButtonRef}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden p-2.5 rounded-full bg-cream-warm text-coffee"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Drawer Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-cream border-b border-wheat/30 shadow-lg"
          >
            <div className="px-5 py-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-base font-semibold text-coffee hover:text-terracotta border-b border-wheat/15"
                >
                  {link.label}
                </a>
              ))}

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  to="/encomendas"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 px-4 rounded-2xl bg-terracotta text-white font-bold text-center text-sm flex items-center justify-center gap-2 shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  Encomendas & Kits p/ Festas
                </Link>

                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-2xl bg-cream-warm text-coffee font-semibold text-center text-sm flex items-center justify-center gap-2"
                >
                  <Instagram className="w-4 h-4 text-terracotta" />
                  Siga {business.instagramHandle}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
