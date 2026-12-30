"use client";

import { useCallback, useState } from "react";
import { DASHBOARD_RULES } from "../constants";
import type {
  DashboardOrder,
  OrderDialogState,
  OrderFilterValue,
} from "../types";
import {
  canCancelOrderById,
  cancelOrderById,
  filterOrders,
  findDialogOrder,
  formatCancelledMessage,
} from "../utils";

export function useMyOrders(initialOrders: readonly DashboardOrder[]) {
  const [orders, setOrders] = useState(initialOrders);
  const [activeFilter, setActiveFilter] = useState<OrderFilterValue>("all");
  const [dialog, setDialog] = useState<OrderDialogState>(null);
  const [announcement, setAnnouncement] = useState("");

  const visibleOrders = filterOrders(orders, activeFilter);
  const detailsOrder = findDialogOrder(orders, dialog, "details");
  const cancelTarget = findDialogOrder(orders, dialog, "cancel");

  const showAllOrders = useCallback(() => setActiveFilter("all"), []);
  const closeDialog = useCallback(() => setDialog(null), []);

  const openDetails = useCallback(
    (orderId: string) => setDialog({ kind: "details", orderId }),
    []
  );

  const requestCancel = useCallback(
    (orderId: string) => {
      if (canCancelOrderById(orders, orderId)) {
        setDialog({ kind: "cancel", orderId });
      }
    },
    [orders]
  );

  const confirmCancel = useCallback(() => {
    if (!cancelTarget) {
      return;
    }
    setOrders((current) => cancelOrderById(current, cancelTarget.id));
    setAnnouncement(formatCancelledMessage(cancelTarget.reference));
    setDialog(null);
  }, [cancelTarget]);

  const handleDialogOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setDialog(null);
    }
  }, []);

  return {
    visibleOrders,
    hasVisibleOrders: visibleOrders.length > DASHBOARD_RULES.EMPTY_COUNT,
    activeFilter,
    selectFilter: setActiveFilter,
    showAllOrders,
    detailsOrder,
    cancelTarget,
    announcement,
    openDetails,
    requestCancel,
    confirmCancel,
    closeDialog,
    handleDialogOpenChange,
  };
}
