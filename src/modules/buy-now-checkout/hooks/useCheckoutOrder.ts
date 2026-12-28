"use client";

import { useCallback, useEffect, useState } from "react";
import { CHECKOUT_KEYS } from "../constants";
import type { BillingFormValues, PlacedOrderSummary } from "../types";
import {
  createOrderReference,
  formatOrderTotalUsd,
  formatShippingDestination,
} from "../utils";

export interface UseCheckoutOrderResult {
  readonly confirmedOrder: PlacedOrderSummary | null;
  readonly confirmOrder: (values: BillingFormValues, finalTotal: number) => void;
  readonly closeConfirmation: () => void;
}

function buildPlacedOrderSummary(
  values: BillingFormValues,
  finalTotal: number
): PlacedOrderSummary {
  return {
    orderReference: createOrderReference(Date.now()),
    customerName: `${values.firstName} ${values.lastName}`.trim(),
    email: values.email,
    shippingDestination: formatShippingDestination(values),
    totalFormatted: formatOrderTotalUsd(finalTotal),
  };
}

function subscribeDialogDismiss(onDismiss: () => void): () => void {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === CHECKOUT_KEYS.ESCAPE) {
      onDismiss();
    }
  };

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  window.addEventListener("keydown", handleKeyDown);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", handleKeyDown);
  };
}

export function useCheckoutOrder(): UseCheckoutOrderResult {
  const [confirmedOrder, setConfirmedOrder] =
    useState<PlacedOrderSummary | null>(null);

  const confirmOrder = useCallback(
    (values: BillingFormValues, finalTotal: number) => {
      setConfirmedOrder(buildPlacedOrderSummary(values, finalTotal));
    },
    []
  );

  const closeConfirmation = useCallback(() => {
    setConfirmedOrder(null);
  }, []);

  useEffect(() => {
    if (!confirmedOrder) {
      return undefined;
    }

    return subscribeDialogDismiss(closeConfirmation);
  }, [confirmedOrder, closeConfirmation]);

  return {
    confirmedOrder,
    confirmOrder,
    closeConfirmation,
  };
}
