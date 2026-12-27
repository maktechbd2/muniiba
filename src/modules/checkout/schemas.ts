import { z } from "zod";
import { BD_PHONE_REGEX, normalizeBdPhone } from "@/shared/forms/phone-input";

export const shippingAddressSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  phone: z
    .string()
    .trim()
    .regex(BD_PHONE_REGEX, "Enter a valid Bangladesh phone number")
    .transform(normalizeBdPhone),
  email: z.string().email().optional().or(z.literal("")),
  division: z.string().trim().min(2, "Division is required"),
  district: z.string().trim().min(2, "District is required"),
  area: z.string().trim().min(2, "Area / Thana is required"),
  streetAddress: z.string().trim().min(5, "Street address is required"),
  postalCode: z.string().trim().optional(),
  deliveryNote: z.string().trim().max(300).optional(),
});

export const shippingMethodSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  feePaisa: z.number().int().nonnegative(),
  estimatedDays: z.string().min(1),
});

export const checkoutRequestSchema = z.object({
  idempotencyKey: z.string().uuid(),
  shippingAddress: shippingAddressSchema,
  shippingMethodId: z.string().min(1),
  paymentProvider: z.literal("STRIPE"),
  couponCode: z.string().trim().min(1).optional(),
});

export type ShippingAddress = z.infer<typeof shippingAddressSchema>;
export type ShippingMethod = z.infer<typeof shippingMethodSchema>;
export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>;
