"use client";

import { useCallback, useRef, type RefObject } from "react";

export interface UseFaqSearchFieldResult {
  readonly inputRef: RefObject<HTMLInputElement | null>;
  readonly resetSearch: () => void;
}

/** Returns focus to the field, since the button that clears it disappears. */
export function useFaqSearchField(
  clearSearch: () => void
): UseFaqSearchFieldResult {
  const inputRef = useRef<HTMLInputElement>(null);

  const resetSearch = useCallback(() => {
    clearSearch();
    inputRef.current?.focus();
  }, [clearSearch]);

  return { inputRef, resetSearch };
}
