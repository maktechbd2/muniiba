import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "earnings";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountEarningsPage() {
  return <ComingSoonPage slug={SECTION} />;
}
