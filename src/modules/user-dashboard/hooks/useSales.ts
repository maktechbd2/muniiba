"use client";

import { useCallback, useState, type ChangeEvent } from "react";
import { DASHBOARD_RULES } from "../constants";
import { SALES_RULES } from "../sales-constants";
import { useSalesStore } from "../sales-store";
import {
  applySaleStatuses,
  buildSalesStats,
  canChangeSaleStatus,
  filterSales,
  findSaleById,
  formatSaleStatusMessage,
  paginateSales,
  parseSalesFilter,
} from "../sales-utils";
import type {
  DashboardOrderStatus,
  OrderFilterValue,
  SaleOrder,
  SaleStatusAction,
} from "../types";

const { FIRST_PAGE, PAGE_STEP } = SALES_RULES;

function useSalesView(orders: readonly SaleOrder[]) {
  const [filter, setFilter] = useState<OrderFilterValue>("all");
  const [page, setPage] = useState<number>(FIRST_PAGE);
  const result = paginateSales(filterSales(orders, filter), page);
  const currentPage = result.page;

  const showFilter = useCallback((next: OrderFilterValue) => {
    setFilter(next);
    setPage(FIRST_PAGE);
  }, []);

  const selectFilter = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) =>
      showFilter(parseSalesFilter(event.target.value)),
    [showFilter]
  );

  const showAll = useCallback(() => showFilter("all"), [showFilter]);
  const goPrevious = useCallback(
    () => setPage(currentPage - PAGE_STEP),
    [currentPage]
  );
  const goNext = useCallback(
    () => setPage(currentPage + PAGE_STEP),
    [currentPage]
  );

  return { filter, result, selectFilter, showAll, goPrevious, goNext };
}

function useSaleStatus(orders: readonly SaleOrder[]) {
  const setStatus = useSalesStore((state) => state.setStatus);
  const [cancelId, setCancelId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const cancelTarget = findSaleById(orders, cancelId);

  const applyStatus = useCallback(
    (order: SaleOrder, status: DashboardOrderStatus) => {
      setStatus(order.id, status);
      setAnnouncement(formatSaleStatusMessage(order.reference, status));
    },
    [setStatus]
  );

  const changeStatus = useCallback<SaleStatusAction>(
    (order, status) => {
      if (!canChangeSaleStatus(order.status, status)) {
        return;
      }
      if (status === "cancelled") {
        setCancelId(order.id);
        return;
      }
      applyStatus(order, status);
    },
    [applyStatus]
  );

  const closeCancel = useCallback(() => setCancelId(null), []);

  const confirmCancel = useCallback(() => {
    if (cancelTarget) {
      applyStatus(cancelTarget, "cancelled");
    }
    setCancelId(null);
  }, [cancelTarget, applyStatus]);

  const handleCancelOpenChange = useCallback((isOpen: boolean) => {
    if (!isOpen) {
      setCancelId(null);
    }
  }, []);

  return {
    announcement,
    changeStatus,
    cancelTarget,
    closeCancel,
    confirmCancel,
    handleCancelOpenChange,
  };
}

export function useSales(initialOrders: readonly SaleOrder[]) {
  const statuses = useSalesStore((state) => state.statuses);
  const orders = applySaleStatuses(initialOrders, statuses);
  const view = useSalesView(orders);
  const status = useSaleStatus(orders);

  return {
    ...view,
    ...status,
    stats: buildSalesStats(orders),
    hasResults: view.result.items.length > DASHBOARD_RULES.EMPTY_COUNT,
    viewKey: `${view.filter}-${view.result.page}`,
  };
}
