import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, CustomerOrderForm } from '../types';

interface AddItemInput {
  id: string;
  name: string;
  price: number;
  unitLabel?: string;
  image: string;
  isKit?: boolean;
}

interface CartStoreState {
  items: CartItem[];
  isDrawerOpen: boolean;
  lastAddedToast: string | null;
  customer: CustomerOrderForm;

  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: AddItemInput, openAfterAdd?: boolean) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  updateCustomer: (patch: Partial<CustomerOrderForm>) => void;
  clearToast: () => void;
}

const getDefaultNextOpenDate = (): string => {
  const next = new Date();
  next.setDate(next.getDate() + 1);
  // Se amanhã cair num domingo (fechado), sugere segunda-feira por padrão
  if (next.getDay() === 0) {
    next.setDate(next.getDate() + 1);
  }
  return next.toISOString().split('T')[0];
};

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
        desiredDate: getDefaultNextOpenDate(),
        desiredTime: '09:00',
        notes: '',
      },

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      addItem: (product, openAfterAdd = false) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          const updatedItems = existing
            ? state.items.map((i) =>
                i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
              )
            : [...state.items, { ...product, quantity: 1 }];

          return {
            items: updatedItems,
            isDrawerOpen: openAfterAdd ? true : state.isDrawerOpen,
            lastAddedToast: product.name,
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
      partialize: (state) => ({
        items: state.items,
        customer: state.customer,
      }),
    }
  )
);
