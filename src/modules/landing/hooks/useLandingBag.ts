"use client";

import { useCallback, useEffect, useState } from "react";
import { LANDING_COUNTS, LANDING_TIMING } from "../constants";

export interface UseLandingBagResult {
  readonly bagCount: number;
  readonly lastAddedItemTitle: string | null;
  readonly addToBag: (productId: string, productTitle: string) => void;
  readonly dismissNotification: () => void;
}

function sumQuantities(items: ReadonlyMap<string, number>): number {
  let total = LANDING_COUNTS.EMPTY_COUNT;
  for (const quantity of items.values()) {
    total += quantity;
  }
  return total;
}

export function useLandingBag(): UseLandingBagResult {
  const [quantities, setQuantities] = useState<ReadonlyMap<string, number>>(
    () => new Map()
  );
  const [lastAddedItemTitle, setLastAddedItemTitle] = useState<string | null>(
    null
  );

  const addToBag = useCallback((productId: string, productTitle: string) => {
    setQuantities((current) => {
      const next = new Map(current);
      const previous = next.get(productId) ?? LANDING_COUNTS.EMPTY_COUNT;
      next.set(productId, previous + LANDING_COUNTS.INCREMENT_STEP);
      return next;
    });
    setLastAddedItemTitle(productTitle);
  }, []);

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
    bagCount: sumQuantities(quantities),
    lastAddedItemTitle,
    addToBag,
    dismissNotification,
  };
}
