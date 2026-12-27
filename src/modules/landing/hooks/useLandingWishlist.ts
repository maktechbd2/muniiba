"use client";

import { useCallback, useState } from "react";
import { toggleIdInSet } from "../utils";

export interface UseLandingWishlistResult {
  readonly wishlistCount: number;
  readonly isWishlisted: (productId: string) => boolean;
  readonly toggleWishlist: (productId: string) => void;
}

export function useLandingWishlist(
  initialIds: readonly string[] = []
): UseLandingWishlistResult {
  const [wishlistedIds, setWishlistedIds] = useState<ReadonlySet<string>>(
    () => new Set(initialIds)
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistedIds((current) => toggleIdInSet(current, productId));
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistedIds.has(productId),
    [wishlistedIds]
  );

  return {
    wishlistCount: wishlistedIds.size,
    isWishlisted,
    toggleWishlist,
  };
}
