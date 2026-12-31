import type { Metadata } from "next";
import { PROMO_SEO, PromoCodePage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: PROMO_SEO.TITLE,
  description: PROMO_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountPromoCodePage() {
  return <PromoCodePage />;
}
