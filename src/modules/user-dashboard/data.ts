import {
  DASHBOARD_ASSETS,
  DASHBOARD_ROUTES,
  ORDER_STATUS_LABELS,
  ORDERS_COPY,
} from "./constants";
import {
  DASHBOARD_ORDER_STATUSES,
  type DashboardOrder,
  type DashboardOrderStatus,
  type OrderFilterOption,
  type SidebarNavItem,
} from "./types";

export const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
  { iconKey: "orders", label: "My Orders", href: DASHBOARD_ROUTES.ORDERS },
  { iconKey: "likes", label: "My Likes", href: null },
  { iconKey: "following", label: "Following", href: null },
  { iconKey: "reviews", label: "Customer Reviews", href: null },
  { iconKey: "listings", label: "My Listings", href: null },
  { iconKey: "addListing", label: "Add New Listing", href: null },
  { iconKey: "sales", label: "Sales & Orders", href: null },
  { iconKey: "earnings", label: "Earnings", href: null },
  { iconKey: "messages", label: "Messages", href: null },
  { iconKey: "profile", label: "My Profile", href: null },
  { iconKey: "returns", label: "Return & Refund", href: null },
  { iconKey: "promo", label: "Promo Code", href: null },
  { iconKey: "notifications", label: "Notifications", href: null },
];

export const ORDER_FILTERS: readonly OrderFilterOption[] = [
  { value: "all", label: ORDERS_COPY.ALL_ORDERS },
  ...DASHBOARD_ORDER_STATUSES.map((status) => ({
    value: status,
    label: ORDER_STATUS_LABELS[status],
  })),
];

const FIRST_REFERENCE_NUMBER = 24081;
const REFERENCE_PREFIX = "LB-";

const DEMO_ORDER_BASE = {
  title: "Black Open Abaya with Embroidered Sleeves",
  seller: "Noor Collection",
  purchasedAt: "2025-05-28",
  itemCount: 2,
  totalMinor: 20000,
} as const;

const DEMO_ORDER_ROWS: readonly (readonly [DashboardOrderStatus, string])[] = [
  ["paid", DASHBOARD_ASSETS.ORDER_ITEM_1],
  ["shipped", DASHBOARD_ASSETS.ORDER_ITEM_2],
  ["completed", DASHBOARD_ASSETS.ORDER_ITEM_3],
  ["completed", DASHBOARD_ASSETS.ORDER_ITEM_4],
  ["paid", DASHBOARD_ASSETS.ORDER_ITEM_4],
  ["completed", DASHBOARD_ASSETS.ORDER_ITEM_4],
  ["shipped", DASHBOARD_ASSETS.ORDER_ITEM_4],
  ["paid", DASHBOARD_ASSETS.ORDER_ITEM_4],
  ["cancelled", DASHBOARD_ASSETS.ORDER_ITEM_4],
];

function buildDemoOrder(
  [status, imageSrc]: readonly [DashboardOrderStatus, string],
  index: number
): DashboardOrder {
  const reference = `${REFERENCE_PREFIX}${FIRST_REFERENCE_NUMBER + index}`;
  return { ...DEMO_ORDER_BASE, id: reference, reference, status, imageSrc };
}

/** The nine rows in Figma 194:3429. */
export const DEMO_ORDERS: readonly DashboardOrder[] =
  DEMO_ORDER_ROWS.map(buildDemoOrder);
