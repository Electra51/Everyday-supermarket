import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { CartLine, CartProduct } from '@/types';
import { getMaxQuantity } from '@/utils/product';

export interface AddLineInput {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  discountPercentage: number;
  category?: string;
  brand?: string;
  stock?: number;
}

interface CartState {
  items: CartLine[];
  /** True once the demo server cart has been applied (or the user has cleared it). */
  isInitialized: boolean;
  addItem: (line: AddLineInput, quantity?: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clear: () => void;
  hydrateFromServer: (products: readonly CartProduct[]) => void;
}

function clampQuantity(quantity: number, stock?: number): number {
  return Math.min(Math.max(Math.trunc(quantity), 1), getMaxQuantity(stock));
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isInitialized: false,

      addItem: (line, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((item) => item.id === line.id);

          if (existing) {
            return {
              isInitialized: true,
              items: state.items.map((item) =>
                item.id === line.id
                  ? {
                      ...item,
                      quantity: clampQuantity(
                        item.quantity + quantity,
                        item.stock ?? line.stock,
                      ),
                    }
                  : item,
              ),
            };
          }

          return {
            isInitialized: true,
            items: [
              ...state.items,
              { ...line, quantity: clampQuantity(quantity, line.stock) },
            ],
          };
        });
      },

      setQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId
              ? { ...item, quantity: clampQuantity(quantity, item.stock) }
              : item,
          ),
        }));
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },

      clear: () => {
        set({ items: [], isInitialized: true });
      },

      hydrateFromServer: (products) => {
        set((state) => {
          if (state.isInitialized) {
            return state;
          }

          const items: CartLine[] = products.map((product) => ({
            id: product.id,
            title: product.title,
            price: product.price,
            quantity: product.quantity,
            thumbnail: product.thumbnail,
            discountPercentage: product.discountPercentage,
          }));

          return { items, isInitialized: true };
        });
      },
    }),
    {
      name: 'family-supermarket-cart-v1',
      partialize: (state) => ({
        items: state.items,
        isInitialized: state.isInitialized,
      }),
    },
  ),
);
