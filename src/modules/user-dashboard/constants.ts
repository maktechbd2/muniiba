import type { AuthUser } from "@/core/auth/auth-store";
import type {
  CopyStatus,
  DashboardOrderStatus,
  DashboardProfile,
  ListingCondition,
} from "./types";

export const DASHBOARD_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  ACCOUNT: "/account",
  ORDERS: "/account/orders",
  LIKES: "/account/likes",
  FOLLOWING: "/account/following",
  REVIEWS: "/account/reviews",
  LISTINGS: "/account/listings",
  ADD_LISTING: "/account/add-listing",
  SALES: "/account/sales",
  EARNINGS: "/account/earnings",
  MESSAGES: "/account/messages",
  PROFILE: "/account/profile",
  RETURNS: "/account/returns",
  PROMO: "/account/promo-code",
  NOTIFICATIONS: "/account/notifications",
  SELLERS: "/sellers",
  SHOP: "/shop-preview",
  CATALOG: "/abayas",
  CART: "/cart",
} as const;

export const DASHBOARD_IDS = {
  MAIN_CONTENT: "main-content",
  ORDERS_HEADING: "my-orders-heading",
  ADD_LISTING_HEADING: "add-listing-heading",
  ADD_LISTING_STEP_HEADING: "add-listing-step-heading",
  LISTINGS_HEADING: "listings-heading",
  LISTINGS_FILTER: "listings-filter",
  REVIEWS_HEADING: "reviews-heading",
  AVERAGE_RATING_HEADING: "average-rating-heading",
  DISTRIBUTION_HEADING: "rating-distribution-heading",
  FOLLOWING_HEADING: "following-heading",
  LIKES_HEADING: "my-likes-heading",
  LIKE_REMOVE_PREFIX: "remove-like-",
} as const;

export const DASHBOARD_ASSETS = {
  LOGO: "/assets/logo2.webp",
  AVATAR: "/assets/user-dashboard/demo-user-avatar.webp",
  LISTING_ABAYAS: "/assets/user-dashboard/listing-abayas.webp",
  LISTING_DRESSES: "/assets/user-dashboard/listing-dresses.webp",
  LISTING_HIJAB: "/assets/user-dashboard/listing-hijab.webp",
  LISTING_TOPS: "/assets/user-dashboard/listing-tops.webp",
  LISTING_DAILY_TOPS: "/assets/user-dashboard/listing-daily-tops.webp",
  ORDER_ITEM_1: "/assets/user-dashboard/order-item-1.webp",
  ORDER_ITEM_2: "/assets/user-dashboard/order-item-2.webp",
  ORDER_ITEM_3: "/assets/user-dashboard/order-item-3.webp",
  ORDER_ITEM_4: "/assets/user-dashboard/order-item-4.webp",
} as const;

export const DASHBOARD_ICON = {
  STROKE_WIDTH: 2,
  CLOSE_STROKE_WIDTH: 2.13,
  SMALL_STROKE_WIDTH: 2.2,
  THIN_STROKE_WIDTH: 1.8,
} as const;

export const DASHBOARD_SIZES = {
  AVATAR_PX: 50,
  ORDER_IMAGE_SIZES: "90px",
  LOGO_SIZES: "200px",
  EAGER_ORDER_IMAGES: 4,
  EAGER_LIKE_IMAGES: 5,
  EAGER_LISTING_IMAGES: 4,
  LISTING_IMAGE_SIZES:
    "(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 360px",
  LIKE_IMAGE_SIZES:
    "(max-width: 424px) 100vw, (max-width: 767px) 50vw, (max-width: 1279px) 33vw, 296px",
} as const;

export const DASHBOARD_FORMAT = {
  LOCALE: "en-US",
  CURRENCY: "USD",
  TIME_ZONE: "UTC",
  PLACED_TIME_ZONE: "America/Chicago",
} as const;

export const DASHBOARD_RULES = {
  EMPTY_COUNT: 0,
  SINGULAR_COUNT: 1,
  NEIGHBOUR_OFFSET: 1,
  FOCUSABLE_TAB_INDEX: -1,
  MIN_TEXT_LENGTH: 1,
  MIN_ITEM_COUNT: 1,
  MIN_TOTAL_MINOR: 0,
  NEXT_PARAM: "next",
  SAFE_ACCOUNT_PATH: /^\/account(?:\/[a-z0-9-]+)*$/i,
  COPY_FEEDBACK_MS: 2000,
  LOCAL_ASSET_PREFIX: "/assets/",
  ISO_DATE: /^\d{4}-\d{2}-\d{2}$/,
} as const;

/** Frontend-only demo access. Turn off with NEXT_PUBLIC_DEMO_LOGIN=false. */
export const DEMO_LOGIN_DISABLED_VALUE = "false";

export const DEMO_CREDENTIALS = {
  email: "demo@labiso.com",
  password: "Labiso123",
} as const;

export const DEMO_SESSION_USER: AuthUser = {
  userId: "demo-user",
  email: DEMO_CREDENTIALS.email,
  name: "Atik Adnan",
  role: "CUSTOMER",
};

