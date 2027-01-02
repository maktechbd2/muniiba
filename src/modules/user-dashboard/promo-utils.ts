import { DASHBOARD_ROUTES } from "./constants";
import {
  PROMO_COPY,
  PROMO_RULES,
  PROMO_TYPE_LABELS,
} from "./promo-constants";
import type {
  PromoCodeRecord,
  PromoDiscountType,
  PromoStatusFilter,
  PromoTypeFilter,
} from "./promo-data";

export interface PromoDraft {
  readonly code: string;
  readonly discountType: PromoDiscountType;
  readonly discountValue: string;
  readonly minOrder: string;
  readonly expiryDate: string;
  readonly usageLimit: string;
  readonly isUnlimited: boolean;
  readonly applicableCategory: string;
  readonly listings: readonly string[];
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function parsePromoStatusFilter(value: string): PromoStatusFilter {
  if (value === "active" || value === "disabled" || value === "expired") {
    return value;
  }
  return PROMO_RULES.ALL_FILTER;
}

export function parsePromoTypeFilter(value: string): PromoTypeFilter {
  if (value === "all" || value === "percentage" || value === "fixed") {
    return value;
  }
  return PROMO_RULES.FIGMA_TYPE_FILTER;
}

export function filterPromoCodes(
  codes: readonly PromoCodeRecord[],
  status: PromoStatusFilter,
  type: PromoTypeFilter
): readonly PromoCodeRecord[] {
  return codes.filter((code) => {
    const statusMatch = status === "all" || code.status === status;
    const typeMatch =
      type === PROMO_RULES.FIGMA_TYPE_FILTER ||
      type === "all" ||
      code.discountType === type;
    return statusMatch && typeMatch;
  });
}

export function formatPromoDiscountValue(code: PromoCodeRecord): string {
  return code.discountType === "percentage"
    ? `${code.discountValue}%`
    : `$${code.discountValue}`;
}

export function formatPromoMinOrder(code: PromoCodeRecord): string {
  return `$${code.minOrder}`;
}

export function formatPromoUsageLimit(code: PromoCodeRecord): string {
  return code.usageLimit === null
    ? PROMO_COPY.UNLIMITED
    : String(code.usageLimit);
}

export function formatPromoUsedCount(code: PromoCodeRecord): {
  readonly used: string;
  readonly limit: string;
} {
  return {
    used: String(code.usedCount),
    limit:
      code.usageLimit === null ? "/unlimited" : `/${code.usageLimit}`,
  };
}

export function formatPromoExpiry(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const monthLabel = MONTHS[(month ?? 1) - 1] ?? MONTHS[0];
  return `${monthLabel} ${day}, ${year}`;
}

export function formatPromoDetailsExpiry(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${month}/${day}/${year}`;
}

export function formatPromoFormExpiry(isoDate: string): string {
  return isoDate ? formatPromoDetailsExpiry(isoDate) : "";
}

export function isDefaultDetailsListings(
  listings: readonly string[]
): boolean {
  return (
    listings.length === PROMO_RULES.DEFAULT_LISTING_COUNT &&
    listings.every((listing) => listing === PROMO_RULES.DEFAULT_LISTING)
  );
}

function isUnchangedEditListings(listings: readonly string[]): boolean {
  return (
    listings.length === PROMO_RULES.EDIT_LISTINGS.length &&
    listings.every(
      (listing, index) => listing === PROMO_RULES.EDIT_LISTINGS[index]
    )
  );
}

export function formatPromoTypeLabel(type: PromoDiscountType): string {
  return PROMO_TYPE_LABELS[type];
}

export function buildPromoEditPath(promoId: string): string {
  return `${DASHBOARD_ROUTES.PROMO}/${encodeURIComponent(promoId)}`;
}

export function findPromoById(
  codes: readonly PromoCodeRecord[],
  promoId: string
): PromoCodeRecord | null {
  return codes.find((code) => code.id === promoId) ?? null;
}

export function nextPromoId(codes: readonly PromoCodeRecord[]): string {
  const maxNumber = codes.reduce((highest, code) => {
    const parsed = Number(code.id.replace(PROMO_RULES.ID_PREFIX, ""));
    return Number.isFinite(parsed) ? Math.max(highest, parsed) : highest;
  }, 0);
  return `${PROMO_RULES.ID_PREFIX}${String(maxNumber + 1).padStart(PROMO_RULES.ID_PAD, "0")}`;
}

export function draftFromPromo(code: PromoCodeRecord): PromoDraft {
  return {
    code: code.code,
    discountType: code.discountType,
    discountValue: String(code.discountValue),
    minOrder: String(code.minOrder),
    expiryDate: code.expiryDate,
    usageLimit: code.usageLimit === null ? "" : String(code.usageLimit),
    isUnlimited: code.usageLimit === null,
    applicableCategory: code.applicableCategory,
    listings: isDefaultDetailsListings(code.listings)
      ? PROMO_RULES.EDIT_LISTINGS
      : code.listings,
  };
}

export function emptyPromoDraft(): PromoDraft {
  return {
    code: "",
    discountType: "percentage",
    discountValue: "",
    minOrder: "",
    expiryDate: PROMO_RULES.CREATE_EXPIRY,
    usageLimit: "",
    isUnlimited: false,
    applicableCategory: PROMO_RULES.DEFAULT_CATEGORY,
    listings: PROMO_RULES.EDIT_LISTINGS,
  };
}

export function validatePromoDraft(draft: PromoDraft): string | null {
  if (draft.code.trim().length < PROMO_RULES.MIN_CODE_LENGTH) {
    return PROMO_COPY.CODE_REQUIRED;
  }
  const value = Number(draft.discountValue);
  if (!Number.isFinite(value) || value <= PROMO_RULES.MIN_VALUE) {
    return PROMO_COPY.VALUE_REQUIRED;
  }
  const minOrder = Number(draft.minOrder);
  if (!Number.isFinite(minOrder) || minOrder < PROMO_RULES.MIN_VALUE) {
    return PROMO_COPY.MIN_ORDER_REQUIRED;
  }
  if (!draft.expiryDate) {
    return PROMO_COPY.EXPIRY_REQUIRED;
  }
  if (!draft.isUnlimited) {
    const usage = Number(draft.usageLimit);
    if (!Number.isFinite(usage) || usage <= PROMO_RULES.MIN_VALUE) {
      return PROMO_COPY.USAGE_REQUIRED;
    }
  }
  return null;
}

export function promoFromDraft(
  draft: PromoDraft,
  current: PromoCodeRecord | null,
  id: string
): PromoCodeRecord {
  return {
    id,
    code: draft.code.trim(),
    discountType: draft.discountType,
    discountValue: Number(draft.discountValue),
    minOrder: Number(draft.minOrder),
    usageLimit: draft.isUnlimited ? null : Number(draft.usageLimit),
    usedCount: current?.usedCount ?? 0,
    status: current?.status ?? "active",
    expiryDate: draft.expiryDate,
    applicableUser: current?.applicableUser ?? PROMO_RULES.DEFAULT_USER,
    applicableCategory: draft.applicableCategory,
    listings:
      current &&
      isDefaultDetailsListings(current.listings) &&
      isUnchangedEditListings(draft.listings)
        ? current.listings
        : draft.listings,
  };
}
