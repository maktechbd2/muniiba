export const SELLERS_PAGE_COUNTS = {
  TOTAL_SELLERS: 12,
  DESKTOP_COLUMNS: 4,
  DESKTOP_ROWS: 3,
  SINGULAR_PIECE_COUNT: 1,
  EMPTY_COUNT: 0,
  INITIAL_COUNTER: 0,
  MAX_QUERY_LENGTH: 100,
  SLICE_START: 0,
  DEFAULT_PIECE_COUNT: 38,
} as const;

export const SELLERS_PAGE_ROUTES = {
  HOME: "/",
  SELLER_DETAIL_PREFIX: "/products?view=sellers&seller=",
} as const;

export const SELLERS_PAGE_ASSETS = {
  CLOSET_IMAGE: "/assets/landing/seller-closet.png",
  FOLLOW_PLUS_ICON: "/assets/landing/icon-follow-plus.svg",
} as const;

export const SELLERS_PAGE_ICON_SIZES = {
  FOLLOW_PLUS: 20,
} as const;

export const SELLERS_PAGE_PATTERNS = {
  HTML_TAGS: /<[^>]*>/g,
  CONTROL_CHARS: /[\u0000-\u001F\u007F]/g,
  MULTI_WHITESPACE: /\s+/g,
} as const;

export const SELLERS_PAGE_IDS = {
  MAIN_CONTENT: "sellers-main-content",
  HEADING: "sellers-directory-heading",
  DIRECTORY_SECTION: "discover-sellers-directory",
} as const;

export const SELLERS_PAGE_KEYS = {
  ESCAPE: "Escape",
} as const;

export const SELLERS_FRAUNCES_STYLE = {
  fontVariationSettings: '"SOFT" 0, "WONK" 1',
} as const;

export const SELLERS_PAGE_COPY = {
  PAGE_TITLE: "Discover Sellers | Labiso",
  PAGE_DESCRIPTION:
    "Meet the independent sellers bringing curated new and pre-loved modest fashion to Labiso.",
  SKIP_TO_CONTENT: "Skip to main content",
  BREADCRUMB_HOME: "Home",
  HEADING: "Discover Sellers",
  SUBTITLE: "Meet the independent sellers bringing unique styles to Labiso.",
  DEFAULT_SELLER_NAME: "The Modern Closet",
  DEFAULT_SPECIALTY: "Contemporary Fashion",
  DEFAULT_CITY: "London",
  FOLLOW_CTA: "Follow",
  FOLLOWING_CTA: "Following",
  FOLLOW_ARIA_PREFIX: "Follow",
  UNFOLLOW_ARIA_PREFIX: "Unfollow",
  SINGULAR_PIECE_LABEL: "piece",
  PLURAL_PIECE_LABEL: "pieces",
  META_SEPARATOR: "·",
  FILTER_SUMMARY_SEPARATOR: " · ",
  FILTER_RESULTS_PREFIX: "Showing sellers for",
  CLEAR_FILTERS_CTA: "Clear filters",
  EMPTY_STATE_MESSAGE:
    "No sellers match your current search or category filter.",
  FOLLOW_ANNOUNCEMENT_FOLLOWED: "Now following",
  FOLLOW_ANNOUNCEMENT_UNFOLLOWED: "Unfollowed",
} as const;
