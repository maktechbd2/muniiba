"use client";

import { useWishlist } from "@/modules/customers/use-wishlist";

export interface UseLandingWishlistResult {
  readonly wishlistCount: number;
  readonly isWishlisted: (productId: string) => boolean;
  readonly toggleWishlist: (productId: string) => void;
}

export function useLandingWishlist(): UseLandingWishlistResult {
  return useWishlist();
}
