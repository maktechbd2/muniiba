import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "following";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountFollowingPage() {
  return <ComingSoonPage slug={SECTION} />;
}
