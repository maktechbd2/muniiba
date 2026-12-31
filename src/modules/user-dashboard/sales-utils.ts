import {
  DASHBOARD_FORMAT,
  DASHBOARD_ROUTES,
  DASHBOARD_RULES,
  ORDER_STATUS_LABELS,
} from "./constants";
import { SALES_COPY, SALES_RULES, SALES_TRANSITIONS } from "./sales-constants";
import {
  DASHBOARD_ORDER_STATUSES,
  type DashboardOrderStatus,
  type OrderFilterValue,
  type SaleOrder,
  type SalesPageResult,
  type SalesStat,
  type SaleStatusChanges,
} from "./types";

const { FIRST_PAGE, PAGE_SIZE, PAGE_STEP } = SALES_RULES;
const ZERO = DASHBOARD_RULES.EMPTY_COUNT;

const DELIVERY_FORMATTER = new Intl.DateTimeFormat(DASHBOARD_FORMAT.LOCALE, {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: DASHBOARD_FORMAT.TIME_ZONE,
});

export function applySaleStatuses(
  orders: readonly SaleOrder[],
  statuses: SaleStatusChanges
): readonly SaleOrder[] {
  return orders.map((order) => {
    const status = statuses[order.id];
    return status ? { ...order, status } : order;
  });
}

export function parseSalesFilter(value: string): OrderFilterValue {
  return DASHBOARD_ORDER_STATUSES.find((status) => status === value) ?? "all";
}

export function filterSales(
  orders: readonly SaleOrder[],
  filter: OrderFilterValue
): readonly SaleOrder[] {
  return filter === "all"
    ? orders
    : orders.filter((order) => order.status === filter);
}

export function findSaleById(
  orders: readonly SaleOrder[],
  orderId: string | null
): SaleOrder | null {
  return orders.find((order) => order.id === orderId) ?? null;
}

export function buildSalesStats(
  orders: readonly SaleOrder[]
): readonly SalesStat[] {
  return [
    { key: "all", label: SALES_COPY.TOTAL_ORDERS, count: orders.length },
    ...DASHBOARD_ORDER_STATUSES.map((status) => ({
      key: status,
      label: ORDER_STATUS_LABELS[status],
      count: filterSales(orders, status).length,
    })),
  ];
}

export function paginateSales(
  orders: readonly SaleOrder[],
  requestedPage: number
): SalesPageResult {
  const total = orders.length;
  const pageCount = Math.max(FIRST_PAGE, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(requestedPage, FIRST_PAGE), pageCount);
  const start = (page - FIRST_PAGE) * PAGE_SIZE;
  const items = orders.slice(start, start + PAGE_SIZE);
  const unit =
    total === DASHBOARD_RULES.SINGULAR_COUNT
      ? SALES_COPY.RESULT
      : SALES_COPY.RESULTS;
  const from = total === ZERO ? ZERO : start + PAGE_STEP;
  return {
    items,
    page,
    hasPrevious: page > FIRST_PAGE,
    hasNext: page < pageCount,
    summary: `Showing ${from} to ${start + items.length} of ${total} ${unit}`,
  };
}

export function canChangeSaleStatus(
  from: DashboardOrderStatus,
  to: DashboardOrderStatus
): boolean {
  return SALES_TRANSITIONS[from].includes(to);
}

export function buildSaleDetailsPath(orderId: string): string {
  return `${DASHBOARD_ROUTES.SALES}/${encodeURIComponent(orderId)}`;
}

export function buildSaleActionsLabel(reference: string): string {
  return `Actions for ${reference}`;
}

export function formatSaleStatusMessage(
  reference: string,
  status: DashboardOrderStatus
): string {
  return `Order ${reference} marked as ${ORDER_STATUS_LABELS[status]}.`;
}

export function formatEstimatedDelivery(isoDate: string): string {
  return `${SALES_COPY.DELIVERY_PREFIX} ${DELIVERY_FORMATTER.format(new Date(isoDate))}`;
}

export function canEditTracking(status: DashboardOrderStatus): boolean {
  return SALES_RULES.EDITABLE_TRACKING.includes(status);
}

export function parseTrackingNumber(value: string): string | null {
  const trimmed = value.trim();
  return SALES_RULES.TRACKING_PATTERN.test(trimmed) ? trimmed : null;
}
