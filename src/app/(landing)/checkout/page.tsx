import type { Metadata } from "next";
import { BuyNowCheckoutPage, CHECKOUT_SEO } from "@/modules/buy-now-checkout";

export const metadata: Metadata = {
  title: CHECKOUT_SEO.TITLE,
  description: CHECKOUT_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function CheckoutRoutePage() {
  return <BuyNowCheckoutPage />;
}
