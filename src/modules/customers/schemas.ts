import { z } from "zod";
import { shippingAddressSchema } from "@/modules/checkout/schemas";

export const customerAddressSchema = shippingAddressSchema.extend({
  id: z.string().min(1),
  label: z.string().min(1).default("Home"),
  isDefault: z.boolean().default(false),
});

export const customerProfileSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  totalOrders: z.number().int().nonnegative().default(0),
  lifetimeSpentPaisa: z.number().int().nonnegative().default(0),
});

export type CustomerAddress = z.infer<typeof customerAddressSchema>;
export type CustomerProfile = z.infer<typeof customerProfileSchema>;
