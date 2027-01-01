import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { BrandLogo } from '../global/BrandLogo';
import { OpenStatus } from '../global/OpenStatus';
import { useCart } from '../../hooks/useCart';
import { useCartStore } from '../../store/useCartStore';

export const ConversionTopBar: React.FC = () => {
  const { totalCount } = useCart();
  const openDrawer = useCartStore((s) => s.openDrawer);

  return (
    <header className="sticky top-0 z-40 bg-coffee text-cream border-b border-wheat/25 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 sm:gap-5">
          <Link to="/" title="Ir para o início">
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

        <div className="flex items-center gap-2">
          <OpenStatus variant="light" />

          <button
            type="button"
            onClick={openDrawer}
            data-cart-trigger
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-wheat hover:bg-wheat-light text-coffee font-extrabold text-xs sm:text-sm shadow transition-transform active:scale-95"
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
