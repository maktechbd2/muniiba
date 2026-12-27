"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ABAYA_DETAILS_COUNTS, ABAYA_DETAILS_TIMING } from "../constants";

export interface AbayasDetailsBagState {
  readonly bagCount: number;
  readonly lastAddedMessage: string | null;
  readonly addItemToBag: (title: string, quantity?: number) => void;
  readonly dismissNotification: () => void;
}

export function useAbayasDetailsBag(): AbayasDetailsBagState {
  const [bagCount, setBagCount] = useState<number>(
    ABAYA_DETAILS_COUNTS.EMPTY_COUNT
  );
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

  const addItemToBag = useCallback(
    (title: string, quantity: number = ABAYA_DETAILS_COUNTS.QUANTITY_STEP) => {
      setBagCount((current) => current + quantity);
      setLastAddedMessage(title);
      clearTimer();
      timerRef.current = setTimeout(() => {
        setLastAddedMessage(null);
        timerRef.current = null;
      }, ABAYA_DETAILS_TIMING.TOAST_DURATION_MS);
    },
    [clearTimer]
  );

  useEffect(() => clearTimer, [clearTimer]);

  return {
    bagCount,
    lastAddedMessage,
    addItemToBag,
    dismissNotification,
  };
}
