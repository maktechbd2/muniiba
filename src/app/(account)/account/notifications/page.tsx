import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "notifications";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountNotificationsPage() {
  return <ComingSoonPage slug={SECTION} />;
}
