export const CART_ROUTES = {
  CHECKOUT: "/checkout",
} as const;

export const CART_IDS = {
  MAIN_CONTENT: "cart-main-content",
  SECTION: "cart-section",
} as const;

export const CART_LIMITS = {
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 10,
  QUANTITY_STEP: 1,
  QUANTITY_PAD_LENGTH: 2,
  MAX_STORED_ITEMS: 200,
  EMPTY_COUNT: 0,
  SINGULAR_COUNT: 1,
} as const;

export const CART_IMAGE_SIZES = {
  AVATAR_PX: 32,
  PRODUCT: "108px",
} as const;

export const CART_CURRENCY = "USD";
export const CART_QUANTITY_PAD_CHAR = "0";

export const CART_COPY = {
  SKIP_TO_CONTENT: "Skip to cart",
  BREADCRUMB_HOME: "Home",
  BREADCRUMB_CURRENT: "Cart",
  HEADING: "Your cart",
  ITEMS_LABEL: "Item(s)",
  TOTAL_LABEL: "Total",
  SHIPPING_NOTE: "Shipping calculated at checkout",
  CHECKOUT_PREFIX: "Checkout",
  SINGULAR_ITEM: "Item",
  PLURAL_ITEMS: "Items",
  COUNT_SINGULAR: "item in your cart",
  COUNT_PLURAL: "items in your cart",
  DECREASE_PREFIX: "Decrease quantity of",
  INCREASE_PREFIX: "Increase quantity of",
  REMOVE_PREFIX: "Remove",
  REMOVE_SUFFIX: "from cart",
  EMPTY_MESSAGE:
    "Your cart is empty. Add a piece you love and it will show up here.",
  EXPLORE_CTA: "Explore abayas",
} as const;

export const CART_SEO = {
  TITLE: "Your Cart | Labiso",
  DESCRIPTION:
    "Review the modest fashion pieces in your Labiso cart, update quantities, and continue to checkout.",
} as const;
