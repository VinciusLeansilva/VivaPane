import { useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useSiteStore } from '../store/useSiteStore';
import { ResolvedCart, resolveCart } from '../utils/cart';

export function useCart(): ResolvedCart {
  const entries = useCartStore((s) => s.items);
  const products = useSiteStore((s) => s.products);
  const kits = useSiteStore((s) => s.specialKits);
  return useMemo(() => resolveCart(entries, products, kits), [entries, products, kits]);
}
