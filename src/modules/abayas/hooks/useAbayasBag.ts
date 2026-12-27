"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ABAYAS_COUNTS, ABAYAS_TIMING } from "../constants";

export interface AbayasBagState {
  readonly bagCount: number;
  readonly lastAddedItemTitle: string | null;
  readonly addToBag: (productId: string, title: string) => void;
  readonly dismissNotification: () => void;
}

export function useAbayasBag(): AbayasBagState {
  const [bagCount, setBagCount] = useState<number>(ABAYAS_COUNTS.EMPTY_COUNT);
  const [lastAddedItemTitle, setLastAddedItemTitle] = useState<string | null>(
    null
  );
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (dismissTimerRef.current !== null) {
      clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  }, []);

  const dismissNotification = useCallback(() => {
    clearPendingTimer();
    setLastAddedItemTitle(null);
  }, [clearPendingTimer]);

  const addToBag = useCallback(
    (_productId: string, title: string) => {
      setBagCount((current) => current + ABAYAS_COUNTS.INCREMENT_STEP);
      setLastAddedItemTitle(title);
      clearPendingTimer();
      dismissTimerRef.current = setTimeout(() => {
        setLastAddedItemTitle(null);
        dismissTimerRef.current = null;
      }, ABAYAS_TIMING.BAG_TOAST_DURATION_MS);
    },
    [clearPendingTimer]
  );

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  return {
    bagCount,
    lastAddedItemTitle,
    addToBag,
    dismissNotification,
  };
}
