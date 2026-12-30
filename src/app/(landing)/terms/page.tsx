import type { Metadata } from "next";
import { TERMS_SEO, TermsPage } from "@/modules/terms";

export const metadata: Metadata = {
  title: TERMS_SEO.TITLE,
  description: TERMS_SEO.DESCRIPTION,
};

export default function TermsRoutePage() {
  return <TermsPage />;
}
