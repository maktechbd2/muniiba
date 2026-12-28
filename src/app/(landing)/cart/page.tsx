import type { Metadata } from "next";
import { CART_SEO, CartPage } from "@/modules/cart";

export const metadata: Metadata = {
  title: CART_SEO.TITLE,
  description: CART_SEO.DESCRIPTION,
};

export default function CartRoutePage() {
  return <CartPage />;
}
