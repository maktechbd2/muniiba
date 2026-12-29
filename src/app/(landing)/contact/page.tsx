import type { Metadata } from "next";
import { CONTACT_SEO, ContactPage } from "@/modules/contact";

export const metadata: Metadata = {
  title: CONTACT_SEO.TITLE,
  description: CONTACT_SEO.DESCRIPTION,
};

export default function ContactRoutePage() {
  return <ContactPage />;
}
