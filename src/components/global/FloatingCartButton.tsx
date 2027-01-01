import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useCartStore } from '../../store/useCartStore';
import { formatCurrencyBRL } from '../../utils/whatsapp';

export const FloatingCartButton: React.FC = () => {
  const { pathname } = useLocation();
  const { totalCount, subtotal } = useCart();
  const isDrawerOpen = useCartStore((s) => s.isDrawerOpen);
  const openDrawer = useCartStore((s) => s.openDrawer);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <AnimatePresence>
      {!isDrawerOpen && (
        <motion.button
          type="button"
          onClick={openDrawer}
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.85, opacity: 0, y: 20 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label={
            totalCount > 0
              ? `Seu Pedido ${formatCurrencyBRL(subtotal)}, quantidade: ${totalCount}`
              : 'Montar Pedido, Carrinho'
          }
          className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-3 bg-coffee hover:bg-coffee-dark text-cream px-4 py-3.5 rounded-full shadow-warm border-2 border-wheat/40 transition-colors"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 text-wheat" />
            <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 rounded-full bg-terracotta text-white text-[11px] font-extrabold flex items-center justify-center shadow">
              {totalCount}
            </span>
          </div>

          <div className="text-left pr-1">
            <span className="block text-[11px] uppercase tracking-wider text-wheat-light font-semibold leading-none">
              {totalCount > 0 ? 'Seu Pedido' : 'Montar Pedido'}
            </span>
            <span className="block text-sm font-bold leading-tight mt-0.5">
              {totalCount > 0 ? formatCurrencyBRL(subtotal) : 'Carrinho'}
            </span>
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
};
