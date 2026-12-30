import type { Metadata } from "next";
import { FOLLOWING_SEO, FollowingPage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: FOLLOWING_SEO.TITLE,
  description: FOLLOWING_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountFollowingPage() {
  return <FollowingPage />;
}
