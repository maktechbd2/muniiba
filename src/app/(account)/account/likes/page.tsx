import type { Metadata } from "next";
import { LIKES_SEO, MyLikesPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: LIKES_SEO.TITLE,
  description: LIKES_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountLikesPage() {
  return <MyLikesPage />;
}
