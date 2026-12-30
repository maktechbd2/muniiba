import { multiplyMoney } from "@/shared/utils/money";
import {
  DASHBOARD_FORMAT,
  DASHBOARD_ROUTES,
  DASHBOARD_RULES,
  ORDER_DETAILS_COPY,
} from "./constants";
import type {
  DashboardOrder,
  OrderCustomer,
  OrderDetailRow,
  OrderLine,
  OrderTotals,
} from "./types";
import { formatOrderTotal } from "./utils";

const PLACED_DATE_FORMATTER = new Intl.DateTimeFormat(
  DASHBOARD_FORMAT.LOCALE,
  {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: DASHBOARD_FORMAT.PLACED_TIME_ZONE,
  }
);

const PLACED_TIME_FORMATTER = new Intl.DateTimeFormat(
  DASHBOARD_FORMAT.LOCALE,
  {
    hour: "numeric",
    minute: "2-digit",
    timeZone: DASHBOARD_FORMAT.PLACED_TIME_ZONE,
    timeZoneName: "short",
  }
);

export function buildOrderDetailsPath(orderId: string): string {
  return `${DASHBOARD_ROUTES.ORDERS}/${encodeURIComponent(orderId)}`;
}

export function getLineTotal(line: OrderLine): number {
  return multiplyMoney(line.unitMinor, line.quantity);
}

function sumLines(
  lines: readonly OrderLine[],
  getValue: (line: OrderLine) => number
): number {
  return lines.reduce<number>(
    (sum, line) => sum + getValue(line),
    DASHBOARD_RULES.EMPTY_COUNT
  );
}

export function calculateOrderTotals({
  lines,
  shippingMinor,
}: DashboardOrder): OrderTotals {
  const subtotalMinor = sumLines(lines, getLineTotal);
  return {
    quantity: sumLines(lines, (line) => line.quantity),
    subtotalMinor,
    shippingMinor,
    totalMinor: subtotalMinor + shippingMinor,
  };
}

export function formatPlacedAt(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  const day = PLACED_DATE_FORMATTER.format(date);
  const time = PLACED_TIME_FORMATTER.format(date);
  return `${ORDER_DETAILS_COPY.PLACED} ${day} ${ORDER_DETAILS_COPY.AT} ${time}`;
}

export function formatItemCount(count: number): string {
  const unit =
    count === DASHBOARD_RULES.MIN_ITEM_COUNT
      ? ORDER_DETAILS_COPY.ITEM
      : ORDER_DETAILS_COPY.ITEMS;
  return `${count} ${unit}`;
}

export function formatQuantity(quantity: number): string {
  return `${quantity} ${ORDER_DETAILS_COPY.QUANTITY_UNIT}`;
}

export function buildAddressRows(
  customer: OrderCustomer
): readonly OrderDetailRow[] {
  return [
    { label: ORDER_DETAILS_COPY.REGION_LABEL, value: customer.region },
    { label: ORDER_DETAILS_COPY.CITY_LABEL, value: customer.city },
    { label: ORDER_DETAILS_COPY.ZIP_LABEL, value: customer.zipCode },
    { label: ORDER_DETAILS_COPY.ADDRESS_LABEL, value: customer.address },
  ];
}

export function buildSubtotalRows(
  totals: OrderTotals
): readonly OrderDetailRow[] {
  return [
    {
      label: ORDER_DETAILS_COPY.SUBTOTAL_LABEL,
      value: formatOrderTotal(totals.subtotalMinor),
    },
    {
      label: ORDER_DETAILS_COPY.SHIPPING_LABEL,
      value: formatOrderTotal(totals.shippingMinor),
    },
  ];
}
