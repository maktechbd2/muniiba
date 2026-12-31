import type { Metadata } from "next";
import { RETURNS_SEO, ReturnsPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: RETURNS_SEO.TITLE,
  description: RETURNS_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountReturnsPage() {
  return <ReturnsPage />;
}
