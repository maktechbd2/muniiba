"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { PROMO_IDS, PROMO_RULES } from "../promo-constants";

export function usePromoMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => () => setIsOpen(false), []);

  const runAfterClose = useCallback((action: () => void) => {
    const trigger = triggerRef.current;
    setTimeout(() => {
      trigger?.focus({ preventScroll: true });
      action();
      setTimeout(() => {
        if (!trigger?.isConnected) {
          document
            .getElementById(PROMO_IDS.HEADING)
            ?.focus({ preventScroll: true });
        }
      }, PROMO_RULES.MENU_SETTLE_MS);
    }, PROMO_RULES.MENU_SETTLE_MS);
  }, []);

  return { isOpen, setIsOpen, triggerRef, runAfterClose };
}
