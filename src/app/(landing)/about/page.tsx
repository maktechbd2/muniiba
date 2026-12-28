import type { Metadata } from "next";
import { ABOUT_SEO, AboutPage } from "@/modules/about";

export const metadata: Metadata = {
  title: ABOUT_SEO.TITLE,
  description: ABOUT_SEO.DESCRIPTION,
};

export default function AboutRoutePage() {
  return <AboutPage />;
}
