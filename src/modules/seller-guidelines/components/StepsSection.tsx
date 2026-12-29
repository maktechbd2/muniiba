import { SELLER_GUIDELINES_COPY, SELLER_GUIDELINES_IDS } from "../constants";
import { STEPS } from "../data";
import { GuideSection } from "./GuideSection";
import { StepCard } from "./StepCard";

export function StepsSection() {
  return (
    <GuideSection
      headingId={SELLER_GUIDELINES_IDS.STEPS_HEADING}
      heading={SELLER_GUIDELINES_COPY.STEPS_HEADING}
      hasHeadingInset
      nodeId="76:4018"
    >
      <ol
        aria-label={SELLER_GUIDELINES_COPY.STEPS_ARIA}
        className="grid grid-cols-1 gap-[16px] md:grid-cols-2 md:gap-[24px] min-[90rem]:grid-cols-4"
      >
        {STEPS.map((step, index) => (
          <StepCard key={step.title} step={step} index={index} />
        ))}
      </ol>
    </GuideSection>
  );
}
