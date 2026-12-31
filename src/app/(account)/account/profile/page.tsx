import type { Metadata } from "next";
import { PROFILE_SEO, ProfilePage } from "@/modules/user-dashboard";

export const metadata: Metadata = {
  title: PROFILE_SEO.TITLE,
  description: PROFILE_SEO.DESCRIPTION,
  robots: { index: false, follow: false },
};

export default function AccountProfilePage() {
  return <ProfilePage />;
}
