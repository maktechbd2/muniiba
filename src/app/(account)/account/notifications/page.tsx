import type { Metadata } from "next";
import {
  NOTIFICATIONS_SEO,
  NotificationsPage,
} from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: NOTIFICATIONS_SEO.TITLE,
  description: NOTIFICATIONS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountNotificationsPage() {
  return <NotificationsPage />;
}
