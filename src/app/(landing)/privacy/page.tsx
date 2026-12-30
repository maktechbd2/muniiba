import type { Metadata } from "next";
import { PRIVACY_SEO, PrivacyPage } from "@/modules/privacy";

export const metadata: Metadata = {
  title: PRIVACY_SEO.TITLE,
  description: PRIVACY_SEO.DESCRIPTION,
};

export default function PrivacyRoutePage() {
  return <PrivacyPage />;
}
