import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { CartEntry, CustomerOrderForm } from '../types';
import { getNextOpenDate, toLocalISODate } from '../utils/schedule';
import { createSafeStorage } from './safeStorage';
import { useSiteStore } from './useSiteStore';

interface CartStoreState {
  items: CartEntry[];
  isDrawerOpen: boolean;
  lastAddedToast: { name: string; key: number } | null;
  customer: CustomerOrderForm;

  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: { id: string; name: string }, openAfterAdd?: boolean) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  updateCustomer: (patch: Partial<CustomerOrderForm>) => void;
  clearToast: () => void;
}

const getDefaultDate = () => getNextOpenDate(useSiteStore.getState().business.hoursList);

function restoreItems(raw: unknown): CartEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item) =>
        typeof item?.id === 'string' && Number.isInteger(item.quantity) && item.quantity > 0
    )
    .map((item) => ({ id: item.id, name: String(item.name ?? 'Item'), quantity: item.quantity }));
}

function restoreCustomer(raw: unknown, defaults: CustomerOrderForm): CustomerOrderForm {
  const saved = (raw ?? {}) as Record<string, unknown>;
  const text = (key: keyof CustomerOrderForm) =>
    typeof saved[key] === 'string' ? (saved[key] as string) : defaults[key];
  const desiredDate = text('desiredDate');

  return {
    customerName: text('customerName'),
    fulfillment: saved.fulfillment === 'entrega' ? 'entrega' : 'retirada',
    addressNote: text('addressNote'),
    // Data salva numa visita anterior pode já ter passado
    desiredDate: desiredDate < toLocalISODate(new Date()) ? defaults.desiredDate : desiredDate,
    desiredTime: text('desiredTime'),
    notes: text('notes'),
  };
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [],
      isDrawerOpen: false,
      lastAddedToast: null,
      customer: {
        customerName: '',
        fulfillment: 'retirada',
        addressNote: '',
        desiredDate: getDefaultDate(),
        desiredTime: '09:00',
        notes: '',
      },

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      addItem: ({ id, name }, openAfterAdd = false) =>
        set((state) => {
          const exists = state.items.some((i) => i.id === id);
          return {
            items: exists
              ? state.items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
              : [...state.items, { id, name, quantity: 1 }],
            isDrawerOpen: openAfterAdd ? true : state.isDrawerOpen,
            lastAddedToast: { name, key: Date.now() },
          };
        }),

      incrementItem: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        })),

      decrementItem: (id) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.id === id ? { ...item, quantity: item.quantity - 1 } : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ items: [] }),

      updateCustomer: (patch) =>
        set((state) => ({
          customer: { ...state.customer, ...patch },
        })),

      clearToast: () => set({ lastAddedToast: null }),
    }),
    {
      name: 'viva-pane-cart-v1',
      storage: createJSONStorage(() => createSafeStorage()),
      partialize: (state) => ({
        items: state.items,
        customer: state.customer,
      }),
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Record<string, unknown>;
        return {
          ...current,
          items: restoreItems(saved.items),
          customer: restoreCustomer(saved.customer, current.customer),
        };
      },
    }
  )
);
