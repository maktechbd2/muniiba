import { z } from "zod";
import { percentageOf, type Paisa } from "@/shared/utils/money";

export const couponSchema = z.object({
  code: z.string().trim().min(2).transform((v) => v.toUpperCase()),
  type: z.enum(["percentage", "fixed_paisa", "free_shipping"]),
  value: z.number().int().nonnegative(),
  minOrderPaisa: z.number().int().nonnegative().default(0),
  maxDiscountPaisa: z.number().int().nonnegative().nullable().optional(),
  startsAt: z.string().optional(),
  endsAt: z.string().optional(),
  active: z.boolean().default(true),
});

export const flashSaleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  startsAt: z.string(),
  endsAt: z.string(),
  discountPercent: z.number().min(1).max(95),
  productIds: z.array(z.string()),
});

export type Coupon = z.infer<typeof couponSchema>;
export type FlashSale = z.infer<typeof flashSaleSchema>;

export function calculateCouponDiscountPaisa(
  coupon: Coupon,
  subtotalPaisa: Paisa,
  now = new Date()
): Paisa {
  if (!coupon.active) return 0;
  if (coupon.startsAt && new Date(coupon.startsAt) > now) return 0;
  if (coupon.endsAt && new Date(coupon.endsAt) < now) return 0;
  if (subtotalPaisa < coupon.minOrderPaisa) return 0;

  if (coupon.type === "free_shipping") return 0;

  const rawDiscount =
    coupon.type === "percentage"
      ? percentageOf(subtotalPaisa, Math.min(coupon.value, 100))
      : coupon.value;

  const capped =
    coupon.maxDiscountPaisa != null
      ? Math.min(rawDiscount, coupon.maxDiscountPaisa)
      : rawDiscount;

  return Math.min(capped, subtotalPaisa);
}
