"use client";

import { useCallback, useEffect, useState } from "react";
import { useCartBag } from "@/modules/cart/hooks/useCartBag";
import { LANDING_TIMING } from "../constants";

export interface UseLandingBagResult {
  readonly bagCount: number;
  readonly lastAddedItemTitle: string | null;
  readonly addToBag: (productId: string, productTitle: string) => void;
  readonly dismissNotification: () => void;
}

export function useLandingBag(): UseLandingBagResult {
  const { bagCount, addProduct } = useCartBag();
  const [lastAddedItemTitle, setLastAddedItemTitle] = useState<string | null>(
    null
  );

  const addToBag = useCallback(
    (productId: string, productTitle: string) => {
      addProduct(productId);
      setLastAddedItemTitle(productTitle);
    },
    [addProduct]
  );

  const dismissNotification = useCallback(() => {
    setLastAddedItemTitle(null);
  }, []);

  useEffect(() => {
    if (!lastAddedItemTitle) {
      return;
    }
    const timer = window.setTimeout(() => {
      setLastAddedItemTitle(null);
    }, LANDING_TIMING.BAG_TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [lastAddedItemTitle]);

  return {
    bagCount,
    lastAddedItemTitle,
    addToBag,
    dismissNotification,
  };
}
