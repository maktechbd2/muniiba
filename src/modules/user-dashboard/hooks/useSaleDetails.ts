"use client";

import { useCallback, useId, useState, type ChangeEvent, type FormEvent } from "react";
import { calculateOrderTotals } from "../order-details-utils";
import { SALES_COPY } from "../sales-constants";
import { DEMO_SALES } from "../sales-data";
import { useSalesStore } from "../sales-store";
import {
  applySaleStatuses,
  canEditTracking,
  findSaleById,
  parseTrackingNumber,
} from "../sales-utils";
import type { DashboardOrderStatus } from "../types";

export function useSaleDetails(orderId: string) {
  const statuses = useSalesStore((state) => state.statuses);
  const order = findSaleById(applySaleStatuses(DEMO_SALES, statuses), orderId);
  return order ? { order, totals: calculateOrderTotals(order) } : null;
}

type Feedback = "idle" | "error" | "saved";

export function useTrackingForm(orderId: string, status: DashboardOrderStatus) {
  const saved = useSalesStore((state) => state.tracking[orderId] ?? "");
  const saveTracking = useSalesStore((state) => state.saveTracking);
  const [value, setValue] = useState(saved);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const inputId = useId();
  const isEditable = canEditTracking(status);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setFeedback("idle");
  }, []);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!isEditable) {
        return;
      }
      const trackingNumber = parseTrackingNumber(value);
      if (!trackingNumber) {
        setFeedback("error");
        return;
      }
      saveTracking(orderId, trackingNumber);
      setValue(trackingNumber);
      setFeedback("saved");
    },
    [isEditable, value, orderId, saveTracking]
  );

  const hasError = isEditable && feedback === "error";

  return {
    inputId,
    messageId: `${inputId}-message`,
    value,
    isEditable,
    hasError,
    message: getTrackingMessage(isEditable, feedback),
    handleChange,
    handleSubmit,
  };
}

function getTrackingMessage(isEditable: boolean, feedback: Feedback): string {
  if (!isEditable) {
    return SALES_COPY.TRACKING_LOCKED;
  }
  if (feedback === "error") {
    return SALES_COPY.TRACKING_ERROR;
  }
  return feedback === "saved" ? SALES_COPY.TRACKING_SAVED : "";
}
