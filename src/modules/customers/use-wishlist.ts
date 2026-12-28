"use client";

import { useCallback } from "react";
import { useWishlistStore } from "./wishlist-store";

export interface UseWishlistResult {
  readonly productIds: readonly string[];
  readonly wishlistCount: number;
  readonly isWishlisted: (productId: string) => boolean;
  readonly toggleWishlist: (productId: string) => void;
}

export function useWishlist(): UseWishlistResult {
  const productIds = useWishlistStore((state) => state.productIds);
  const toggleWishlist = useWishlistStore((state) => state.toggle);

  const isWishlisted = useCallback(
    (productId: string) => productIds.includes(productId),
    [productIds]
  );

  return {
    productIds,
    wishlistCount: productIds.length,
    isWishlisted,
    toggleWishlist,
  };
}
