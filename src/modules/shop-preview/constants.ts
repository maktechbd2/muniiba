export const SHOP_PREVIEW_ROUTES = {
  HOME: "/",
  ABAYAS: "/abayas",
  SHOP_PREVIEW: "/shop-preview",
} as const;

export const SHOP_PREVIEW_ASSETS = {
  SELLER_AVATAR: "/assets/shop-preview/seller-avatar.webp",
  PRODUCT_DRESS: "/assets/landing/product-dress.webp",
  PRODUCT_HANDBAG: "/assets/landing/product-handbag.webp",
  PRODUCT_JEWELRY: "/assets/landing/product-jewelry.webp",
  PRODUCT_OUTFIT: "/assets/landing/product-traditional.webp",
} as const;

export const SHOP_PREVIEW_TABS = {
  SHOP: "shop",
  LIKES: "likes",
  REVIEWS: "reviews",
} as const;

export const SHOP_PREVIEW_IDS = {
  MAIN_CONTENT: "main-content",
  PROFILE_SECTION: "shop-preview-profile",
  FILTER_TOOLBAR: "shop-preview-filters",
  LIKES_FILTER_TOOLBAR: "shop-preview-likes-filters",
  PRODUCTS_GRID: "shop-preview-grid",
  LIKES_PANEL: "shop-preview-likes-panel",
  LIKES_GRID: "shop-preview-likes-grid",
  REVIEWS_PANEL: "shop-preview-reviews-panel",
  MESSAGE_TEXTAREA: "shop-message-textarea",
  MESSAGE_ERROR: "shop-message-error",
  MESSAGE_HEADING: "shop-message-modal-heading",
} as const;

export const SHOP_PREVIEW_COUNTS = {
  PRODUCTS_TOTAL: 20,
  PRODUCT_ROWS: 4,
  PRODUCTS_PER_ROW: 5,
  FILTER_DROPDOWNS: 6,
  TABS_COUNT: 3,
  STAR_COUNT: 5,
  AVATAR_SIZE: 112,
  INITIAL_FOLLOWERS: 970,
  FOLLOWER_DELTA: 1,
  EMPTY_COUNT: 0,
  INDEX_OFFSET: 1,
  DEFAULT_LIKES_COUNT: 4,
  PRICE_LOW_MAX: 150,
  PRICE_MID_MAX: 200,
  MAX_QUERY_LENGTH: 80,
  MESSAGE_TEXTAREA_ROWS: 4,
  REVIEW_AVATAR_SIZE: 48,
} as const;

export const SHOP_PREVIEW_DEFAULTS = {
  INITIAL_BRAND_CHIP: "Supreme",
  DEFAULT_PRICE: 185,
  DEFAULT_SIZE: "M",
  DEFAULT_SELLER: "Noor Collection",
} as const;

export const SHOP_PREVIEW_KEYS = {
  ESCAPE: "Escape",
  ENTER: "Enter",
  SPACE: " ",
} as const;

export const SHOP_PREVIEW_PRICE_RANGES = {
  UNDER_150: "Under $150",
  MID_RANGE: "$150 – $200",
  OVER_200: "$200+",
} as const;

export const SHOP_PREVIEW_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_ABAYAS: "Abayas",
  BREADCRUMB_SHOP_PREVIEW: "Shop Preview",
  ACTIVE_NAV_SLUG: "abayas",
  FOLLOWERS_LABEL: "Followers",
  FOLLOWING_STAT_LABEL: "Following",
  FOLLOW_CTA: "Follow",
  FOLLOWING_CTA: "Following",
  MESSAGE_CTA: "Message",
  TAB_SHOP: "Shop",
  TAB_LIKES: "Likes",
  TAB_REVIEWS: "Reviews",
  TABS_ARIA_LABEL: "Shop preview sections",
  FILTERS_REGION_ARIA: "Shop product filters",
  LIKES_FILTERS_REGION_ARIA: "Liked product filters",
  ACTIVE_FILTERS_ARIA: "Active shop filters",
  REMOVE_FILTER_PREFIX: "Remove",
  REMOVE_FILTER_SUFFIX: "filter",
  CLEAR_ALL_CTA: "Clear ALL",
  EMPTY_STATE_TITLE: "No items match your active filters",
  EMPTY_STATE_DESCRIPTION:
    "Try clearing one or more filters to browse the full shop collection.",
  EMPTY_STATE_RESET_CTA: "Reset all filters",
  LIKES_HEADING: "Saved & Liked Pieces",
  REVIEWS_HEADING: "Customer Feedback",
  REVIEW_TIMESTAMP_SEPARATOR: "•",
  MESSAGE_MODAL_TITLE: "Message MD. Ismail Molla",
  MESSAGE_MODAL_SUBTITLE:
    "Ask about garment sizing, bundle deals, or shipping timelines.",
  MESSAGE_INPUT_LABEL: "Your message",
  MESSAGE_INPUT_PLACEHOLDER:
    "Hi Ismail, could you share measurements and bundle pricing?",
  MESSAGE_SEND_CTA: "Send Message",
  MESSAGE_CLOSE_ARIA: "Close message dialog",
  MESSAGE_SENT_CONFIRMATION:
    "Your message has been sent to MD. Ismail Molla. Expect a reply within 24 hours.",
  BAG_TOAST_PREFIX: "Added",
  BAG_TOAST_SUFFIX: "to your bag",
  DISMISS_TOAST_ARIA: "Dismiss notification",
} as const;

export const SHOP_PREVIEW_SEO = {
  TITLE: "MD. Ismail Molla — Shop Preview | Labiso",
  DESCRIPTION:
    "Browse curated modest fashion listings, likes, and verified buyer reviews from MD. Ismail Molla on Labiso.",
} as const;
