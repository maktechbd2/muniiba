import { CHECKOUT_ASSETS, CHECKOUT_PRICING } from "./constants";
import type {
  BillingFormValues,
  CheckoutOrderItem,
  PromoCodeDefinition,
  RegionOption,
} from "./types";

export const INITIAL_BILLING_FORM_VALUES: BillingFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  region: "",
  city: "",
  zipCode: "",
  address: "",
};

export const DEFAULT_CHECKOUT_ITEMS: readonly CheckoutOrderItem[] = [
  {
    id: "checkout-item-minimal-gold-jewelry",
    title: "Minimal Gold Jewelry",
    quantity: CHECKOUT_PRICING.ITEM_JEWELRY_QTY,
    displayPrice: CHECKOUT_PRICING.ITEM_JEWELRY_PRICE,
    imageSrc: CHECKOUT_ASSETS.ITEM_MINIMAL_GOLD_JEWELRY,
    imageAlt: "Minimal Gold Jewelry modest fashion listing thumbnail",
  },
  {
    id: "checkout-item-traditional-fashion-outfit",
    title: "Traditional Fashion Outfit",
    quantity: CHECKOUT_PRICING.ITEM_TRADITIONAL_QTY,
    displayPrice: CHECKOUT_PRICING.ITEM_TRADITIONAL_PRICE,
    imageSrc: CHECKOUT_ASSETS.ITEM_TRADITIONAL_FASHION_OUTFIT,
    imageAlt: "Traditional Fashion Outfit black abaya listing thumbnail",
  },
] as const;

export const CHECKOUT_REGIONS: readonly RegionOption[] = [
  {
    name: "Washington",
    cities: ["Seattle", "Bellevue", "Tacoma", "Spokane"],
  },
  {
    name: "California",
    cities: ["Los Angeles", "San Francisco", "San Diego", "San Jose"],
  },
  {
    name: "New York",
    cities: ["New York City", "Brooklyn", "Buffalo", "Albany"],
  },
  {
    name: "Texas",
    cities: ["Houston", "Dallas", "Austin", "San Antonio"],
  },
  {
    name: "Delaware",
    cities: ["Celina", "Wilmington", "Dover", "Newark"],
  },
  {
    name: "Illinois",
    cities: ["Chicago", "Naperville", "Evanston", "Aurora"],
  },
] as const;

export const CHECKOUT_PROMO_CODES: readonly PromoCodeDefinition[] = [
  {
    code: "LABISO10",
    label: "10% off",
    type: "percentage",
    value: CHECKOUT_PRICING.PROMO_LABISO10_PERCENT,
  },
  {
    code: "SAVE20",
    label: "$20 off",
    type: "fixed",
    value: CHECKOUT_PRICING.PROMO_SAVE20_AMOUNT,
  },
] as const;
