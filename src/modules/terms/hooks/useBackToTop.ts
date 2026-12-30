"use client";

import { useCallback } from "react";
import { BACK_TO_TOP } from "../constants";
import { getScrollBehavior, prefersReducedMotion } from "../utils";

/** Keyboard users continue from the top instead of from the button below. */
function focusWithoutScrolling(id: string) {
  document.getElementById(id)?.focus({ preventScroll: true });
}

function scrollToTop() {
  window.scrollTo({
    top: BACK_TO_TOP.OFFSET,
    behavior: getScrollBehavior(prefersReducedMotion()),
  });
}

export function useBackToTop(focusTargetId: string): () => void {
  return useCallback(() => {
    focusWithoutScrolling(focusTargetId);
    scrollToTop();
  }, [focusTargetId]);
}
