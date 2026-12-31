import type { DashboardOrderStatus } from "./types";

export const SALES_SEO = {
  TITLE: "Sales & Orders",
  DESCRIPTION: "Track and manage the orders customers placed with you.",
} as const;

export const SALES_IDS = {
  HEADING: "sales-heading",
  FILTER: "sales-filter",
} as const;

export const SALES_RULES = {
  FIRST_PAGE: 1,
  PAGE_STEP: 1,
  PAGE_SIZE: 7,
  MENU_OFFSET: 6,
  MENU_SETTLE_MS: 50,
  MENU_PADDING: 12,
  TRACKING_PATTERN: /^[A-Za-z0-9-]{6,30}$/,
  MAX_TRACKING_LENGTH: 30,
  EDITABLE_TRACKING: ["paid", "shipped"] as readonly DashboardOrderStatus[],
} as const;

export const SALES_MENU_STATUSES: readonly DashboardOrderStatus[] = [
  "paid",
  "shipped",
  "completed",
  "cancelled",
];

export const SALES_TRANSITIONS: Readonly<
  Record<DashboardOrderStatus, readonly DashboardOrderStatus[]>
> = {
  paid: ["shipped", "cancelled"],
  shipped: ["completed"],
  cancelled: [],
  completed: [],
};

export const SALES_COPY = {
  NAV_LABEL: "Sales & Orders",
  HEADING: "Regular Customer Orders",
  SUBTITLE: "Small orders with instant purchase and standard payment",
  ALL_STATUS: "All Status",
  TOTAL_ORDERS: "Total Orders",
  STATS_LABEL: "Order summary",
  TABLE_LABEL: "Customer orders",
  ORDER_ID: "Order ID",
  STATUS: "Status",
  ACTION: "Action",
  VIEW_ORDER: "View Order",
  PAGINATION_LABEL: "Orders pagination",
  PREVIOUS: "Previous",
  NEXT: "Next",
  RESULT: "result",
  RESULTS: "results",
  CANCEL_DESCRIPTION:
    "Are you sure you want to cancel this order? The customer will receive a full refund to their original payment method.",
  COPY_ORDER_ID: "Copy Order ID",
  TRACKING_TITLE: "Shipping & Tracking",
  TRACKING_LABEL: "Tracking Number",
  TRACKING_PLACEHOLDER: "e.g. DHL7942810536",
  TRACKING_CTA: "Save Tracking Number",
  TRACKING_ERROR: "Enter 6–30 letters, numbers or hyphens.",
  TRACKING_SAVED: "Tracking number saved.",
  TRACKING_LOCKED: "Tracking can only be updated for paid or shipped orders.",
  DELIVERY_PREFIX: "Est. delivery:",
} as const;
