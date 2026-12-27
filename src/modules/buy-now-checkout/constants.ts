export const CHECKOUT_ROUTES = {
  HOME: "/",
  ABAYAS: "/abayas",
  ABAYA_DETAIL_BACK: "/abayas/traditional-fashion-outfit",
} as const;

export const CHECKOUT_ASSETS = {
  ITEM_MINIMAL_GOLD_JEWELRY:
    "/assets/checkout/order-minimal-gold-jewelry.webp",
  ITEM_TRADITIONAL_FASHION_OUTFIT:
    "/assets/checkout/order-traditional-fashion-outfit.webp",
} as const;

export const CHECKOUT_IDS = {
  MAIN_CONTENT: "main-content",
  BILLING_FORM: "checkout-billing-form",
  FIRST_NAME: "checkout-first-name",
  LAST_NAME: "checkout-last-name",
  EMAIL: "checkout-email",
  PHONE: "checkout-phone",
  REGION: "checkout-region",
  CITY: "checkout-city",
  ZIP_CODE: "checkout-zip-code",
  ADDRESS: "checkout-address",
  PROMO_CODE: "checkout-promo-code",
  PROMO_ERROR: "checkout-promo-error",
  CONFIRMATION_HEADING: "checkout-confirmation-heading",
  CONFIRMATION_BACKDROP: "checkout-confirmation-backdrop",
} as const;

export const CHECKOUT_PRICING = {
  DEFAULT_SUBTOTAL: 320,
  DEFAULT_SHIPPING: 20,
  DEFAULT_TAX_AND_FEES: 17.99,
  ZERO_AMOUNT: 0,
  CURRENCY_DECIMALS: 2,
  PERCENTAGE_DIVISOR: 100,
  ROUNDING_FACTOR: 100,
  PROMO_LABISO10_PERCENT: 10,
  PROMO_SAVE20_AMOUNT: 20,
  ITEM_JEWELRY_QTY: 1,
  ITEM_JEWELRY_PRICE: 70,
  ITEM_TRADITIONAL_QTY: 3,
  ITEM_TRADITIONAL_PRICE: 250,
} as const;

export const CHECKOUT_COUNTS = {
  FIRST_ISSUE_INDEX: 0,
  MIN_REQUIRED_LENGTH: 1,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 60,
  MIN_PHONE_LENGTH: 7,
  MAX_PHONE_LENGTH: 24,
  MIN_ZIP_LENGTH: 3,
  MAX_ZIP_LENGTH: 16,
  MIN_ADDRESS_LENGTH: 5,
  MAX_ADDRESS_LENGTH: 200,
  MAX_PROMO_LENGTH: 32,
  THUMBNAIL_SIZE: 72,
  ORDER_REFERENCE_DIGITS: 6,
  ORDER_REFERENCE_MODULO: 1_000_000,
  INITIAL_BAG_COUNT: 0,
} as const;

export const CHECKOUT_KEYS = {
  ESCAPE: "Escape",
} as const;

export const CHECKOUT_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  ACTIVE_NAV_SLUG: "abayas",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_ABAYAS: "Abayas",
  BREADCRUMB_CHECKOUT: "Checkout",
  BILLING_HEADING: "Billing Information",
  FIRST_NAME_LABEL: "First name",
  FIRST_NAME_PLACEHOLDER: "First name",
  LAST_NAME_LABEL: "Last name",
  LAST_NAME_PLACEHOLDER: "Last name",
  EMAIL_LABEL: "Email",
  PHONE_LABEL: "Phone Number",
  REGION_LABEL: "Region/State",
  CITY_LABEL: "City",
  SELECT_PLACEHOLDER: "Select...",
  ZIP_CODE_LABEL: "Zip Code",
  ADDRESS_LABEL: "Address",
  ORDER_SUMMARY_HEADING: "Order Summary",
  QTY_MULTIPLIER: "x",
  SUBTOTAL_LABEL: "Sub-total",
  SHIPPING_LABEL: "Shipping",
  DISCOUNT_LABEL_PREFIX: "Promo",
  PROMO_PLACEHOLDER: "Promo code",
  PROMO_INPUT_ARIA: "Promo code",
  APPLY_CTA: "Apply",
  REMOVE_PROMO_ARIA: "Remove promo code",
  TOTAL_LABEL: "Total",
  CURRENCY_SYMBOL: "$",
  CURRENCY_SUFFIX: "USD",
  PLACE_ORDER_CTA: "Place order",
  BACK_CTA: "Back",
  ORDER_REFERENCE_PREFIX: "LBS-",
  ORDER_REFERENCE_PAD: "0",
  CONFIRMATION_HEADING: "Order Confirmed",
  CONFIRMATION_SUBTITLE:
    "Thank you for shopping with Labiso. We have emailed your receipt and seller dispatch details.",
  CONFIRMATION_ORDER_LABEL: "Order Reference",
  CONFIRMATION_CUSTOMER_LABEL: "Recipient",
  CONFIRMATION_EMAIL_LABEL: "Confirmation Sent To",
  CONFIRMATION_SHIPPING_LABEL: "Shipping Destination",
  CONFIRMATION_TOTAL_LABEL: "Total Charged",
  CONFIRMATION_CONTINUE_CTA: "Continue Shopping Abayas",
  CONFIRMATION_CLOSE_ARIA: "Close order confirmation",
  PROMO_EMPTY_ERROR: "Enter a valid promo code such as LABISO10 or SAVE20.",
  PROMO_INVALID_ERROR:
    "That code is not recognized. Try a valid promo code such as LABISO10 or SAVE20.",
  ERR_FIRST_NAME: "Please enter your first name.",
  ERR_LAST_NAME: "Please enter your last name.",
  ERR_EMAIL: "Please enter a valid email address.",
  ERR_PHONE: "Please enter a valid phone number.",
  ERR_REGION: "Please select a region or state.",
  ERR_CITY: "Please select a city.",
  ERR_ZIP: "Please enter a valid zip or postal code.",
  ERR_ADDRESS: "Please enter your full street address.",
} as const;

export const CHECKOUT_SEO = {
  TITLE: "Checkout | Labiso",
  DESCRIPTION:
    "Complete your Labiso modest fashion order by entering billing details and reviewing your order summary.",
} as const;
