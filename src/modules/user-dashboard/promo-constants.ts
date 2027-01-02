export const PROMO_SEO = {
  TITLE: "Promo Code",
  DESCRIPTION: "Create and manage promotional codes for your e-commerce platform.",
} as const;

export const PROMO_FORM_SEO = {
  TITLE: "Promo Code Form",
  DESCRIPTION: "Create or edit a promotional code.",
} as const;

export const PROMO_IDS = {
  HEADING: "promo-code-heading",
  STATUS_FILTER: "promo-status-filter",
  TYPE_FILTER: "promo-type-filter",
  CODE: "promo-code-field",
  VALUE: "promo-discount-value",
  MIN_ORDER: "promo-min-order",
  EXPIRY: "promo-expiry-date",
  USAGE: "promo-usage-limit",
  CATEGORY: "promo-category",
  LISTING: "promo-listing",
} as const;

export const PROMO_COPY = {
  HEADING: "Promo Code Management",
  NAV_LABEL: "Promo Code",
  SUBTITLE: "Create and manage promotional codes for your e-commerce platform",
  CREATE: "Create Promo Code",
  EDIT_HEADING: "Edit Promo Code",
  CREATE_HEADING: "Create Promo Code",
  BACK: "Back",
  ALL_STATUS: "All Status",
  FIGMA_TYPE_LABEL: "Expired",
  ALL_TYPES: "All Types",
  STATUS_FILTER_ARIA: "Filter by status",
  TYPE_FILTER_ARIA: "Filter by discount type",
  TABLE_LABEL: "Promo codes",
  CODE: "Promo Code",
  DISCOUNT_TYPE: "Discount Type",
  DISCOUNT_VALUE: "Discount Value",
  MIN_ORDER: "Min Order",
  USAGE_LIMIT: "Usage Limit",
  USED_COUNT: "Used Count",
  STATUS: "Status",
  EXPIRY_DATE: "Expiry Date",
  ACTION: "Action",
  VIEW_DETAILS: "View Details",
  EDIT: "Edit",
  DISABLE: "Disable",
  ENABLE: "Enable",
  DELETE: "Delete",
  EMPTY: "No promo codes found for this filter.",
  SHOW_ALL: "Show all promo codes",
  DETAILS_TITLE: "Promo Code Details",
  DETAILS_NAME: "Promo Code Name",
  DETAILS_TYPE: "Discount Type:",
  DETAILS_VALUE: "Discount Value:",
  DETAILS_MIN_ORDER: "Minimum Order:",
  DETAILS_EXPIRY: "Expiry Date:",
  DETAILS_USAGE: "Usage Limited:",
  DETAILS_USER: "Applicable User:",
  DETAILS_CATEGORY: "Applicable Category:",
  DETAILS_LISTING: "Applicable Listing",
  UPDATE_STATUS: "Update Order Status",
  EXPIRY_STATUS: "Expiry",
  CLOSE: "Close",
  REMOVE_LISTING: "Remove listing",
  SAVE: "Save Changes",
  PERCENTAGE_TYPE: "Percentage (%)",
  FIXED_TYPE: "Fixed Amount ($)",
  MIN_ORDER_AMOUNT: "Minimum Order Amount",
  UNLIMITED: "Unlimited",
  APPLICABLE_CATEGORY: "Applicable Category",
  SELECT_LISTING: "Select listing",
  FIGMA_LISTING_VALUE: "iPhone",
  CODE_REQUIRED: "Enter a promo code.",
  VALUE_REQUIRED: "Enter a discount value.",
  MIN_ORDER_REQUIRED: "Enter a minimum order amount.",
  EXPIRY_REQUIRED: "Choose an expiry date.",
  USAGE_REQUIRED: "Enter a usage limit or choose Unlimited.",
  DELETE_TITLE: "Delete This Promo Code?",
  DELETE_DESCRIPTION:
    "Are you sure you want to delete this promo code? It will be removed from the list.",
  KEEP_DELETE: "Keep Promo Code",
  CONFIRM_DELETE: "Delete Promo Code",
  CREATED: "Promo code created.",
  UPDATED: "Promo code updated.",
  DELETED: "Promo code deleted.",
  STATUS_UPDATED: "Promo code status updated.",
} as const;

export const PROMO_STATUS_LABELS = {
  active: "Active",
  disabled: "Disabled",
  expired: "Expired",
} as const;

export const PROMO_TYPE_LABELS = {
  percentage: "Perchatage",
  fixed: "Fixed",
} as const;

export const PROMO_DETAILS_TYPE_LABELS = {
  percentage: "Perchantage",
  fixed: "Fixed",
} as const;

export const PROMO_RULES = {
  MENU_OFFSET: 8,
  MENU_PADDING: 12,
  MENU_SETTLE_MS: 0,
  ID_PREFIX: "promo-",
  ID_PAD: 2,
  ALL_FILTER: "all",
  FIGMA_TYPE_FILTER: "figma",
  DEFAULT_USER: "New User",
  DEFAULT_CATEGORY: "iPhone",
  DEFAULT_LISTING: "iPhone 16 plus",
  DEFAULT_LISTING_COUNT: 10,
  EDIT_LISTINGS: ["abayas for women", "tops"],
  CATEGORY_OPTIONS: ["iPhone", "Abayas", "Dresses"],
  LISTING_OPTIONS: ["iPhone 16 plus", "abayas for women", "tops"],
  CREATE_EXPIRY: "2026-04-27",
  MIN_CODE_LENGTH: 1,
  MIN_VALUE: 0,
} as const;

export const PROMO_SIZES = {
  PLUS_PX: 20,
  FILTER_PX: 16,
  CHEVRON_PX: 16,
  DOTS_PX: 24,
  CLOSE_PX: 14,
  TAG_PX: 16,
  CHIP_CLOSE_PX: 16,
  BACK_PX: 20,
  CALENDAR_PX: 20,
  SELECT_CHEVRON_PX: 24,
} as const;

export const PROMO_ASSETS = {
  PLUS: "/assets/user-dashboard/promo-plus.svg",
  FILTER: "/assets/user-dashboard/promo-filter.svg",
  CHEVRON: "/assets/user-dashboard/promo-chevron.svg",
  CHEVRON_ALT: "/assets/user-dashboard/promo-chevron-alt.svg",
  DOTS: "/assets/user-dashboard/promo-dots.svg",
  CLOSE: "/assets/user-dashboard/promo-close.svg",
  TAG: "/assets/user-dashboard/promo-tag.svg",
  CHIP_CLOSE: "/assets/user-dashboard/promo-chip-close.svg",
  BACK: "/assets/user-dashboard/promo-back.svg",
  CALENDAR: "/assets/user-dashboard/promo-calendar.svg",
  SELECT_CHEVRON: "/assets/user-dashboard/promo-select-chevron.svg",
} as const;

export const PROMO_STATUS_FILTERS = [
  { value: "all", label: PROMO_COPY.ALL_STATUS },
  { value: "active", label: PROMO_STATUS_LABELS.active },
  { value: "disabled", label: PROMO_STATUS_LABELS.disabled },
  { value: "expired", label: PROMO_STATUS_LABELS.expired },
] as const;

export const PROMO_TYPE_FILTERS = [
  { value: "figma", label: PROMO_COPY.FIGMA_TYPE_LABEL },
  { value: "all", label: PROMO_COPY.ALL_TYPES },
  { value: "percentage", label: PROMO_TYPE_LABELS.percentage },
  { value: "fixed", label: PROMO_TYPE_LABELS.fixed },
] as const;
