import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "add-listing";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountAddListingPage() {
  return <ComingSoonPage slug={SECTION} />;
}
