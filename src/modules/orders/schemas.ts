import { z } from "zod";
import { PAYMENT_STATUSES } from "@/modules/payments/types";
import { ORDER_STATUSES } from "./state-machine";

export const orderItemSchema = z.object({
  id: z.string().min(1),
  productId: z.string().min(1),
  variantId: z.string().min(1),
  sku: z.string().min(1),
  name: z.string().min(1),
  quantity: z.number().int().min(1),
  unitPricePaisa: z.number().int().nonnegative(),
  lineTotalPaisa: z.number().int().nonnegative(),
});

export const orderTrackingEventSchema = z.object({
  status: z.enum(ORDER_STATUSES),
  timestamp: z.string(),
  note: z.string().optional(),
  location: z.string().optional(),
});

export const orderSchema = z.object({
  id: z.string().min(1),
  orderNumber: z.string().min(1),
  status: z.enum(ORDER_STATUSES),
  paymentStatus: z.enum(PAYMENT_STATUSES),
  paymentProvider: z.literal("STRIPE"),
  currency: z.string().default("USD"),
  subtotalPaisa: z.number().int().nonnegative(),
  discountPaisa: z.number().int().nonnegative(),
  shippingPaisa: z.number().int().nonnegative(),
  grandTotalPaisa: z.number().int().nonnegative(),
  items: z.array(orderItemSchema),
  timeline: z.array(orderTrackingEventSchema).default([]),
  createdAt: z.string(),
});

export type OrderItem = z.infer<typeof orderItemSchema>;
export type OrderTrackingEvent = z.infer<typeof orderTrackingEventSchema>;
export type Order = z.infer<typeof orderSchema>;
