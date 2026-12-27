"use client";

import { useCallback, useState } from "react";
import { toggleAbayaIdInSet } from "../utils";

export interface AbayasWishlistState {
  readonly wishlistCount: number;
  readonly isWishlisted: (productId: string) => boolean;
  readonly toggleWishlist: (productId: string) => void;
}

export function useAbayasWishlist(
  initialIds: readonly string[] = []
): AbayasWishlistState {
  const [wishlistedIds, setWishlistedIds] = useState<ReadonlySet<string>>(
    () => new Set(initialIds)
  );

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistedIds((current) => toggleAbayaIdInSet(current, productId));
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
