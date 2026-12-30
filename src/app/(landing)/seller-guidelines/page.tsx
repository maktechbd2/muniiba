import type { Metadata } from "next";
import {
  SELLER_GUIDELINES_SEO,
  SellerGuidelinesPage,
} from "@/modules/seller-guidelines";

export const metadata: Metadata = {
  title: SELLER_GUIDELINES_SEO.TITLE,
  description: SELLER_GUIDELINES_SEO.DESCRIPTION,
};

export default function SellerGuidelinesRoutePage() {
  return <SellerGuidelinesPage />;
}
