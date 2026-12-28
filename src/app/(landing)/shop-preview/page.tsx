import type { Metadata } from "next";
import { SHOP_PREVIEW_SEO, ShopPreviewPage } from "@/modules/shop-preview";

export const metadata: Metadata = {
  title: SHOP_PREVIEW_SEO.TITLE,
  description: SHOP_PREVIEW_SEO.DESCRIPTION,
};

export default function ShopPreviewRoutePage() {
  return <ShopPreviewPage />;
}
