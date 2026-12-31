"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { RETURNS_IDS, RETURNS_RULES } from "../returns-constants";

export function useReturnMenu() {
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
            .getElementById(RETURNS_IDS.HEADING)
            ?.focus({ preventScroll: true });
        }
      }, RETURNS_RULES.MENU_SETTLE_MS);
    }, RETURNS_RULES.MENU_SETTLE_MS);
  }, []);

  return { isOpen, setIsOpen, triggerRef, runAfterClose };
}
