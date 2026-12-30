import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "likes";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountLikesPage() {
  return <ComingSoonPage slug={SECTION} />;
}
