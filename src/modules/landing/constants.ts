export const LANDING_ROUTES = {
  HOME: "/",
  EXPLORE: "/products",
  SELL: "/register?intent=sell",
  REGISTER: "/register",
  LOGIN: "/login",
  ACCOUNT: "/account",
  ADD_LISTING: "/account/add-listing",
  LIKES: "/account/likes",
  MESSAGES: "/account/messages",
  WISHLIST: "/favourites",
  CART: "/cart",
  STORY: "/products?collection=story",
  ABOUT: "/about",
  HOW_IT_WORKS: "/how-it-works",
  FEES: "/fees",
  BUYER_PROTECTION: "/buyer-protection",
  SELLER_GUIDELINES: "/seller-guidelines",
  FAQ: "/faq",
  CONTACT: "/contact",
  TERMS: "/terms",
  PRIVACY: "/privacy",
  SELLERS: "/sellers",
  ABAYAS: "/abayas",
  CATEGORY_PREFIX: "/categories/",
  PRODUCT_PREFIX: "/products/",
} as const;

export const LANDING_ASSETS = {
  ANNOUNCEMENT_SPARKLES: "/assets/landing/announcement-sparkles.svg",
  ANNOUNCEMENT_DIVIDER: "/assets/landing/announcement-divider.svg",
  ANNOUNCEMENT_ARROW: "/assets/landing/announcement-arrow-right.svg",
  LOGO: "/assets/logo2.webp",
  ICON_SEARCH: "/assets/landing/icon-search.svg",
  ICON_HEADER_HEART: "/assets/landing/icon-header-heart.svg",
  ICON_HEADER_CART: "/assets/landing/icon-header-cart.svg",
  HERO_MODELS: "/assets/landing/hero-models.webp",
  HERO_VALUE_DISCOVER: "/assets/landing/hero-value-discover.svg",
  HERO_VALUE_SELL: "/assets/landing/hero-value-sell.svg",
  HERO_VALUE_PURPOSE: "/assets/landing/hero-value-purpose.svg",
  ICON_HEART_OUTLINE: "/assets/landing/icon-heart-outline.svg",
  ICON_HEART_FILLED: "/assets/landing/icon-heart-filled.svg",
  ICON_BAG_DARK: "/assets/landing/icon-bag-dark.svg",
  ICON_BAG_WHITE: "/assets/landing/icon-bag-white.svg",
  PRODUCT_DRESS: "/assets/landing/product-dress.webp",
  PRODUCT_HANDBAG: "/assets/landing/product-handbag.webp",
  PRODUCT_JEWELRY: "/assets/landing/product-jewelry.webp",
  PRODUCT_TRADITIONAL: "/assets/landing/product-traditional.webp",
  CATEGORY_ABAYAS: "/assets/landing/category-abayas.webp",
  CATEGORY_DRESSES: "/assets/landing/category-dresses.webp",
  CATEGORY_DIRACS: "/assets/landing/category-diracs.webp",
  CATEGORY_HIJABS: "/assets/landing/category-hijabs.webp",
  CATEGORY_TOPS: "/assets/landing/category-tops.webp",
  ICON_CATEGORY_ARROW: "/assets/landing/icon-category-arrow.svg",
  ICON_CAROUSEL_PREV: "/assets/landing/icon-carousel-prev.svg",
  ICON_CAROUSEL_NEXT: "/assets/landing/icon-carousel-next.svg",
  STORY_COMMUNITY: "/assets/landing/story-community.webp",
  ICON_STORY_ARROW: "/assets/landing/icon-story-arrow.svg",
  SELLER_CLOSET: "/assets/landing/seller-closet.webp",
  ICON_FOLLOW_PLUS: "/assets/landing/icon-follow-plus.svg",
  FOOTER_LOGO_MARK: "/assets/landing/footer-logo-mark.svg",
  FOOTER_LOGO_WORDMARK: "/assets/landing/footer-logo-wordmark.svg",
  FOOTER_DIVIDER: "/assets/landing/footer-divider.svg",
  ICON_SOCIAL_FACEBOOK: "/assets/landing/icon-social-facebook.svg",
  ICON_SOCIAL_INSTAGRAM: "/assets/landing/icon-social-instagram.svg",
} as const;

export const LANDING_CURRENCY = {
  SYMBOL: "$",
} as const;

export const LANDING_COUNTS = {
  NAV_CATEGORIES: 14,
  HERO_HIGHLIGHTS: 3,
  PRODUCTS_PER_ROW: 5,
  PRODUCT_ROWS_PER_SECTION: 3,
  PRODUCTS_PER_SECTION: 15,
  DISCOVER_SELLERS: 4,
  SINGULAR_COUNT: 1,
  EMPTY_COUNT: 0,
  INCREMENT_STEP: 1,
  MAX_BADGE_DISPLAY: 99,
} as const;

export const LANDING_CAROUSEL = {
  INITIAL_INDEX: 0,
  STEP: 1,
  DESKTOP_VISIBLE_COUNT: 5,
  LAPTOP_VISIBLE_COUNT: 4,
  TABLET_VISIBLE_COUNT: 3,
  MOBILE_LARGE_VISIBLE_COUNT: 2,
  MOBILE_SMALL_VISIBLE_COUNT: 1,
  PERCENT_FULL: 100,
} as const;

export const LANDING_BREAKPOINTS = {
  DESKTOP_MIN_PX: 1280,
  LAPTOP_MIN_PX: 1024,
  TABLET_MIN_PX: 768,
  MOBILE_LARGE_MIN_PX: 425,
  COMPACT_CATEGORY_NAV_MAX_PX: 1024,
} as const;

