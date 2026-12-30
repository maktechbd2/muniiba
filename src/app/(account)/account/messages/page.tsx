import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "messages";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountMessagesPage() {
  return <ComingSoonPage slug={SECTION} />;
}
