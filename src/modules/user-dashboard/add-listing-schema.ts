import { z } from "zod";
import { ADD_LISTING_COPY, ADD_LISTING_RULES } from "./add-listing-constants";
import { DASHBOARD_RULES, LISTINGS_COPY, LISTINGS_RULES } from "./constants";
import { priceInputSchema } from "./schema";
import { LISTING_CONDITIONS, type AddListingStep } from "./types";

function requiredText(max: number, message: string) {
  return z
    .string()
    .trim()
    .min(DASHBOARD_RULES.MIN_TEXT_LENGTH, message)
    .max(max, ADD_LISTING_COPY.TOO_LONG_ERROR);
}

const optionalText = z
  .string()
  .trim()
  .max(ADD_LISTING_RULES.MAX_ATTRIBUTE_LENGTH, ADD_LISTING_COPY.TOO_LONG_ERROR);

const photosSchema = z.object({
  photos: z
    .array(z.object({ id: z.string(), url: z.string() }))
    .min(DASHBOARD_RULES.MIN_ITEM_COUNT, ADD_LISTING_COPY.PHOTO_REQUIRED)
    .max(ADD_LISTING_RULES.MAX_PHOTOS, ADD_LISTING_COPY.PHOTO_LIMIT_ERROR),
});

const aboutSchema = z.object({
  title: requiredText(LISTINGS_RULES.MAX_TITLE_LENGTH, LISTINGS_COPY.TITLE_ERROR),
  description: requiredText(
    ADD_LISTING_RULES.MAX_DESCRIPTION_LENGTH,
    ADD_LISTING_COPY.DESCRIPTION_ERROR
  ),
});

const categorySchema = z.object({
  category: z
    .string()
    .min(DASHBOARD_RULES.MIN_TEXT_LENGTH, ADD_LISTING_COPY.CATEGORY_ERROR),
});

const detailsSchema = z.object({
  size: requiredText(
    LISTINGS_RULES.MAX_SIZE_LENGTH,
    ADD_LISTING_COPY.SIZE_ERROR
  ),
  condition: z.enum(LISTING_CONDITIONS, ADD_LISTING_COPY.CONDITION_ERROR),
  sleeveLength: optionalText,
  sheerness: optionalText,
  length: optionalText,
  fit: optionalText,
  occasion: optionalText,
  fabric: optionalText,
  brand: optionalText,
  color: optionalText,
});

const priceSchema = z.object({ price: priceInputSchema });

export const STEP_SCHEMAS: Readonly<Record<AddListingStep, z.ZodType>> = {
  photos: photosSchema,
  about: aboutSchema,
  category: categorySchema,
  details: detailsSchema,
  price: priceSchema,
};

export const listingDraftSchema = z.object({
  ...photosSchema.shape,
  ...aboutSchema.shape,
  ...categorySchema.shape,
  ...detailsSchema.shape,
  ...priceSchema.shape,
});
