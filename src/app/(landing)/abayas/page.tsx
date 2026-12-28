import type { Metadata } from "next";
import { ABAYAS_SEO, AbayasPage } from "@/modules/abayas";

export const metadata: Metadata = {
  title: ABAYAS_SEO.TITLE,
  description: ABAYAS_SEO.DESCRIPTION,
};

export default function AbayasRoutePage() {
  return <AbayasPage />;
}
