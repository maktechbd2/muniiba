import { PROMO_RULES } from "./promo-constants";

export type PromoStatus = "active" | "disabled" | "expired";

export type PromoDiscountType = "percentage" | "fixed";

export type PromoStatusFilter = "all" | PromoStatus;

export type PromoTypeFilter =
  | typeof PROMO_RULES.FIGMA_TYPE_FILTER
  | "all"
  | PromoDiscountType;

export interface PromoCodeRecord {
  readonly id: string;
  readonly code: string;
  readonly discountType: PromoDiscountType;
  readonly discountValue: number;
  readonly minOrder: number;
  readonly usageLimit: number | null;
  readonly usedCount: number;
  readonly status: PromoStatus;
  readonly expiryDate: string;
  readonly applicableUser: string;
  readonly applicableCategory: string;
  readonly listings: readonly string[];
}

const DEMO_EXPIRY = "2025-12-31";
const DETAILS_LISTINGS = Array.from(
  { length: PROMO_RULES.DEFAULT_LISTING_COUNT },
  () => PROMO_RULES.DEFAULT_LISTING
);

function demoPromo(
  id: string,
  code: string,
  discountType: PromoDiscountType,
  status: PromoStatus,
  extras: Partial<
    Pick<
      PromoCodeRecord,
      "discountValue" | "minOrder" | "usageLimit" | "usedCount"
    >
  > = {}
): PromoCodeRecord {
  const isFixed = discountType === "fixed";
  return {
    id,
    code,
    discountType,
    discountValue: extras.discountValue ?? (isFixed ? 100 : 15),
    minOrder: extras.minOrder ?? (isFixed ? 0 : 20),
    usageLimit: extras.usageLimit ?? (isFixed ? null : 100),
    usedCount: extras.usedCount ?? 75,
    status,
    expiryDate: DEMO_EXPIRY,
    applicableUser: PROMO_RULES.DEFAULT_USER,
    applicableCategory: PROMO_RULES.DEFAULT_CATEGORY,
    listings: DETAILS_LISTINGS,
  };
}

/** Figma 252:10657 repeats OLD2025 and Ismail, so each row keeps a unique id. */
export const DEMO_PROMO_CODES: readonly PromoCodeRecord[] = [
  demoPromo("promo-01", "OLD2025", "percentage", "active"),
  demoPromo("promo-02", "OLD2025", "percentage", "disabled"),
  demoPromo("promo-03", "Ismail", "fixed", "expired"),
  demoPromo("promo-04", "OLD2025", "percentage", "disabled"),
  demoPromo("promo-05", "Ismail", "fixed", "active"),
  demoPromo("promo-06", "OLD2025", "percentage", "disabled"),
  demoPromo("promo-07", "Ismail", "fixed", "active"),
  demoPromo("promo-08", "OLD2025", "percentage", "disabled"),
  demoPromo("promo-09", "Ismail", "fixed", "active"),
  demoPromo("promo-10", "OLD2025", "percentage", "disabled"),
  demoPromo("promo-11", "OLD2025", "percentage", "active"),
];
