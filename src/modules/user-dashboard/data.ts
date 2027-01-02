import {
  DASHBOARD_ASSETS,
  DASHBOARD_ROUTES,
  FOLLOWING_COPY,
  LIKES_COPY,
  LISTINGS_COPY,
  ORDER_STATUS_LABELS,
  ORDERS_COPY,
  REVIEWS_COPY,
} from "./constants";
import { EARNINGS_COPY } from "./earnings-constants";
import { MESSAGES_COPY } from "./messages-constants";
import { PROFILE_COPY } from "./profile-constants";
import { NOTIFICATIONS_COPY } from "./notifications-constants";
import { PROMO_COPY } from "./promo-constants";
import { RETURNS_COPY } from "./returns-constants";
import { SALES_COPY } from "./sales-constants";
import {
  DASHBOARD_ORDER_STATUSES,
  type ComingSoonSection,
  type CustomerReview,
  type RatingCounts,
  type DashboardOrder,
  type DashboardOrderStatus,
  type FollowedSeller,
  type Listing,
  type OrderCustomer,
  type OrderFilterOption,
  type SidebarNavItem,
} from "./types";

/** Sections that show a placeholder until their design is built. */
export const COMING_SOON_SECTIONS: readonly ComingSoonSection[] = [];

export const SIDEBAR_NAV_ITEMS: readonly SidebarNavItem[] = [
  {
    iconKey: "orders",
    label: ORDERS_COPY.HEADING,
    href: DASHBOARD_ROUTES.ORDERS,
  },
  { iconKey: "likes", label: LIKES_COPY.HEADING, href: DASHBOARD_ROUTES.LIKES },
  {
    iconKey: "following",
    label: FOLLOWING_COPY.HEADING,
    href: DASHBOARD_ROUTES.FOLLOWING,
  },
  {
    iconKey: "reviews",
    label: REVIEWS_COPY.HEADING,
    href: DASHBOARD_ROUTES.REVIEWS,
  },
  {
    iconKey: "listings",
    label: LISTINGS_COPY.HEADING,
    href: DASHBOARD_ROUTES.LISTINGS,
  },
  {
    iconKey: "addListing",
    label: LISTINGS_COPY.ADD_CTA,
    href: DASHBOARD_ROUTES.ADD_LISTING,
  },
  {
    iconKey: "sales",
    label: SALES_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.SALES,
  },
  {
    iconKey: "earnings",
    label: EARNINGS_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.EARNINGS,
  },
  {
    iconKey: "messages",
    label: MESSAGES_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.MESSAGES,
  },
  {
    iconKey: "profile",
    label: PROFILE_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.PROFILE,
  },
  {
    iconKey: "returns",
    label: RETURNS_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.RETURNS,
  },
  {
    iconKey: "promo",
    label: PROMO_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.PROMO,
  },
  {
    iconKey: "notifications",
    label: NOTIFICATIONS_COPY.NAV_LABEL,
    href: DASHBOARD_ROUTES.NOTIFICATIONS,
  },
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

const DEMO_SELLER_ROWS = 4;

const MYSA_STUDIO = {
  name: "Mysa Studio",
  description: "Soft tailoring for a considered wardrobe.",
  rating: 5,
  followers: 968,
  listings: 16,
} as const;

const DEMO_SELLER_ROW: readonly Omit<FollowedSeller, "id">[] = [
  {
    name: "Noor Collection",
    description: "Timeless abayas and refined everyday layers.",
    rating: 4.9,
    followers: 2400,
    listings: 34,
  },
  {
    name: "Atelier Hana",
    description: "Elevated modest dresses, thoughtfully sourced.",
    rating: 4.8,
    followers: 1800,
    listings: 21,
  },
  MYSA_STUDIO,
  MYSA_STUDIO,
  MYSA_STUDIO,
];

/** The 4 rows x 5 cards in Figma 202:6308. */
export const DEMO_FOLLOWED_SELLERS: readonly FollowedSeller[] = Array.from(
  { length: DEMO_SELLER_ROWS },
  () => DEMO_SELLER_ROW
)
  .flat()
  .map((seller, index) => ({ ...seller, id: `followed-seller-${index}` }));

export const DEMO_RATING_COUNTS: RatingCounts = {
  5: 125,
  4: 42,
  3: 12,
  2: 3,
  1: 2,
};

const DEMO_SKIRT_REVIEW = {
  author: "Jane Smith",
  product: "Pleated Maxi Skirt",
  createdAt: "2026-04-28",
  rating: 5,
  comment: "A beautiful skirt and accurate sizing. Shipping was prompt.",
} as const;

/** The five reviews in Figma 204:7952. */
export const DEMO_REVIEWS: readonly CustomerReview[] = [
  {
    id: "review-1",
    author: "John Doe",
    product: null,
    createdAt: "2026-05-01",
    rating: 5,
    comment:
      "Beautiful quality and exactly as described. The seller was very helpful.",
  },
  {
    id: "review-2",
    author: "ABC Corp",
    product: "Silk Hijab Set",
    createdAt: "2026-04-30",
    rating: 4,
    comment:
      "Lovely texture and beautifully packaged. I would happily purchase again.",
  },
  { ...DEMO_SKIRT_REVIEW, id: "review-3" },
  { ...DEMO_SKIRT_REVIEW, id: "review-4" },
  { ...DEMO_SKIRT_REVIEW, id: "review-5" },
];

type DemoListing = Omit<Listing, "id">;

const DEMO_LISTING_PRICE = 18500;
const DEMO_ALL_SIZES = ["M", "L", "XL", "XXL"];
const DEMO_EXTRA_LISTING_ROWS = 2;

const DEMO_ABAYA_LISTING: DemoListing = {
  title: "Multicolor Abayas",
  sizes: ["M"],
  category: "Abayas",
  condition: "brandNew",
  priceMinor: DEMO_LISTING_PRICE,
  compareAtMinor: null,
  imageSrc: DASHBOARD_ASSETS.LISTING_ABAYAS,
};

const DEMO_DAILY_TOPS_LISTING: DemoListing = {
  ...DEMO_ABAYA_LISTING,
  title: "Tops for Daily use",
  category: "Tops",
  condition: "usedFair",
  imageSrc: DASHBOARD_ASSETS.LISTING_DAILY_TOPS,
};

const DEMO_SHARED_LISTINGS: readonly DemoListing[] = [
  {
    title: "Premium Dresses",
    sizes: DEMO_ALL_SIZES,
    category: "Dresses",
    condition: "likeNew",
    priceMinor: 16000,
    compareAtMinor: 20000,
    imageSrc: DASHBOARD_ASSETS.LISTING_DRESSES,
  },
  {
    title: "Hijab For Girl",
    sizes: DEMO_ALL_SIZES,
    category: "Hijabs",
    condition: "usedExcellent",
    priceMinor: 15000,
    compareAtMinor: 25000,
    imageSrc: DASHBOARD_ASSETS.LISTING_HIJAB,
  },
  {
    ...DEMO_ABAYA_LISTING,
    title: "Beautiful Tops",
    category: "Tops",
    condition: "usedGood",
    imageSrc: DASHBOARD_ASSETS.LISTING_TOPS,
  },
];

/** The 3 rows x 4 cards in Figma 206:8809. */
export const DEMO_LISTINGS: readonly Listing[] = [
  DEMO_ABAYA_LISTING,
  ...DEMO_SHARED_LISTINGS,
  ...Array.from({ length: DEMO_EXTRA_LISTING_ROWS }, () => [
    DEMO_DAILY_TOPS_LISTING,
    ...DEMO_SHARED_LISTINGS,
  ]).flat(),
].map((listing, index) => ({ ...listing, id: `listing-${index}` }));
