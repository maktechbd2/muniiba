import { formatMoney, fromMinorUnits, toMinorUnits } from "@/shared/utils/money";
import {
  DASHBOARD_FORMAT,
  DASHBOARD_RULES,
  DASHBOARD_SIZES,
  LISTINGS_COPY,
  LISTINGS_RULES,
} from "./constants";
import { listingFormSchema } from "./schema";
import type {
  Listing,
  ListingFormErrors,
  ListingFormField,
  ListingFormResult,
  ListingFormValues,
} from "./types";

const { CURRENCY, LOCALE } = DASHBOARD_FORMAT;

export function filterListings(
  listings: readonly Listing[],
  category: string
): readonly Listing[] {
  return category === LISTINGS_RULES.ALL_CATEGORIES
    ? listings
    : listings.filter((listing) => listing.category === category);
}

export function getListingCategories(
  listings: readonly Listing[]
): readonly string[] {
  return [...new Set(listings.map((listing) => listing.category))].sort(
    (a, b) => a.localeCompare(b, LOCALE)
  );
}

export function findListingById(
  listings: readonly Listing[],
  id: string | null
): Listing | null {
  return listings.find((listing) => listing.id === id) ?? null;
}

export function applyListingChanges(
  listings: readonly Listing[],
  edits: Readonly<Record<string, Listing>>,
  deletedIds: readonly string[]
): readonly Listing[] {
  return listings
    .filter((listing) => !deletedIds.includes(listing.id))
    .map((listing) => edits[listing.id] ?? listing);
}

export function getDiscountPercent({
  priceMinor,
  compareAtMinor,
}: Listing): number {
  if (compareAtMinor === null || compareAtMinor <= priceMinor) {
    return LISTINGS_RULES.NO_DISCOUNT;
  }
  return Math.round(
    ((compareAtMinor - priceMinor) / compareAtMinor) *
      LISTINGS_RULES.PERCENT_SCALE
  );
}

export function formatListingPrice(priceMinor: number): string {
  return formatMoney(priceMinor, { currency: CURRENCY, locale: LOCALE });
}

export function formatDiscount(percent: number): string {
  return `${percent}% OFF`;
}

export function formatListingMeta({ sizes, category }: Listing): string {
  return `Size: ${sizes.join(LISTINGS_RULES.SIZE_SEPARATOR)}. Category: ${category}`;
}

export function formatListingsCount(count: number): string {
  const label =
    count === DASHBOARD_RULES.SINGULAR_COUNT
      ? LISTINGS_COPY.LISTING
      : LISTINGS_COPY.LISTINGS;
  return `${count} ${label}`;
}

export function formatListingDeleted(title: string): string {
  return `${title} has been deleted.`;
}

export function formatListingSaved(title: string): string {
  return `${title} has been updated.`;
}

export function getListingImageLoading(index: number): "eager" | "lazy" {
  return index < DASHBOARD_SIZES.EAGER_LISTING_IMAGES ? "eager" : "lazy";
}

export function buildFieldId(field: ListingFormField): string {
  return `${LISTINGS_RULES.FIELD_ID_PREFIX}${field}`;
}

export function buildFieldErrorId(field: ListingFormField): string {
  return `${buildFieldId(field)}${LISTINGS_RULES.ERROR_ID_SUFFIX}`;
}

function toPriceInput(priceMinor: number | null): string {
  return priceMinor === null
    ? ""
    : String(fromMinorUnits(priceMinor, CURRENCY));
}

export function toListingFormValues(listing: Listing): ListingFormValues {
  return {
    title: listing.title,
    sizes: listing.sizes.join(LISTINGS_RULES.SIZE_SEPARATOR),
    category: listing.category,
    condition: listing.condition,
    price: toPriceInput(listing.priceMinor),
    compareAt: toPriceInput(listing.compareAtMinor),
  };
}

function collectErrors(
  issues: readonly { path: PropertyKey[]; message: string }[]
): ListingFormErrors {
  const errors: ListingFormErrors = {};
  for (const { path, message } of issues) {
    const field = path[DASHBOARD_RULES.EMPTY_COUNT] as ListingFormField;
    errors[field] ??= message;
  }
  return errors;
}

export function parseListingForm(
  listing: Listing,
  values: ListingFormValues
): ListingFormResult {
  const result = listingFormSchema.safeParse(values);
  if (!result.success) {
    return { errors: collectErrors(result.error.issues) };
  }
  const { price, compareAt, ...fields } = result.data;
  return {
    listing: {
      ...listing,
      ...fields,
      priceMinor: toMinorUnits(price, CURRENCY),
      compareAtMinor:
        compareAt === null ? null : toMinorUnits(compareAt, CURRENCY),
    },
  };
}