export const DEMO_PROFILE: DashboardProfile = {
  name: DEMO_SESSION_USER.name,
  roleLabel: "User",
  avatarSrc: DASHBOARD_ASSETS.AVATAR,
};

export const DEMO_LOGIN_COPY = {
  HEADING: "Demo access",
  EMAIL_LABEL: "Email",
  PASSWORD_LABEL: "Password",
  CTA: "Continue as demo user",
  PENDING_CTA: "Opening dashboard...",
  ERROR: "Unable to start the demo session. Please try again.",
} as const;

export const SHELL_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HOME_ARIA: "Labiso home",
  BRAND_NAME: "Labiso",
  SIDEBAR_ARIA: "Dashboard sidebar",
  NAV_HEADING: "User Dashboard",
  COMING_SOON: "Coming soon",
  LOGOUT_CTA: "Log Out",
  LOGGING_OUT_CTA: "Logging out...",
  LOGOUT_ERROR: "Unable to log out. Please try again.",
  OPEN_MENU_ARIA: "Open dashboard menu",
  CLOSE_MENU_ARIA: "Close dashboard menu",
  MENU_TITLE: "Dashboard menu",
} as const;

export const ORDERS_SEO = {
  TITLE: "My Orders",
  DESCRIPTION: "Track your purchases and manage your orders.",
} as const;

export const ORDER_STATUS_LABELS: Readonly<
  Record<DashboardOrderStatus, string>
> = {
  paid: "Paid",
  shipped: "Shipped",
  cancelled: "Cancelled",
  completed: "Completed",
};

export const ORDERS_COPY = {
  HEADING: "My Orders",
  SUBTITLE: "Track your purchases and manage your orders.",
  FILTERS_ARIA: "Filter orders by status",
  ALL_ORDERS: "All Orders",
  SOLD_BY: "Sold by",
  PURCHASED: "Purchased",
  SEPARATOR: "·",
  ITEM_LABEL: "Item",
  TOTAL_LABEL: "Total Price",
  DETAILS_CTA: "View order details",
  CANCEL_CTA: "Cancel",
  EMPTY_MESSAGE: "No orders found for this status.",
  SHOW_ALL_CTA: "Show all orders",
  CLOSE_ARIA: "Close",
  CANCEL_TITLE: "Cancel This Order?",
  CANCEL_DESCRIPTION:
    "Are you sure you want to cancel this order? You will receive a full refund to your original payment method.",
  KEEP_CTA: "Keep Order",
  CONFIRM_CANCEL_CTA: "Confirm Cancellation",
} as const;

export const ORDER_DETAILS_SEO = {
  TITLE: "Order Details",
} as const;

export const ORDER_DETAILS_IDS = {
  CUSTOMER_HEADING: "order-customer-heading",
  PRODUCTS_HEADING: "order-products-heading",
} as const;

export const ORDER_DETAILS_COPY = {
  BACK_CTA: "Back to all orders",
  ORDER_PREFIX: "Order #",
  TRACK_PREFIX: "TRACK ID #",
  PLACED: "Placed",
  AT: "at",
  ITEM: "item",
  ITEMS: "items",
  QUANTITY_UNIT: "PCS",
  CUSTOMER_EYEBROW: "Recipient",
  CUSTOMER_HEADING: "Customer Information",
  REGION_LABEL: "Region",
  CITY_LABEL: "City",
  ZIP_LABEL: "Zip Code",
  ADDRESS_LABEL: "Address",
  PRODUCTS_EYEBROW: "Materials",
  PRODUCTS_HEADING: "Product Details",
  SUBTOTAL_LABEL: "Grand total:",
  SHIPPING_LABEL: "Shipping:",
  TOTAL_LABEL: "Total:",
} as const;

export const COPY_STATUS_LABELS: Readonly<Record<CopyStatus, string>> = {
  idle: "Copy Track ID",
  copied: "Copied",
  failed: "Copy failed",
};

export const LIKES_SEO = {
  TITLE: "My Likes",
  DESCRIPTION: "Your saved modest fashion pieces, all in one place.",
} as const;

export const LIKES_COPY = {
  HEADING: "My Likes",
  SUBTITLE: "Your saved modest fashion pieces, all in one place.",
  SINGULAR: "like",
  PLURAL: "likes",
  ADD_TO_BAG_CTA: "Add to bag",
  ORIGINAL_PRICE: "Original price",
  EMPTY_MESSAGE:
    "You have no likes yet. Tap the heart on any piece to save it here.",
  EXPLORE_CTA: "Explore abayas",
  VIEW_BAG_CTA: "View bag",
  DISMISS_ARIA: "Dismiss notification",
} as const;

export const FOLLOWING_SEO = {
  TITLE: "Following",
  DESCRIPTION: "Keep up with the sellers and shops you love.",
} as const;

