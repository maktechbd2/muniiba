import { z } from "zod";
import { CART_LIMITS } from "./constants";

export const cartSellerSchema = z.object({
  name: z.string().min(1),
  handle: z.string().min(1),
  avatarUrl: z.string().optional(),
});

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  sku: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  variantLabel: z.string().optional(),
  imageUrl: z.string().optional(),
  unitPricePaisa: z.number().int().nonnegative(),
  quantity: z.number().int().min(1),
  maxStock: z.number().int().nonnegative().optional(),
  seller: cartSellerSchema.optional(),
});

/** localStorage is user-editable, so its contents are validated before use. */
export const persistedCartSchema = z.object({
  items: z.array(cartItemSchema).max(CART_LIMITS.MAX_STORED_ITEMS),
  couponCode: z.string().nullable(),
});

export const cartTotalsSchema = z.object({
  itemCount: z.number().int().nonnegative(),
  subtotalPaisa: z.number().int().nonnegative(),
  discountPaisa: z.number().int().nonnegative(),
  shippingPaisa: z.number().int().nonnegative(),
  taxPaisa: z.number().int().nonnegative(),
  grandTotalPaisa: z.number().int().nonnegative(),
});

export type CartSeller = z.infer<typeof cartSellerSchema>;
export type CartItem = z.infer<typeof cartItemSchema>;
export type CartTotals = z.infer<typeof cartTotalsSchema>;
