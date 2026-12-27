import { z } from "zod";

export const analyticsOverviewSchema = z.object({
  range: z.enum(["7d", "30d", "90d", "365d"]),
  grossRevenuePaisa: z.number().int().nonnegative(),
  netRevenuePaisa: z.number().int().nonnegative(),
  ordersCount: z.number().int().nonnegative(),
  conversionRatePercent: z.number().min(0).max(100),
  averageOrderValuePaisa: z.number().int().nonnegative(),
  returningCustomerRatePercent: z.number().min(0).max(100),
});

export type AnalyticsOverview = z.infer<typeof analyticsOverviewSchema>;
