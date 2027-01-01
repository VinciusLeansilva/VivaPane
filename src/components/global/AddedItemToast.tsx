import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

export const AddedItemToast: React.FC = () => {
  const lastAddedToast = useCartStore((s) => s.lastAddedToast);
  const clearToast = useCartStore((s) => s.clearToast);
  const openDrawer = useCartStore((s) => s.openDrawer);

  useEffect(() => {
    if (!lastAddedToast) return;
    const timer = setTimeout(() => {
      clearToast();
    }, 3200);
    return () => clearTimeout(timer);
  }, [lastAddedToast, clearToast]);

  return (
    <div role="status" aria-live="polite">
      <AnimatePresence>
        {lastAddedToast && (
          <motion.div
            key={lastAddedToast.key}
            initial={{ opacity: 0, y: -24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-x-4 bottom-24 mb-[env(safe-area-inset-bottom)] sm:left-auto sm:w-96 lg:bottom-auto lg:top-24 lg:right-6 z-40 bg-coffee text-cream px-4 py-3 rounded-2xl shadow-warm border border-wheat/30 flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-wheat shrink-0" />
            <div className="text-xs sm:text-sm leading-snug flex-1">
              <span className="font-semibold text-wheat-light block">Adicionado ao pedido!</span>
              <span className="line-clamp-1 text-cream/90">{lastAddedToast.name}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                clearToast();
                openDrawer();
              }}
              className="shrink-0 inline-flex items-center gap-1 bg-wheat text-coffee font-bold text-xs px-2.5 py-1.5 rounded-xl hover:bg-wheat-light transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Ver
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
