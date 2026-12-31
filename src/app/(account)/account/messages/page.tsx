import type { Metadata } from "next";
import { MESSAGES_SEO, MessagesPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: MESSAGES_SEO.TITLE,
  description: MESSAGES_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountMessagesPage() {
  return <MessagesPage />;
}
