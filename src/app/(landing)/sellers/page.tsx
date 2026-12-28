import type { Metadata } from "next";
import { SellerPage, SELLERS_PAGE_COPY } from "@/modules/sellers";

export const metadata: Metadata = {
  title: SELLERS_PAGE_COPY.PAGE_TITLE,
  description: SELLERS_PAGE_COPY.PAGE_DESCRIPTION,
};

export default function SellersRoutePage() {
  return <SellerPage />;
}
