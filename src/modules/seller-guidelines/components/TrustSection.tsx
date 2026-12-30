import { SELLER_GUIDELINES_COPY, SELLER_GUIDELINES_IDS } from "../constants";
import { TRUST_PRACTICES } from "../data";
import { GuideSection } from "./GuideSection";
import { TrustCard } from "./TrustCard";

export function TrustSection() {
  return (
    <GuideSection
      headingId={SELLER_GUIDELINES_IDS.TRUST_HEADING}
      heading={SELLER_GUIDELINES_COPY.TRUST_HEADING}
      compact
      nodeId="76:4243"
    >
      <ul
        aria-label={SELLER_GUIDELINES_COPY.TRUST_ARIA}
        className="grid grid-cols-1 gap-x-[24px] gap-y-[12px] lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3"
      >
        {TRUST_PRACTICES.map((practice) => (
          <TrustCard key={practice.title} practice={practice} />
        ))}
      </ul>
    </GuideSection>
  );
}