export const FOLLOWING_RULES = {
  MAX_INITIALS: 2,
  MAX_RATING: 5,
  RATING_DECIMALS: 1,
  FOLLOWER_DECIMALS: 1,
  FOLLOWER_DELTA: 1,
  WORD_SEPARATOR: /\s+/,
} as const;

export const FOLLOWING_COPY = {
  HEADING: "Following",
  SUBTITLE: "Keep up with the sellers and shops you love.",
  FOLLOW_CTA: "Follow",
  FOLLOWING_CTA: "Following",
  VIEW_SHOP_CTA: "View shop",
  RATING_LABEL: "Rating",
  FOLLOWER: "follower",
  FOLLOWERS: "followers",
  LISTING: "listing",
  LISTINGS: "listings",
  FOLLOWED: "Now following",
  UNFOLLOWED: "Unfollowed",
  EMPTY_MESSAGE: "You are not following any sellers yet.",
  EXPLORE_CTA: "Discover sellers",
} as const;

export const REVIEWS_SEO = {
  TITLE: "Customer Reviews",
  DESCRIPTION: "Your feedback helps build a trusted Labiso community.",
} as const;

export const REVIEWS_RULES = {
  MIN_RATING: 1,
  MAX_RATING: 5,
  RATING_DECIMALS: 1,
  PERCENT_SCALE: 100,
  COUNT_DELTA: 1,
  STARS_ASCENDING: [1, 2, 3, 4, 5],
  STARS_DESCENDING: [5, 4, 3, 2, 1],
} as const;

export const REVIEWS_COPY = {
  HEADING: "Customer Reviews",
  SUBTITLE: "Your feedback helps build a trusted Labiso community.",
  AVERAGE_LABEL: "Average Rating",
  DISTRIBUTION_LABEL: "Rating Distribution",
  REVIEW: "review",
  REVIEWS: "reviews",
  STAR: "star",
  STARS: "stars",
  PUBLISHED: "Published",
  DELETE_CTA: "Delete",
  EMPTY_MESSAGE: "No customer reviews yet.",
  DELETE_TITLE: "Delete This Review?",
  DELETE_DESCRIPTION:
    "Are you sure you want to delete this review? This action cannot be undone.",
  KEEP_CTA: "Keep Review",
  CONFIRM_DELETE_CTA: "Delete Review",
} as const;

export const LISTINGS_SEO = {
  TITLE: "My Listings",
  DESCRIPTION: "Manage your products and keep your shop up to date.",
} as const;

export const LISTING_CONDITION_LABELS: Readonly<
  Record<ListingCondition, string>
> = {
  brandNew: "New with Tags",
  likeNew: "Like New",
  usedExcellent: "Like New",
  usedGood: "Good",
  usedFair: "Fair",
};

export const LISTINGS_RULES = {
  ALL_CATEGORIES: "",
  SIZE_SEPARATOR: ",",
  PERCENT_SCALE: 100,
  NO_DISCOUNT: 0,
  MIN_PRICE_MINOR: 1,
  MAX_PRICE: 100000,
  MAX_TITLE_LENGTH: 60,
  MAX_SIZES: 10,
  MAX_SIZE_LENGTH: 10,
  PRICE_PATTERN: /^\d+(?:\.\d{1,2})?$/,
  FIELD_ID_PREFIX: "listing-field-",
  ERROR_ID_SUFFIX: "-error",
} as const;

export const LISTINGS_COPY = {
  HEADING: "My Listings",
  SUBTITLE: "Manage your products and keep your shop up to date.",
  FILTER_LABEL: "Sort by:",
  ALL_CATEGORIES: "All Categories",
  EDIT_CTA: "Edit",
  DELETE_CTA: "Delete",
  VIEW_SHOP_CTA: "View in shop",
  ORIGINAL_PRICE: "Original price",
  LISTING: "listing",
  LISTINGS: "listings",
  EMPTY_MESSAGE: "You have no listings yet.",
  ADD_CTA: "Add New Listing",
  NO_MATCH_MESSAGE: "No listings found in this category.",
  SHOW_ALL_CTA: "Show all listings",
  DELETE_TITLE: "Delete This Listing?",
  DELETE_DESCRIPTION:
    "Are you sure you want to delete this listing? It will be removed from your shop.",
  KEEP_CTA: "Keep Listing",
  CONFIRM_DELETE_CTA: "Delete Listing",
  EDIT_TITLE: "Edit Listing",
  CANCEL_CTA: "Cancel",
  SAVE_CTA: "Save Changes",
  TITLE_LABEL: "Title",
  SIZES_LABEL: "Sizes (comma separated)",
  CATEGORY_LABEL: "Category",
  CONDITION_LABEL: "Condition",
  PRICE_LABEL: "Price ($)",
  COMPARE_AT_LABEL: "Original price ($, optional)",
  TITLE_ERROR: "Enter a title.",
  TITLE_LENGTH_ERROR: "Title is too long.",
  SIZES_ERROR: "Enter sizes separated by commas, such as M,L,XL.",
  PRICE_ERROR: "Enter a valid price.",
  COMPARE_AT_ERROR: "Original price must be higher than the price.",
} as const;
