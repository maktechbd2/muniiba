import type { Metadata } from "next";
import {
  BUYER_PROTECTION_SEO,
  BuyerProtectionPage,
} from "@/modules/buyer-protection";

export const metadata: Metadata = {
  title: BUYER_PROTECTION_SEO.TITLE,
  description: BUYER_PROTECTION_SEO.DESCRIPTION,
};

export default function BuyerProtectionRoutePage() {
  return <BuyerProtectionPage />;
}
