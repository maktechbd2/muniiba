import type { ZodError } from "zod";
import { CHECKOUT_COPY, CHECKOUT_COUNTS, CHECKOUT_PRICING } from "./constants";
import type {
  BillingFieldErrors,
  BillingFieldName,
  BillingFormValues,
  OrderTotals,
  PromoCodeDefinition,
  RegionOption,
} from "./types";

function roundCurrency(amount: number): number {
  return (
    Math.round(amount * CHECKOUT_PRICING.ROUNDING_FACTOR) /
    CHECKOUT_PRICING.ROUNDING_FACTOR
  );
}

export function formatCheckoutCurrency(amount: number): string {
  return `${CHECKOUT_COPY.CURRENCY_SYMBOL}${amount.toFixed(
    CHECKOUT_PRICING.CURRENCY_DECIMALS
  )}`;
}

export function formatOrderTotalUsd(amount: number): string {
  return `${formatCheckoutCurrency(amount)} ${CHECKOUT_COPY.CURRENCY_SUFFIX}`;
}

export function formatItemUnitPrice(amount: number): string {
  return `${CHECKOUT_COPY.CURRENCY_SYMBOL}${amount}`;
}

function computePromoDiscount(
  subtotal: number,
  promo: PromoCodeDefinition | null
): number {
  if (!promo) {
    return CHECKOUT_PRICING.ZERO_AMOUNT;
  }

  const rawDiscount =
    promo.type === "percentage"
      ? (subtotal * promo.value) / CHECKOUT_PRICING.PERCENTAGE_DIVISOR
      : promo.value;

  return roundCurrency(Math.min(subtotal, Math.max(CHECKOUT_PRICING.ZERO_AMOUNT, rawDiscount)));
}

export function calculateOrderTotals(
  subtotal: number,
  shipping: number,
  taxAndFees: number,
  appliedPromo: PromoCodeDefinition | null
): OrderTotals {
  const discount = computePromoDiscount(subtotal, appliedPromo);
  const grossTotal = subtotal + shipping + taxAndFees - discount;
  const total = roundCurrency(
    Math.max(CHECKOUT_PRICING.ZERO_AMOUNT, grossTotal)
  );

  return {
    subtotal: roundCurrency(subtotal),
    shipping: roundCurrency(shipping),
    taxAndFees: roundCurrency(taxAndFees),
    discount,
    total,
  };
}

export function resolvePromoCode(
  rawCode: string,
  catalog: readonly PromoCodeDefinition[]
): PromoCodeDefinition | null {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return null;
  }

  return catalog.find((entry) => entry.code === normalized) ?? null;
}

export function findRegionCities(
  regionName: string,
  regions: readonly RegionOption[]
): readonly string[] {
  const matched = regions.find((region) => region.name === regionName);
  return matched ? matched.cities : [];
}

export function extractBillingFieldErrors(
  error: ZodError<BillingFormValues>
): BillingFieldErrors {
  const fieldErrors: BillingFieldErrors = {};

  for (const issue of error.issues) {
    const fieldKey = issue.path[CHECKOUT_COUNTS.FIRST_ISSUE_INDEX] as
      | BillingFieldName
      | undefined;
    if (fieldKey && !fieldErrors[fieldKey]) {
      fieldErrors[fieldKey] = issue.message;
    }
  }

  return fieldErrors;
}

export function createOrderReference(timestampMs: number): string {
  const suffix = String(
    Math.abs(timestampMs) % CHECKOUT_COUNTS.ORDER_REFERENCE_MODULO
  ).padStart(
    CHECKOUT_COUNTS.ORDER_REFERENCE_DIGITS,
    CHECKOUT_COPY.ORDER_REFERENCE_PAD
  );
  return `${CHECKOUT_COPY.ORDER_REFERENCE_PREFIX}${suffix}`;
}

export function formatShippingDestination(values: BillingFormValues): string {
  return `${values.address}, ${values.city}, ${values.region} ${values.zipCode}`;
}
