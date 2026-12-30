import type { Metadata } from "next";
import { ADD_LISTING_SEO, AddListingPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: ADD_LISTING_SEO.TITLE,
  description: ADD_LISTING_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountAddListingPage() {
  return <AddListingPage />;
}
