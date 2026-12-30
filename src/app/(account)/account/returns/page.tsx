import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "returns";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountReturnsPage() {
  return <ComingSoonPage slug={SECTION} />;
}
