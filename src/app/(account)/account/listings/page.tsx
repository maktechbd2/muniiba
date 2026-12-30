import type { Metadata } from "next";
import { LISTINGS_SEO, MyListingsPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: LISTINGS_SEO.TITLE,
  description: LISTINGS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountListingsPage() {
  return <MyListingsPage />;
}
