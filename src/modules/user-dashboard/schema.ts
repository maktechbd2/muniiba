import { z } from "zod";
import { DASHBOARD_RULES } from "./constants";
import { DASHBOARD_ORDER_STATUSES } from "./types";

export const dashboardOrderSchema = z.object({
  id: z.string().min(DASHBOARD_RULES.MIN_TEXT_LENGTH),
  reference: z.string().min(DASHBOARD_RULES.MIN_TEXT_LENGTH),
  title: z.string().min(DASHBOARD_RULES.MIN_TEXT_LENGTH),
  seller: z.string().min(DASHBOARD_RULES.MIN_TEXT_LENGTH),
  purchasedAt: z.string().regex(DASHBOARD_RULES.ISO_DATE),
  itemCount: z.number().int().min(DASHBOARD_RULES.MIN_ITEM_COUNT),
  totalMinor: z.number().int().min(DASHBOARD_RULES.MIN_TOTAL_MINOR),
  paymentMethod: z.string().min(DASHBOARD_RULES.MIN_TEXT_LENGTH),
  status: z.enum(DASHBOARD_ORDER_STATUSES),
  imageSrc: z.string().startsWith(DASHBOARD_RULES.LOCAL_ASSET_PREFIX),
});
