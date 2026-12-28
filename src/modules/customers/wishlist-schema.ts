import { z } from "zod";

const WISHLIST_LIMITS = {
  MAX_ITEMS: 500,
  MAX_ID_LENGTH: 120,
} as const;

/** localStorage is user-editable, so its contents are validated before use. */
export const persistedWishlistSchema = z.object({
  productIds: z
    .array(z.string().min(1).max(WISHLIST_LIMITS.MAX_ID_LENGTH))
    .max(WISHLIST_LIMITS.MAX_ITEMS),
});
