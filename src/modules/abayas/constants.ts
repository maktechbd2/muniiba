export const ABAYAS_ROUTES = {
  HOME: "/",
  ABAYAS: "/abayas",
  PRODUCT_PREFIX: "/abayas/",
} as const;

export const ABAYAS_IDS = {
  MAIN_CONTENT: "main-content",
  CATALOG_SECTION: "abayas-catalog-section",
  CATALOG_HEADING: "abayas-catalog-heading",
  FILTER_TOOLBAR: "abayas-filter-toolbar",
} as const;

export const ABAYAS_COUNTS = {
  FILTER_GROUPS: 11,
  ROWS: 11,
  COLUMNS: 5,
  TOTAL_PRODUCTS: 55,
  EMPTY_COUNT: 0,
  INCREMENT_STEP: 1,
  MAX_QUERY_LENGTH: 100,
  SLICE_START: 0,
} as const;

export const ABAYAS_TIMING = {
  BAG_TOAST_DURATION_MS: 3200,
} as const;

export const ABAYAS_KEYS = {
  ESCAPE: "Escape",
  ENTER: "Enter",
  SPACE: " ",
} as const;

export const ABAYAS_CURRENCY = {
  SYMBOL: "$",
} as const;

export const ABAYAS_PRICE_TIERS = {
  UNDER_100: "Under $100",
  BETWEEN_100_200: "$100 - $200",
  BETWEEN_200_350: "$200 - $350",
  OVER_350: "$350+",
} as const;

export const ABAYAS_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_CURRENT: "Abayas",
  ACTIVE_NAV_SLUG: "abayas",
  HEADING: "Abayas",
  SUBTITLE: "Timeless Modesty, Effortless Elegance.",
  DEFAULT_ACTIVE_BRAND: "Supreme",
  CLEAR_ALL_CTA: "Clear ALL",
  FILTERS_REGION_ARIA: "Filter abayas",
  ACTIVE_FILTERS_ARIA: "Active filters",
  REMOVE_FILTER_PREFIX: "Remove",
  REMOVE_FILTER_SUFFIX: "filter",
  ADD_TO_BAG_CTA: "Add to bag",
  WISHLIST_ADD_PREFIX: "Add",
  WISHLIST_REMOVE_PREFIX: "Remove",
  WISHLIST_SUFFIX: "to wishlist",
  BAG_TOAST_PREFIX: "Added",
  BAG_TOAST_SUFFIX: "to your bag",
  DISMISS_TOAST_ARIA: "Dismiss notification",
  EMPTY_STATE_MESSAGE:
    "No abayas match your current filters. Clear filters to view the full collection.",
  META_SEPARATOR: ".",
  SIZE_PREFIX: "Size:",
} as const;

export const ABAYAS_SEO = {
  TITLE: "Abayas — Timeless Modesty, Effortless Elegance | Labiso",
  DESCRIPTION:
    "Explore curated new and pre-loved abayas on Labiso. Filter by size, condition, price, sleeve length, fabric, and more.",
} as const;
