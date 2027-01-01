import { CartEntry, CartItem, ProductItem, SpecialKitItem } from '../types';

export interface ResolvedCart {
  lines: CartItem[];
  unavailable: CartEntry[];
  totalCount: number;
  subtotal: number;
}

/** Cruza o carrinho com o catálogo atual: preço e nome nunca ficam desatualizados. */
export function resolveCart(
  entries: CartEntry[],
  products: ProductItem[],
  kits: SpecialKitItem[]
): ResolvedCart {
  const catalog = new Map<string, ProductItem | SpecialKitItem>();
  [...products, ...kits].forEach((item) => {
    if (item.active !== false) catalog.set(item.id, item);
  });

  const lines: CartItem[] = [];
  const unavailable: CartEntry[] = [];
  entries.forEach((entry) => {
    const item = catalog.get(entry.id);
    if (!item) {
      unavailable.push(entry);
      return;
    }
    lines.push({
      id: item.id,
      name: item.name,
      price: item.price,
      unitLabel: item.unitLabel,
      image: item.image,
      quantity: entry.quantity,
    });
  });

  return {
    lines,
    unavailable,
    totalCount: lines.reduce((acc, line) => acc + line.quantity, 0),
    subtotal: lines.reduce((acc, line) => acc + line.price * line.quantity, 0),
  };
}
