import { z } from "zod";
import { DASHBOARD_RULES, FOLLOWING_RULES, REVIEWS_RULES } from "./constants";
import { DASHBOARD_ORDER_STATUSES } from "./types";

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
