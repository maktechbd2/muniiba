import { z } from "zod";
import {
  DASHBOARD_RULES,
  FOLLOWING_RULES,
  LISTINGS_COPY,
  LISTINGS_RULES,
  REVIEWS_RULES,
} from "./constants";
import { DASHBOARD_ORDER_STATUSES, LISTING_CONDITIONS } from "./types";

const textSchema = z.string().min(DASHBOARD_RULES.MIN_TEXT_LENGTH);
const countSchema = z.number().int().min(DASHBOARD_RULES.MIN_ITEM_COUNT);
const moneySchema = z.number().int().min(DASHBOARD_RULES.MIN_TOTAL_MINOR);

const orderCustomerSchema = z.object({
  name: textSchema,
  email: z.email(),
  phone: textSchema,
  region: textSchema,
  city: textSchema,
  zipCode: textSchema,
  address: textSchema,
});

const orderLineSchema = z.object({
  id: textSchema,
  product: textSchema,
  category: textSchema,
  color: textSchema,
  size: textSchema,
  quantity: countSchema,
  unitMinor: moneySchema,
});

export const dashboardOrderSchema = z.object({
  id: textSchema,
  reference: textSchema,
  title: textSchema,
  seller: textSchema,
  purchasedAt: z.string().regex(DASHBOARD_RULES.ISO_DATE),
  itemCount: countSchema,
  totalMinor: moneySchema,
  paymentMethod: textSchema,
  status: z.enum(DASHBOARD_ORDER_STATUSES),
  imageSrc: z.string().startsWith(DASHBOARD_RULES.LOCAL_ASSET_PREFIX),
  trackingId: textSchema,
  placedAt: z.iso.datetime(),
  customer: orderCustomerSchema,
  lines: z.array(orderLineSchema).min(DASHBOARD_RULES.MIN_ITEM_COUNT),
  shippingMinor: moneySchema,
});

export const followedSellerSchema = z.object({
  id: textSchema,
  name: textSchema,
  description: textSchema,
  rating: z
    .number()
    .min(DASHBOARD_RULES.EMPTY_COUNT)
    .max(FOLLOWING_RULES.MAX_RATING),
  followers: moneySchema,
  listings: moneySchema,
});

export const customerReviewSchema = z.object({
  id: textSchema,
  author: textSchema,
  product: textSchema.nullable(),
  createdAt: z.string().regex(DASHBOARD_RULES.ISO_DATE),
  rating: z
    .number()
    .int()
    .min(REVIEWS_RULES.MIN_RATING)
    .max(REVIEWS_RULES.MAX_RATING),
  comment: textSchema,
});

const priceSchema = z.number().int().min(LISTINGS_RULES.MIN_PRICE_MINOR);

export const listingSchema = z.object({
  id: textSchema,
  title: textSchema.max(LISTINGS_RULES.MAX_TITLE_LENGTH),
  sizes: z
    .array(textSchema.max(LISTINGS_RULES.MAX_SIZE_LENGTH))
    .min(DASHBOARD_RULES.MIN_ITEM_COUNT)
    .max(LISTINGS_RULES.MAX_SIZES),
  category: textSchema,
  condition: z.enum(LISTING_CONDITIONS),
  priceMinor: priceSchema,
  compareAtMinor: priceSchema.nullable(),
  imageSrc: z.string().startsWith(DASHBOARD_RULES.LOCAL_ASSET_PREFIX),
});

export const priceInputSchema = z
  .string()
  .trim()
  .regex(LISTINGS_RULES.PRICE_PATTERN, LISTINGS_COPY.PRICE_ERROR)
  .transform(Number)
  .pipe(
    z
      .number()
      .positive(LISTINGS_COPY.PRICE_ERROR)
      .max(LISTINGS_RULES.MAX_PRICE, LISTINGS_COPY.PRICE_ERROR)
  );

const sizesInputSchema = z
  .string()
  .transform((value) =>
    value
      .split(LISTINGS_RULES.SIZE_SEPARATOR)
      .map((size) => size.trim())
      .filter(Boolean)
  )
  .pipe(
    z
      .array(z.string().max(LISTINGS_RULES.MAX_SIZE_LENGTH, LISTINGS_COPY.SIZES_ERROR))
      .min(DASHBOARD_RULES.MIN_ITEM_COUNT, LISTINGS_COPY.SIZES_ERROR)
      .max(LISTINGS_RULES.MAX_SIZES, LISTINGS_COPY.SIZES_ERROR)
  );

export const listingFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(DASHBOARD_RULES.MIN_TEXT_LENGTH, LISTINGS_COPY.TITLE_ERROR)
      .max(LISTINGS_RULES.MAX_TITLE_LENGTH, LISTINGS_COPY.TITLE_LENGTH_ERROR),
    sizes: sizesInputSchema,
    category: textSchema,
    condition: z.enum(LISTING_CONDITIONS),
    price: priceInputSchema,
    compareAt: z
      .string()
      .trim()
      .transform((value) => value || null)
      .pipe(priceInputSchema.nullable()),
  })
  .refine(
    ({ price, compareAt }) => compareAt === null || compareAt > price,
    { path: ["compareAt"], message: LISTINGS_COPY.COMPARE_AT_ERROR }
  );
