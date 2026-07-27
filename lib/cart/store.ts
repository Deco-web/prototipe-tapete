"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productSlug: string;
  productName: string;
  variantId: string;
  size: string;
  color: string;
  priceCents: number;
  weightKg: number;
  image: string;
  qty: number;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeItem: (variantId: string) => void;
  setQty: (variantId: string, qty: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.variantId === item.variantId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.variantId === item.variantId ? { ...i, qty: i.qty + qty } : i,
              ),
            };
          }
          return { items: [...state.items, { ...item, qty }] };
        }),
      removeItem: (variantId) =>
        set((state) => ({ items: state.items.filter((i) => i.variantId !== variantId) })),
      setQty: (variantId, qty) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.variantId === variantId ? { ...i, qty } : i))
            .filter((i) => i.qty > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "tsc-cart" },
  ),
);

export function cartTotals(items: CartItem[]) {
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
  const totalCents = items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
  const totalWeightKg = items.reduce((sum, i) => sum + i.weightKg * i.qty, 0);
  return { totalItems, totalCents, totalWeightKg };
}
