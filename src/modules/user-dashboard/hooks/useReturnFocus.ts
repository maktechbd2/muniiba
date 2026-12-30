"use client";

import { useCallback, useRef } from "react";

function getFocusedElement(): HTMLElement | null {
  const element = document.activeElement;
  return element instanceof HTMLElement ? element : null;
}

function canReceiveFocus(element: HTMLElement | null): element is HTMLElement {
  return Boolean(element?.isConnected) && !element?.matches(":disabled");
}

function resolveFocusTarget(
  opener: HTMLElement | null,
  fallbackId: string
): HTMLElement | null {
  return canReceiveFocus(opener) ? opener : document.getElementById(fallbackId);
}

/** Dialogs opened from state have no trigger, so focus is returned by hand. */
export function useReturnFocus(fallbackId: string) {
  const openerRef = useRef<HTMLElement | null>(null);

  const rememberOpener = useCallback(() => {
    openerRef.current = getFocusedElement();
  }, []);

  const restoreFocus = useCallback(
    (event: Event) => {
      event.preventDefault();
      resolveFocusTarget(openerRef.current, fallbackId)?.focus({
        preventScroll: true,
      });
    },
    [fallbackId]
  );

  return { onOpenAutoFocus: rememberOpener, onCloseAutoFocus: restoreFocus };
}
