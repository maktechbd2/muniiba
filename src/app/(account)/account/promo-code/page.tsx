import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "promo-code";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountPromoCodePage() {
  return <ComingSoonPage slug={SECTION} />;
}
