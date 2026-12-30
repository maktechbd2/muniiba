import {
  buildComingSoonMetadata,
  ComingSoonPage,
} from "@/modules/user-dashboard";

const SECTION = "reviews";

export const metadata = buildComingSoonMetadata(SECTION);

export default function AccountReviewsPage() {
  return <ComingSoonPage slug={SECTION} />;
}
