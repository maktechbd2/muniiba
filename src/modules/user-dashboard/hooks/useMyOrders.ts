"use client";

import { useCallback, useState } from "react";
import { DASHBOARD_RULES } from "../constants";
import { useOrdersStore } from "../orders-store";
import type { DashboardOrder, OrderFilterValue } from "../types";
import {
  applyCancellations,
  canCancelOrderById,
  filterOrders,
  findOrderById,
  formatCancelledMessage,
} from "../utils";

export function useMyOrders(initialOrders: readonly DashboardOrder[]) {
  const cancelledIds = useOrdersStore((state) => state.cancelledIds);
  const markCancelled = useOrdersStore((state) => state.markCancelled);
  const [activeFilter, setActiveFilter] = useState<OrderFilterValue>("all");
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const orders = applyCancellations(initialOrders, cancelledIds);
  const visibleOrders = filterOrders(orders, activeFilter);
  const cancelTarget = findOrderById(orders, cancelId);

  const showAllOrders = useCallback(() => setActiveFilter("all"), []);
  const closeDialog = useCallback(() => setCancelId(null), []);

  const requestCancel = useCallback(
    (orderId: string) => {
      if (canCancelOrderById(orders, orderId)) {
        setCancelId(orderId);
      }
    },
    [orders]
  );

  const confirmCancel = useCallback(() => {
    if (!cancelTarget) {
      return;
    }
    markCancelled(cancelTarget.id);
    setAnnouncement(formatCancelledMessage(cancelTarget.reference));
    setCancelId(null);
  }, [cancelTarget, markCancelled]);

  const handleDialogOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setCancelId(null);
    }
  }, []);

  return {
    visibleOrders,
    hasVisibleOrders: visibleOrders.length > DASHBOARD_RULES.EMPTY_COUNT,
    activeFilter,
    selectFilter: setActiveFilter,
    showAllOrders,
    cancelTarget,
    announcement,
    requestCancel,
    confirmCancel,
    closeDialog,
    handleDialogOpenChange,
  };
}
