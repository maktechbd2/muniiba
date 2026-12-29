import type { Metadata } from "next";
import { FAQ_SEO, FaqPage } from "@/modules/faq";

export const metadata: Metadata = {
  title: FAQ_SEO.TITLE,
  description: FAQ_SEO.DESCRIPTION,
};

export default function FaqRoutePage() {
  return <FaqPage />;
}
