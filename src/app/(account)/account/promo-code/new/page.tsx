import type { Metadata } from "next";
import { PROMO_FORM_SEO, PromoFormPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: PROMO_FORM_SEO.TITLE,
  description: PROMO_FORM_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountCreatePromoPage() {
  return <PromoFormPage />;
}
