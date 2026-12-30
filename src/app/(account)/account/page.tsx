import type { Metadata } from "next";
import { MyOrdersPage, ORDERS_SEO } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: ORDERS_SEO.TITLE,
  description: ORDERS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

/** The dashboard opens on My Orders, its first sidebar item. */
export default function AccountOverviewPage() {
  return <MyOrdersPage />;
}
