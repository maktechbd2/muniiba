"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useCartBag } from "@/modules/cart/hooks/useCartBag";
import type { CartItem } from "@/modules/cart/schemas";
import { ABAYA_DETAILS_TIMING } from "../constants";

export interface AbayasDetailsBagState {
  readonly bagCount: number;
  readonly lastAddedMessage: string | null;
  readonly addToBag: (productId: string, title: string) => void;
  readonly addItemToBag: (item: CartItem) => void;
  readonly dismissNotification: () => void;
}

export function useAbayasDetailsBag(): AbayasDetailsBagState {
  const { bagCount, addItem, addProduct } = useCartBag();
  const [lastAddedMessage, setLastAddedMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const dismissNotification = useCallback(() => {
    clearTimer();
    setLastAddedMessage(null);
  }, [clearTimer]);

  const showNotification = useCallback(
    (title: string) => {
      setLastAddedMessage(title);
      clearTimer();
      timerRef.current = setTimeout(() => {
        setLastAddedMessage(null);
        timerRef.current = null;
      }, ABAYA_DETAILS_TIMING.TOAST_DURATION_MS);
    },
    [clearTimer]
  );

  const addToBag = useCallback(
    (productId: string, title: string) => {
      addProduct(productId);
      showNotification(title);
    },
    [addProduct, showNotification]
  );

  const addItemToBag = useCallback(
    (item: CartItem) => {
      addItem(item);
      showNotification(item.name);
    },
    [addItem, showNotification]
  );

  useEffect(() => clearTimer, [clearTimer]);

  return {
    bagCount,
    lastAddedMessage,
    addToBag,
    addItemToBag,
    dismissNotification,
  };
}
