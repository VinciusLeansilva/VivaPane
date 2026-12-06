import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { BrandLogo } from '../global/BrandLogo';
import { useCartStore } from '../../store/useCartStore';

export const ConversionTopBar: React.FC = () => {
  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-coffee text-cream border-b border-wheat/25 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link to="/" aria-label="Viva Pane Panificadora">
            <BrandLogo variant="light" subtitle="Central de Encomendas" />
          </Link>

          <Link
            to="/"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-cream/75 hover:text-wheat transition-colors px-3 py-1.5 rounded-full bg-white/5 border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voltar ao Site
          </Link>
        </div>

        {/* Status ao vivo */}
        <div className="hidden lg:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-wheat/30 text-xs font-semibold text-wheat-light">
          <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-pulse" />
          Encomendas Abertas • Itinga (Próx. ao Albino)
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="md:hidden inline-flex items-center gap-1 text-xs font-semibold text-cream/80 hover:text-wheat px-2.5 py-2 rounded-xl bg-white/5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Site
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-wheat hover:bg-wheat-light text-coffee font-extrabold text-xs sm:text-sm shadow transition-transform active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Ver Meu Pedido</span>
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-coffee text-wheat-light text-xs font-extrabold flex items-center justify-center">
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
