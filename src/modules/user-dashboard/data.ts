import {
  DASHBOARD_ASSETS,
  DASHBOARD_ROUTES,
  LIKES_COPY,
  ORDER_STATUS_LABELS,
  ORDERS_COPY,
} from "./constants";
import {
  DASHBOARD_ORDER_STATUSES,
  type ComingSoonSection,
  type DashboardOrder,
  type DashboardOrderStatus,
  type OrderCustomer,
  type OrderFilterOption,
  type SidebarNavItem,
} from "./types";

/** Sections that show a placeholder until their design is built. */
export const COMING_SOON_SECTIONS: readonly ComingSoonSection[] = [
  { iconKey: "following", label: "Following", slug: "following" },
  { iconKey: "reviews", label: "Customer Reviews", slug: "reviews" },
  { iconKey: "listings", label: "My Listings", slug: "listings" },
  { iconKey: "addListing", label: "Add New Listing", slug: "add-listing" },
  { iconKey: "sales", label: "Sales & Orders", slug: "sales" },
  { iconKey: "earnings", label: "Earnings", slug: "earnings" },
  { iconKey: "messages", label: "Messages", slug: "messages" },
  { iconKey: "profile", label: "My Profile", slug: "profile" },
  { iconKey: "returns", label: "Return & Refund", slug: "returns" },
  { iconKey: "promo", label: "Promo Code", slug: "promo-code" },
  { iconKey: "notifications", label: "Notifications", slug: "notifications" },
];

export const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
  {
    iconKey: "orders",
    label: ORDERS_COPY.HEADING,
    href: DASHBOARD_ROUTES.ORDERS,
  },
  { iconKey: "likes", label: LIKES_COPY.HEADING, href: DASHBOARD_ROUTES.LIKES },
  ...COMING_SOON_SECTIONS.map(({ iconKey, label, slug }) => ({
    iconKey,
    label,
    href: `${DASHBOARD_ROUTES.ACCOUNT}/${slug}`,
  })),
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

const DEMO_TITLE = "Black Open Abaya with Embroidered Sleeves";

const DEMO_CUSTOMER: OrderCustomer = {
  name: "Zarah Islam",
  email: "zaraislam@gmail.com",
  phone: "+123 765 3490",
  region: "America",
  city: "America",
  zipCode: "095764",
  address: "2118 Thornridge Cir. Syracuse, Connecticut 35624",
};

const DEMO_LINE = {
  product: DEMO_TITLE,
  category: "Abaya",
  color: "Black",
  quantity: 1,
  unitMinor: 9000,
} as const;

const DEMO_ORDER_BASE = {
  title: DEMO_TITLE,
  seller: "Noor Collection",
  purchasedAt: "2025-05-28",
  placedAt: "2025-05-28T15:42:00Z",
  itemCount: 2,
  totalMinor: 20000,
  shippingMinor: 2000,
  paymentMethod: "Visa ending in 4242",
  customer: DEMO_CUSTOMER,
  lines: [
    { ...DEMO_LINE, id: "line-1", size: "M" },
    { ...DEMO_LINE, id: "line-2", size: "L" },
  ],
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
  return {
    ...DEMO_ORDER_BASE,
    id: reference,
    reference,
    trackingId: reference,
    status,
    imageSrc,
  };
}

/** The nine rows in Figma 194:3429. */
export const DEMO_ORDERS: readonly DashboardOrder[] =
  DEMO_ORDER_ROWS.map(buildDemoOrder);
