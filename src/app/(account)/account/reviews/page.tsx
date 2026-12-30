import type { Metadata } from "next";
import { CustomerReviewsPage, REVIEWS_SEO } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: REVIEWS_SEO.TITLE,
  description: REVIEWS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountReviewsPage() {
  return <CustomerReviewsPage />;
}
