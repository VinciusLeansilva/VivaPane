import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CakeSlice, Home, LucideIcon, MessageCircle, ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useCartStore } from '../../store/useCartStore';
import { useSiteStore } from '../../store/useSiteStore';
import { buildDirectWhatsAppUrl } from '../../utils/whatsapp';

const ITEM_CLASS =
  'flex-1 flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition active:scale-95';

/** true enquanto o cardápio ocupa o meio da tela. */
function useIsMenuInView(pathname: string): boolean {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const menu = pathname === '/' ? document.getElementById('cardapio') : null;
    if (!menu) {
      setIsInView(false);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      rootMargin: '-45% 0px -45% 0px',
    });
    observer.observe(menu);
    return () => observer.disconnect();
  }, [pathname]);

  return isInView;
}

export const MobileTabBar: React.FC = () => {
  const { pathname } = useLocation();
  const { totalCount } = useCart();
  const openDrawer = useCartStore((s) => s.openDrawer);
  const business = useSiteStore((s) => s.business);
  const isMenuInView = useIsMenuInView(pathname);

  if (pathname.startsWith('/admin')) return null;

  const renderLink = (to: string, label: string, Icon: LucideIcon, isActive: boolean) => (
    <Link
      to={to}
      aria-current={isActive ? 'page' : undefined}
      className={`${ITEM_CLASS} ${isActive ? 'text-terracotta' : 'text-ink-muted'}`}
    >
      <Icon className="w-[22px] h-[22px]" strokeWidth={isActive ? 2.4 : 1.9} />
      {label}
    </Link>
  );

  return (
    <nav
      aria-label="Navegação do aplicativo"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-wheat/30 shadow-[0_-6px_24px_-12px_rgba(62,39,35,0.25)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-lg mx-auto h-16 px-2 flex items-stretch">
        {renderLink('/', 'Início', Home, pathname === '/' && !isMenuInView)}
        {renderLink('/#cardapio', 'Cardápio', UtensilsCrossed, isMenuInView)}

        <button
          type="button"
          onClick={openDrawer}
          data-cart-trigger
          aria-label={`Abrir pedido, quantidade: ${totalCount}`}
          className={`${ITEM_CLASS} text-coffee`}
        >
          <span className="relative -mt-7 w-14 h-14 rounded-full bg-coffee ring-4 ring-white flex items-center justify-center shadow-warm">
            <ShoppingBag className="w-6 h-6 text-wheat" />
            {totalCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[22px] h-[22px] px-1 rounded-full bg-terracotta text-white text-xs font-extrabold flex items-center justify-center ring-2 ring-white">
                {totalCount}
              </span>
            )}
          </span>
          <span className="-mt-0.5">Pedido</span>
        </button>

        {renderLink('/encomendas', 'Encomendas', CakeSlice, pathname === '/encomendas')}
        <a
          href={buildDirectWhatsAppUrl(undefined, business.whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${ITEM_CLASS} text-ink-muted`}
        >
          <MessageCircle className="w-[22px] h-[22px]" strokeWidth={1.9} />
          WhatsApp
        </a>
      </div>
    </nav>
  );
};
