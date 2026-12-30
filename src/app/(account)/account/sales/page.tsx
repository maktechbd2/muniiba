import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "sales";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountSalesPage() {
  return <ComingSoonPage slug={SECTION} />;
}
