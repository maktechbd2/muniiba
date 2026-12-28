"use client";

import { useCallback, useEffect, useState } from "react";
import { ABAYA_DETAILS_KEYS } from "../constants";

export interface UseReviewModalResult {
  readonly isOpen: boolean;
  readonly open: () => void;
  readonly close: () => void;
}

export function useReviewModal(): UseReviewModalResult {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === ABAYA_DETAILS_KEYS.ESCAPE) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return { isOpen, open, close };
}
