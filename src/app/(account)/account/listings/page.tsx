import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "listings";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountListingsPage() {
  return <ComingSoonPage slug={SECTION} />;
}
