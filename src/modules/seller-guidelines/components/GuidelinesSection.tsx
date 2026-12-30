import { SELLER_GUIDELINES_COPY, SELLER_GUIDELINES_IDS } from "../constants";
import { GUIDELINES } from "../data";
import { GuidelineCard } from "./GuidelineCard";
import { GuideSection } from "./GuideSection";

export function GuidelinesSection() {
  return (
    <GuideSection
      headingId={SELLER_GUIDELINES_IDS.GUIDELINES_HEADING}
      heading={SELLER_GUIDELINES_COPY.GUIDELINES_HEADING}
      intro={SELLER_GUIDELINES_COPY.GUIDELINES_INTRO}
      nodeId="76:3642"
    >
      <ul
        aria-label={SELLER_GUIDELINES_COPY.GUIDELINES_ARIA}
        className="grid grid-cols-1 gap-[16px] md:grid-cols-2 md:gap-[24px] xl:grid-cols-3 2xl:gap-y-[23px]"
      >
        {GUIDELINES.map((guideline) => (
          <GuidelineCard key={guideline.title} guideline={guideline} />
        ))}
      </ul>
    </GuideSection>
  );
}
