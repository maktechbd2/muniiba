import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "profile";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountProfilePage() {
  return <ComingSoonPage slug={SECTION} />;
}
