import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import { HOW_IT_WORKS_COPY, HOW_IT_WORKS_IDS } from "../constants";
import { BENEFITS } from "../data";
import {
  ACCENT_TEXT_CLASSES,
  CARD_TITLE_CLASSES,
  PAGE_CONTAINER_CLASSES,
} from "../styles";
import type { Benefit } from "../types";
import { SectionHeader } from "./SectionHeader";

function BenefitsHeading() {
  return (
    <>
      <span className="block">{HOW_IT_WORKS_COPY.BENEFITS_HEADING_START}</span>{" "}
      <span className="block">{HOW_IT_WORKS_COPY.BENEFITS_HEADING_END}</span>
    </>
  );
}

function BenefitCard({ benefit }: { readonly benefit: Benefit }) {
  const { title, description, icon: Icon, tone } = benefit;
  return (
    <li className="flex flex-col items-start gap-[15px] rounded-[16px] bg-[#f5f2e9] p-[24px] 2xl:p-[32px]">
      <span
        aria-hidden="true"
        className="flex size-[48px] items-center justify-center rounded-[8px] bg-white shadow-[0_1px_1px_#0000000d]"
      >
        <Icon className={cn("size-[22px]", ACCENT_TEXT_CLASSES[tone])} />
      </span>
      <h3 className={CARD_TITLE_CLASSES} style={FRAUNCES_VARIATION_STYLE}>
        {title}
      </h3>
      <p className="text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] 2xl:text-[20px]">
        {description}
      </p>
    </li>
  );
}

export function BenefitsSection() {
  return (
    <section
      aria-labelledby={HOW_IT_WORKS_IDS.BENEFITS_HEADING}
      className={cn(
        PAGE_CONTAINER_CLASSES,
        "flex flex-col gap-[32px] py-[56px] md:py-[72px] xl:gap-[64px] xl:py-[120px]"
      )}
      data-node-id="46:3178"
    >
      <SectionHeader
        headingId={HOW_IT_WORKS_IDS.BENEFITS_HEADING}
        heading={<BenefitsHeading />}
        intro={HOW_IT_WORKS_COPY.BENEFITS_INTRO}
        className="mx-auto max-w-[672px] items-center text-center"
        headingClassName="text-[#2f3d33]"
      />
      <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4 xl:gap-[24px] 2xl:gap-[32px]">
        {BENEFITS.map((benefit) => (
          <BenefitCard key={benefit.title} benefit={benefit} />
        ))}
      </ul>
    </section>
  );
}
