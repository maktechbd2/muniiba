import type { Metadata } from "next";
import { EARNINGS_SEO, EarningsPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: EARNINGS_SEO.TITLE,
  description: EARNINGS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountEarningsPage() {
  return <EarningsPage />;
}
