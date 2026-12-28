import type { Metadata } from "next";
import { HOW_IT_WORKS_SEO, HowItWorksPage } from "@/modules/how-it-works";

export const metadata: Metadata = {
  title: HOW_IT_WORKS_SEO.TITLE,
  description: HOW_IT_WORKS_SEO.DESCRIPTION,
};

export default function HowItWorksRoutePage() {
  return <HowItWorksPage />;
}
