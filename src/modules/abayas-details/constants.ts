export const ABAYA_DETAILS_ROUTES = {
  HOME: "/",
  ABAYAS: "/abayas",
  SELLERS: "/sellers",
  SHOP_PREVIEW: "/shop-preview",
  CHECKOUT: "/checkout",
} as const;

export const ABAYA_DETAILS_ASSETS = {
  GALLERY_MAIN: "/assets/abayas-details/gallery-main.webp",
  GALLERY_THUMB_1: "/assets/abayas-details/gallery-thumb-1.webp",
  GALLERY_THUMB_2: "/assets/abayas-details/gallery-thumb-2.webp",
  GALLERY_THUMB_3: "/assets/abayas-details/gallery-thumb-3.webp",
  GALLERY_THUMB_4: "/assets/abayas-details/gallery-thumb-4.webp",
  SELLER_AMINA: "/assets/abayas-details/seller-amina.webp",
  REVIEWER_DARRELL: "/assets/abayas-details/reviewers/darrell.webp",
  REVIEWER_BROOKLYN: "/assets/abayas-details/reviewers/brooklyn.webp",
  REVIEWER_KATHRYN: "/assets/abayas-details/reviewers/kathryn.webp",
  REVIEWER_GUY: "/assets/abayas-details/reviewers/guy.webp",
  REVIEWER_ROBERT: "/assets/abayas-details/reviewers/robert.webp",
  REVIEWER_ESTHER: "/assets/abayas-details/reviewers/esther.webp",
} as const;

export const ABAYA_DETAILS_IDS = {
  MAIN_CONTENT: "main-content",
  PRODUCT_SECTION: "abaya-detail-hero",
  MORE_FROM_SELLER: "more-from-this-seller",
  MORE_FROM_SELLER_HEADING: "more-from-this-seller-heading",
  YOU_MIGHT_ALSO_LIKE: "you-might-also-like",
  YOU_MIGHT_ALSO_LIKE_HEADING: "you-might-also-like-heading",
  MESSAGE_TEXTAREA: "seller-message-textarea",
  MESSAGE_ERROR: "seller-message-error",
  REVIEW_MODAL_HEADING: "customer-feedback-modal-heading",
  REVIEW_MODAL_BACKDROP: "review-modal-backdrop",
} as const;

export const ABAYA_DETAILS_COUNTS = {
  GALLERY_IMAGES: 5,
  THUMBNAIL_START_INDEX: 1,
  THUMBNAIL_COUNT: 4,
  SPECIFICATIONS: 9,
  COLOR_OPTIONS: 6,
  SIZE_OPTIONS: 6,
  STAR_COUNT: 5,
  REVIEW_COUNT: 13,
  REVIEW_ESTHER_REPEAT_COUNT: 8,
  REVIEW_AVATAR_SIZE: 48,
  RECOMMENDATION_CARDS: 5,
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 10,
  QUANTITY_STEP: 1,
  QUANTITY_PAD_LENGTH: 2,
  INITIAL_INDEX: 0,
  EMPTY_COUNT: 0,
  MIN_MESSAGE_LENGTH: 5,
  MAX_MESSAGE_LENGTH: 500,
  MESSAGE_TEXTAREA_ROWS: 4,
  SLICE_START: 0,
} as const;

export const ABAYA_DETAILS_DEFAULTS = {
  DEFAULT_PRODUCT_ID: "abaya-traditional-fashion-outfit-a-1",
  DEFAULT_PRICE: 185,
  DEFAULT_SIZE_CODE: "M",
  DEFAULT_COLOR_ID: "midnight-black",
  PAD_CHAR: "0",
} as const;

export const ABAYA_DETAILS_KEYS = {
  ESCAPE: "Escape",
} as const;

export const ABAYA_DETAILS_TIMING = {
  TOAST_DURATION_MS: 3200,
} as const;

export const ABAYA_DETAILS_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_ABAYAS: "Abayas",
  ACTIVE_NAV_SLUG: "abayas",
  DEFAULT_TITLE: "Traditional Fashion Outfit",
  DEFAULT_RATING_VALUE: "4.9",
  DEFAULT_RATING_COUNT: "(312)",
  CONDITION_BADGE: "LIKE NEW",
  DEFAULT_DESCRIPTION:
    "Elegant and timeless black open abaya crafted from premium artisanal crepe fabric. Designed with a relaxed silhouette and full-length sleeves, making it perfect for everyday wear and special occasions.",
  SPECS_HEADING: "GARMENT SPECIFICATIONS",
  SELLER_NAME: "Amina Atelier",
  SELLER_SOLD: "345 items sold",
  SELLER_RATING: "4.9",
  SELLER_REVIEWS: "(34 reviews)",
  VIEW_SHOP_CTA: "View Atelier Shop",
  COLOR_PREFIX: "COLOR:",
  SIZE_PREFIX: "SELECT SIZE:",
  DECREASE_QTY_ARIA: "Decrease quantity",
  INCREASE_QTY_ARIA: "Increase quantity",
  BUY_NOW_CTA: "Buy Now",
  ADD_TO_BAG_CTA: "Add to Bag",
  LIKE_CTA: "Like",
  LIKED_CTA: "Liked",
  MESSAGE_SELLER_CTA: "Message Seller",
  MORE_FROM_SELLER_HEADING: "More From This Seller",
  YOU_MIGHT_ALSO_LIKE_HEADING: "You Might Also Like This",
  VIEW_PHOTO_ARIA_PREFIX: "View product photo",
  SELECT_COLOR_ARIA_PREFIX: "Select color",
  MESSAGE_MODAL_TITLE: "Message Amina Atelier",
  MESSAGE_MODAL_SUBTITLE:
    "Ask about measurements, fabric drape, or styling before ordering.",
  MESSAGE_INPUT_LABEL: "Your message",
  MESSAGE_INPUT_PLACEHOLDER:
    "Hi Amina, could you confirm the sleeve and shoulder measurements?",
  MESSAGE_SEND_CTA: "Send Message",
  MESSAGE_CLOSE_ARIA: "Close message dialog",
  MESSAGE_SENT_CONFIRMATION:
    "Your message has been sent to Amina Atelier. Expect a reply within 24 hours.",
  MESSAGE_MIN_ERROR: "Please write at least 5 characters for the seller.",
  MESSAGE_MAX_ERROR: "Messages must be 500 characters or fewer.",
  BAG_TOAST_PREFIX: "Added",
  BAG_TOAST_SUFFIX: "to your bag",
  DISMISS_TOAST_ARIA: "Dismiss notification",
  REVIEW_MODAL_HEADING: "Customer Feedback",
  REVIEW_MODAL_CLOSE_ARIA: "Close customer feedback",
  REVIEW_TIMESTAMP_SEPARATOR: "•",
} as const;

export const ABAYA_DETAILS_SEO = {
  TITLE_SUFFIX: "| Abayas | Labiso",
  DESCRIPTION:
    "Inspect full garment specifications, atelier seller details, colors, sizes, and curated recommendations on Labiso.",
} as const;
