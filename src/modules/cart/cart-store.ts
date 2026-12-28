"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { mergeGuestAndUserCarts } from "./cart-logic";
import { DEMO_CART_ITEMS } from "./cart-seed";
import { persistedCartSchema, type CartItem } from "./schemas";

interface CartStoreState {
  items: CartItem[];
  drawerOpen: boolean;
  couponCode: string | null;
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  setCouponCode: (code: string | null) => void;
  mergeWithServerItems: (serverItems: readonly CartItem[]) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
}

function mergePersistedCart(
  persisted: unknown,
  current: CartStoreState
): CartStoreState {
  const parsed = persistedCartSchema.safeParse(persisted);
  return parsed.success ? { ...current, ...parsed.data } : current;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [...DEMO_CART_ITEMS],
      drawerOpen: false,
      couponCode: null,
      addItem: (incoming) =>
        set((state) => {
          const idx = state.items.findIndex(
            (i) =>
              i.productId === incoming.productId &&
              i.variantId === incoming.variantId
          );
          if (idx === -1) {
            return { items: [incoming, ...state.items] };
          }
          const next = [...state.items];
          const existing = next[idx];
          if (!existing) return state;
          const combined = existing.quantity + incoming.quantity;
          const capped =
            existing.maxStock !== undefined
              ? Math.min(combined, existing.maxStock)
              : combined;
          next[idx] = { ...existing, quantity: Math.max(1, capped) };
          return { items: next };
        }),
      updateQuantity: (productId, variantId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (i) => !(i.productId === productId && i.variantId === variantId)
              ),
            };
          }
          return {
            items: state.items.map((item) => {
              if (item.productId !== productId || item.variantId !== variantId) {
                return item;
              }
              const capped =
                item.maxStock !== undefined
                  ? Math.min(quantity, item.maxStock)
                  : quantity;
              return { ...item, quantity: Math.max(1, capped) };
            }),
          };
        }),
      removeItem: (productId, variantId) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          ),
        })),
      setCouponCode: (couponCode) => set({ couponCode }),
      mergeWithServerItems: (serverItems) =>
        set((state) => ({
          items: mergeGuestAndUserCarts(state.items, serverItems),
        })),
      clearCart: () => set({ items: [], couponCode: null }),
      openDrawer: () => set({ drawerOpen: true }),
      closeDrawer: () => set({ drawerOpen: false }),
      toggleDrawer: () => set((state) => ({ drawerOpen: !state.drawerOpen })),
    }),
    {
      name: "muniiba-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
      }),
      merge: mergePersistedCart,
    }
  )
);
