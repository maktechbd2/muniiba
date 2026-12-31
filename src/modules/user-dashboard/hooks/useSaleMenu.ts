"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { SALES_IDS, SALES_RULES } from "../sales-constants";
import type { SaleStatusAction } from "../types";

export function useSaleMenu(onStatusChange: SaleStatusAction) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => () => setIsOpen(false), []);

  /**
   * Waits for the menu to close so a confirmation dialog opens from the
   * trigger and can return focus to it.
   */
  const selectStatus = useCallback<SaleStatusAction>(
    (order, status) => {
      const trigger = triggerRef.current;
      setTimeout(() => {
        trigger?.focus({ preventScroll: true });
        onStatusChange(order, status);
        setTimeout(() => {
          if (!trigger?.isConnected) {
            document
              .getElementById(SALES_IDS.HEADING)
              ?.focus({ preventScroll: true });
          }
        }, SALES_RULES.MENU_SETTLE_MS);
      }, SALES_RULES.MENU_SETTLE_MS);
    },
    [onStatusChange]
  );

  return { isOpen, setIsOpen, triggerRef, selectStatus };
}
