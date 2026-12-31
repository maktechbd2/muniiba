import type { Metadata } from "next";
import { SALES_SEO, SalesPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: SALES_SEO.TITLE,
  description: SALES_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountSalesPage() {
  return <SalesPage />;
}
