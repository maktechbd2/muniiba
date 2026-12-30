"use client";

import { useCallback, useState } from "react";
import { findListingById } from "../listings-utils";
import type { Listing } from "../types";

export function useListingDialog(listings: readonly Listing[]) {
  const [targetId, setTargetId] = useState<string | null>(null);

  const close = useCallback(() => setTargetId(null), []);
  const handleOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setTargetId(null);
    }
  }, []);

  return {
    target: findListingById(listings, targetId),
    open: setTargetId,
    close,
    handleOpenChange,
  };
}
