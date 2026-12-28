"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { persistedWishlistSchema } from "./wishlist-schema";
import { DEFAULT_WISHLIST_IDS } from "./wishlist-seed";

interface WishlistStoreState {
  productIds: string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
  clear: () => void;
}

function toggleNewestFirst(productIds: string[], productId: string): string[] {
  return productIds.includes(productId)
    ? productIds.filter((id) => id !== productId)
    : [productId, ...productIds];
}

function mergePersistedWishlist(
  persisted: unknown,
  current: WishlistStoreState
): WishlistStoreState {
  const parsed = persistedWishlistSchema.safeParse(persisted);
  return parsed.success ? { ...current, ...parsed.data } : current;
}

export const useWishlistStore = create<WishlistStoreState>()(
  persist(
    (set, get) => ({
      productIds: [...DEFAULT_WISHLIST_IDS],
      toggle: (productId) =>
        set((state) => ({
          productIds: toggleNewestFirst(state.productIds, productId),
        })),
      has: (productId) => get().productIds.includes(productId),
      clear: () => set({ productIds: [] }),
    }),
    {
      name: "muniiba-wishlist-v1",
      storage: createJSONStorage(() => localStorage),
      merge: mergePersistedWishlist,
    }
  )
);
