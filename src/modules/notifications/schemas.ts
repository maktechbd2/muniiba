import { z } from "zod";

export const notificationSchema = z.object({
  id: z.string().min(1),
  channel: z.enum(["in_app", "email", "sms"]),
  title: z.string().min(1),
  body: z.string().min(1),
  read: z.boolean().default(false),
  createdAt: z.string(),
});

export type AppNotification = z.infer<typeof notificationSchema>;
