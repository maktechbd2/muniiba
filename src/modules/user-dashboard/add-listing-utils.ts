import {
  getCategoryFilterKeys,
  listingCategoryToSlug,
} from "@/modules/abayas/storefront-filter-options";
import {
  percentageOf,
  subtractMoney,
  toMinorUnits,
} from "@/shared/utils/money";
import { ADD_LISTING_COPY, ADD_LISTING_RULES } from "./add-listing-constants";
import { listingDraftSchema, STEP_SCHEMAS } from "./add-listing-schema";
import { DASHBOARD_FORMAT, DASHBOARD_RULES } from "./constants";
import { priceInputSchema } from "./schema";
import {
  ADD_LISTING_STEPS,
  type AddListingStep,
  type CommissionTier,
  type DraftOption,
  type DraftErrors,
  type EarningsEstimate,
  type Listing,
  type ListingDraft,
  type ListingPhoto,
} from "./types";
import { formatOrderTotal } from "./utils";

const ZERO = DASHBOARD_RULES.EMPTY_COUNT;
const NUMBER_FORMATTER = new Intl.NumberFormat(DASHBOARD_FORMAT.LOCALE);

function getPhotoError(file: File): string | null {
  if (!ADD_LISTING_RULES.PHOTO_TYPES.includes(file.type)) {
    return ADD_LISTING_COPY.PHOTO_TYPE_ERROR;
  }
  return file.size > ADD_LISTING_RULES.MAX_PHOTO_BYTES
    ? ADD_LISTING_COPY.PHOTO_SIZE_ERROR
    : null;
}

export function validatePhotoFiles(
  files: readonly File[],
  currentCount: number
): { readonly accepted: readonly File[]; readonly error: string | null } {
  const valid = files.filter((file) => getPhotoError(file) === null);
  const accepted = valid.slice(
    ZERO,
    Math.max(ZERO, ADD_LISTING_RULES.MAX_PHOTOS - currentCount)
  );
  const fileError = files.map(getPhotoError).find(Boolean) ?? null;
  const limitError =
    accepted.length < valid.length ? ADD_LISTING_COPY.PHOTO_LIMIT_ERROR : null;
  return { accepted, error: fileError ?? limitError };
}

export function canAddPhotos(photos: readonly ListingPhoto[]): boolean {
  return photos.length < ADD_LISTING_RULES.MAX_PHOTOS;
}

export function movePhotoToFront(
  photos: readonly ListingPhoto[],
  id: string
): readonly ListingPhoto[] {
  return [
    ...photos.filter((photo) => photo.id === id),
    ...photos.filter((photo) => photo.id !== id),
  ];
}

export function isCoverPhoto(index: number): boolean {
  return index === ADD_LISTING_RULES.COVER_INDEX;
}

function toPhotoNumber(index: number): number {
  return index + ADD_LISTING_RULES.STEP_OFFSET;
}

export function buildPhotoAlt(index: number): string {
  return `Product photo ${toPhotoNumber(index)}`;
}

export function buildRemovePhotoLabel(index: number): string {
  return `Remove photo ${toPhotoNumber(index)}`;
}

export function buildCoverPhotoLabel(index: number): string {
  return `Make photo ${toPhotoNumber(index)} the cover`;
}

export function formatCharCount(count: number, max: number): string {
  return `${NUMBER_FORMATTER.format(count)}/${NUMBER_FORMATTER.format(max)} characters`;
}

export function buildDraftFieldId(field: keyof ListingDraft): string {
  return `${ADD_LISTING_RULES.FIELD_ID_PREFIX}${field}`;
}

export function buildDraftErrorId(field: keyof ListingDraft): string {
  return `${buildDraftFieldId(field)}${ADD_LISTING_RULES.ERROR_ID_SUFFIX}`;
}

export function buildDraftHintId(field: keyof ListingDraft): string {
  return `${buildDraftFieldId(field)}${ADD_LISTING_RULES.HINT_ID_SUFFIX}`;
}

export function buildDescribedBy(
  field: keyof ListingDraft,
  hasError: boolean,
  hasHint: boolean
): string | undefined {
  const ids = [
    hasError && buildDraftErrorId(field),
    hasHint && buildDraftHintId(field),
  ].filter(Boolean);
  return ids.length > ZERO ? ids.join(" ") : undefined;
}

