"use client";

import { useWishlist } from "@/modules/customers/use-wishlist";

export interface AbayasWishlistState {
  readonly wishlistCount: number;
  readonly isWishlisted: (productId: string) => boolean;
  readonly toggleWishlist: (productId: string) => void;
}

export function useAbayasWishlist(): AbayasWishlistState {
  return useWishlist();
}