export const LANDING_TIMING = {
  BAG_TOAST_DURATION_MS: 3200,
} as const;

export const LANDING_ICON_SIZES = {
  SM: 18,
  MD: 20,
  LG: 24,
  SOCIAL: 26,
  HEADER_ACTION: 30,
  CAROUSEL_ARROW: 42,
} as const;

export const LANDING_KEYS = {
  ESCAPE: "Escape",
} as const;

export const LANDING_SEARCH = {
  MAX_QUERY_LENGTH: 100,
  SLICE_START: 0,
} as const;

export const A11Y_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  MAIN_CONTENT_ID: "main-content",
  HERO_HIGHLIGHTS_HEADING: "Why shop and sell on Labiso",
} as const;

export const FRAUNCES_VARIATION_STYLE = {
  fontVariationSettings: '"SOFT" 0, "WONK" 1',
} as const;

export const ANNOUNCEMENT_COPY = {
  MESSAGE: "0% Commission for the first 3 months",
  CTA: "Start Selling",
} as const;

export const HEADER_COPY = {
  BRAND_NAME: "Labiso",
  HOME_ARIA: "Labiso home",
  SEARCH_LABEL: "Search products",
  SEARCH_PLACEHOLDER: "What are you looking for?",
  SEARCH_CTA: "Search",
  WISHLIST_ARIA: "Wishlist",
  BAG_ARIA: "Shopping bag",
  SELL_CTA: "Sell",
  REGISTER_CTA: "Register",
  LOGIN_CTA: "Log in",
  ACCOUNT_CTA: "Dashboard",
  CATEGORY_NAV_ARIA: "Product categories",
  MOBILE_MENU_OPEN_ARIA: "Open navigation menu",
  MOBILE_MENU_CLOSE_ARIA: "Close navigation menu",
  MOBILE_MENU_DIALOG_ARIA: "Mobile navigation",
} as const;

export const HERO_COPY = {
  TITLE_PREFIX: "Give Modest Fashion a",
  TITLE_LINE_ONE: "Give Modest",
  TITLE_LINE_TWO: "Fashion a",
  TITLE_ACCENT: "Second Life.",
  SUBTITLE:
    "Discover unique pre-loved modest pieces and find something special for your wardrobe.",
  PRIMARY_CTA: "Explore Collection",
  SECONDARY_CTA: "Start Selling",
  IMAGE_ALT: "Four stylish women wearing curated modest fashion outfits",
} as const;

export const PRODUCT_SECTION_COPY = {
  SUGGESTED_TITLE: "Suggested for You",
  SUGGESTED_SUBTITLE: "Discover pieces selected for your style.",
  RECENTLY_VIEWED_TITLE: "Recently viewed",
  YOU_LIKES_TITLE: "You Likes",
  ADD_TO_BAG_CTA: "Add to bag",
  WISHLIST_ADD_PREFIX: "Add",
  WISHLIST_REMOVE_PREFIX: "Remove",
  WISHLIST_SUFFIX: "to wishlist",
  EMPTY_FILTER_MESSAGE: "No pieces match your current filter.",
  CLEAR_FILTERS_CTA: "Clear filters",
  FILTER_RESULTS_PREFIX: "Showing results for",
  BAG_TOAST_PREFIX: "Added",
  BAG_TOAST_SUFFIX: "to your bag",
  DISMISS_TOAST_ARIA: "Dismiss notification",
} as const;

export const CATEGORY_SECTION_COPY = {
  TITLE: "Shop by Category",
  SUBTITLE: "Explore fashion that reflects your individuality.",
  PREV_ARIA: "Previous categories",
  NEXT_ARIA: "Next categories",
  SINGULAR_PIECE_LABEL: "curated piece",
  PLURAL_PIECE_LABEL: "curated pieces",
} as const;

export const STORY_COPY = {
  TITLE: "More Than Fashion. A Community of Style, Culture & Connection.",
  PARAGRAPHS: [
    "Labiso is a marketplace built to celebrate modest fashion, individuality, and community. Inspired by the meaning of dressing in Somali, we bring together beautiful new and pre-loved modest wear from independent sellers.",
    "From elegant abayas and jilbabs to everyday essentials and timeless accessories, discover pieces that reflect your style and story.",
    "We believe fashion should connect people, empower independent sellers, and create opportunities within our communities.",
  ],
  CTA: "Discover Our Story",
  IMAGE_ALT: "Woman browsing an independent curated modest fashion boutique",
} as const;

export const SELLERS_SECTION_COPY = {
  TITLE: "Discover Sellers",
  SUBTITLE: "Meet the independent sellers bringing unique styles to Labiso.",
  VIEW_ALL: "View All Seller",
  FOLLOW_CTA: "Follow",
  FOLLOWING_CTA: "Following",
  SINGULAR_PIECE_LABEL: "piece",
  PLURAL_PIECE_LABEL: "pieces",
  META_SEPARATOR: "·",
} as const;

export const FOOTER_COPY = {
  TAGLINE: "The marketplace for pre-loved modest wear.",
  DESCRIPTION:
    "Buy and sell new and pre-loved modest fashion abayas, dresses, diracs, hijabs and more. Launching in Seattle, USA.",
  SHOP_HEADING: "Shop",
  COMPANY_HEADING: "Company",
  LEGAL_HEADING: "Legal",
  COPYRIGHT: "Copyright © 2026 Labiso. All rights reserved.",
  FACEBOOK_ARIA: "Follow Labiso on Facebook",
  INSTAGRAM_ARIA: "Follow Labiso on Instagram",
} as const;