function categoryRequiresSize(category: string): boolean {
  return getCategoryFilterKeys(listingCategoryToSlug(category)).includes("size");
}

function applyCategorySizeRule(
  draft: ListingDraft,
  errors: DraftErrors
): void {
  if (categoryRequiresSize(draft.category) && !draft.size.trim()) {
    errors.size ??= ADD_LISTING_COPY.SIZE_ERROR;
  }
}

export function validateStep(
  step: AddListingStep,
  draft: ListingDraft
): DraftErrors {
  const result = STEP_SCHEMAS[step].safeParse(draft);
  const errors: DraftErrors = {};
  for (const { path, message } of result.error?.issues ?? []) {
    errors[path[ZERO] as keyof ListingDraft] ??= message;
  }
  if (step === "details") {
    applyCategorySizeRule(draft, errors);
  }
  return errors;
}

export function hasErrors(errors: DraftErrors): boolean {
  return Object.values(errors).some(Boolean);
}

export function getStep(index: number): AddListingStep {
  return ADD_LISTING_STEPS[index] ?? ADD_LISTING_STEPS[ZERO];
}

export function isFirstStep(index: number): boolean {
  return index === ADD_LISTING_RULES.FIRST_STEP;
}

export function createListingPhoto(file: File): ListingPhoto {
  const url = URL.createObjectURL(file);
  return { id: url, url };
}

export function isLastStep(index: number): boolean {
  return index === ADD_LISTING_STEPS.length - ADD_LISTING_RULES.STEP_OFFSET;
}

export function getNextLabel(index: number): string {
  return isLastStep(index)
    ? ADD_LISTING_COPY.PUBLISH_CTA
    : ADD_LISTING_COPY.CONTINUE_CTA;
}

export function formatStepProgress(index: number): string {
  return `Step ${index + ADD_LISTING_RULES.STEP_OFFSET} of ${ADD_LISTING_STEPS.length}`;
}

function parsePriceMinor(price: string): number {
  const result = priceInputSchema.safeParse(price);
  return result.success
    ? toMinorUnits(result.data, DASHBOARD_FORMAT.CURRENCY)
    : ZERO;
}

export function estimateEarnings(
  price: string,
  commissionPercent: number
): EarningsEstimate {
  const priceMinor = parsePriceMinor(price);
  const commissionMinor = percentageOf(priceMinor, commissionPercent);
  return {
    priceMinor,
    commissionMinor,
    earningsMinor: subtractMoney(priceMinor, commissionMinor),
  };
}

export function formatCommissionTier({ name, percent }: CommissionTier): string {
  return `${name} · ${percent}%`;
}

export function formatEarningsNote({ name, percent }: CommissionTier): string {
  return `This estimate uses your current ${percent}% ${name.toLowerCase()} period. Actual commission is calculated from your applicable tier and current system configuration at the time of sale.`;
}

export function buildEarningsRows(
  { priceMinor, commissionMinor }: EarningsEstimate,
  tier: CommissionTier
): readonly DraftOption[] {
  return [
    { label: ADD_LISTING_COPY.PRODUCT_PRICE, value: formatOrderTotal(priceMinor) },
    {
      label: ADD_LISTING_COPY.COMMISSION_TIER,
      value: formatCommissionTier(tier),
    },
    {
      label: ADD_LISTING_COPY.COMMISSION,
      value: formatOrderTotal(commissionMinor),
    },
  ];
}

export function buildListingFromDraft(
  draft: ListingDraft,
  id: string
): Listing | null {
  const result = listingDraftSchema.safeParse(draft);
  if (!result.success) {
    return null;
  }
  const sizeErrors: DraftErrors = {};
  applyCategorySizeRule(draft, sizeErrors);
  if (sizeErrors.size) {
    return null;
  }
  const { photos, title, description, category, price, ...attributes } =
    result.data;
  const photoUrls = photos.map((photo) => photo.url);
  const listingSize = attributes.size.trim() || "One Size";
  return {
    id,
    title,
    sizes: [listingSize],
    category,
    condition: attributes.condition,
    priceMinor: toMinorUnits(price, DASHBOARD_FORMAT.CURRENCY),
    compareAtMinor: null,
    imageSrc: photoUrls[ADD_LISTING_RULES.COVER_INDEX] ?? "",
    details: { description, photoUrls, attributes },
  };
}
