import type { Metadata } from "next";
import { formatMoney } from "@/shared/utils/money";
import {
  DASHBOARD_FORMAT,
  DASHBOARD_ROUTES,
  DASHBOARD_RULES,
  DASHBOARD_SIZES,
  SHELL_COPY,
} from "./constants";
import { COMING_SOON_SECTIONS } from "./data";
import type {
  ComingSoonSection,
  DashboardOrder,
  OrderFilterValue,
} from "./types";

const ORDER_DATE_FORMATTER = new Intl.DateTimeFormat(DASHBOARD_FORMAT.LOCALE, {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: DASHBOARD_FORMAT.TIME_ZONE,
});

export function filterOrders(
  orders: readonly DashboardOrder[],
  filter: OrderFilterValue
): readonly DashboardOrder[] {
  if (filter === "all") {
    return orders;
  }
  return orders.filter((order) => order.status === filter);
}

export function findOrderById(
  orders: readonly DashboardOrder[],
  orderId: string | null
): DashboardOrder | null {
  return orders.find((order) => order.id === orderId) ?? null;
}

export function canCancelOrder(order: DashboardOrder): boolean {
  return order.status === "paid";
}

export function canCancelOrderById(
  orders: readonly DashboardOrder[],
  orderId: string
): boolean {
  const order = findOrderById(orders, orderId);
  return order !== null && canCancelOrder(order);
}

function cancelIfAllowed(order: DashboardOrder): DashboardOrder {
  return canCancelOrder(order) ? { ...order, status: "cancelled" } : order;
}

export function cancelOrderById(
  orders: readonly DashboardOrder[],
  orderId: string
): readonly DashboardOrder[] {
  return orders.map((order) =>
    order.id === orderId ? cancelIfAllowed(order) : order
  );
}

export function applyCancellations(
  orders: readonly DashboardOrder[],
  cancelledIds: readonly string[]
): readonly DashboardOrder[] {
  return orders.map((order) =>
    cancelledIds.includes(order.id) ? cancelIfAllowed(order) : order
  );
}

export function formatOrderTotal(totalMinor: number): string {
  return formatMoney(totalMinor, {
    currency: DASHBOARD_FORMAT.CURRENCY,
    locale: DASHBOARD_FORMAT.LOCALE,
    showDecimals: true,
  });
}

export function formatOrderDate(isoDate: string): string {
  return ORDER_DATE_FORMATTER.format(new Date(isoDate));
}

export function formatCancelledMessage(reference: string): string {
  return `Order ${reference} has been cancelled.`;
}

export function buildActionLabel(action: string, reference: string): string {
  return `${action} ${reference}`;
}

export function getOrderImageLoading(index: number): "eager" | "lazy" {
  return index < DASHBOARD_SIZES.EAGER_ORDER_IMAGES ? "eager" : "lazy";
}

function normalizeAccountPath(pathname: string): string {
  return pathname === DASHBOARD_ROUTES.ACCOUNT
    ? DASHBOARD_ROUTES.ORDERS
    : pathname;
}

export function findComingSoonSection(slug: string): ComingSoonSection | null {
  return COMING_SOON_SECTIONS.find((section) => section.slug === slug) ?? null;
}

export function buildComingSoonMetadata(slug: string): Metadata {
  return {
    title: findComingSoonSection(slug)?.label ?? SHELL_COPY.NAV_HEADING,
    robots: { index: false, follow: false },
  };
}

export function isActiveNavPath(
  href: string | null,
  pathname: string
): boolean {
  if (href === null) {
    return false;
  }
  const currentPath = normalizeAccountPath(pathname);
  return currentPath === href || currentPath.startsWith(`${href}/`);
}

export function resolvePostLoginPath(search: string): string {
  const next = new URLSearchParams(search).get(DASHBOARD_RULES.NEXT_PARAM);
  return next && DASHBOARD_RULES.SAFE_ACCOUNT_PATH.test(next)
    ? next
    : DASHBOARD_ROUTES.ORDERS;
}
