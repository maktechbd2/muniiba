import type { Metadata } from "next";
import { FEES_SEO, FeesPage } from "@/modules/fees";

export const metadata: Metadata = {
  title: FEES_SEO.TITLE,
  description: FEES_SEO.DESCRIPTION,
};

export default function FeesRoutePage() {
  return <FeesPage />;
}
