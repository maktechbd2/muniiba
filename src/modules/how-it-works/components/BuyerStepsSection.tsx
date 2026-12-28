import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import {
  HOW_IT_WORKS_COPY,
  HOW_IT_WORKS_IDS,
  HOW_IT_WORKS_ROUTES,
} from "../constants";
import { BUYER_STEPS } from "../data";
import {
  CARD_TITLE_CLASSES,
  PAGE_CONTAINER_CLASSES,
  STEP_NUMBER_CLASSES,
} from "../styles";
import type { BuyerStep } from "../types";
import { PrimaryLink } from "./PrimaryLink";
import { SectionHeader } from "./SectionHeader";

function BuyersBadge() {
  return (
    <p className="rounded-[12px] bg-[#fefdfc] px-[12px] py-[4px] text-[14px] leading-[22px] text-[#1e2621] uppercase sm:text-[16px]">
      {HOW_IT_WORKS_COPY.BUYERS_BADGE}
    </p>
  );
}

function BuyerStepTitle({ lines }: { readonly lines: BuyerStep["titleLines"] }) {
  const [firstLine, secondLine] = lines;
  return (
    <h3
      className={cn(CARD_TITLE_CLASSES, "xl:text-[20px] 2xl:text-[24px]")}
      style={FRAUNCES_VARIATION_STYLE}
    >
      <span className="xl:block">{firstLine}</span>{" "}
      <span className="xl:block">{secondLine}</span>
    </h3>
  );
}

function BuyerStepCard({ step }: { readonly step: BuyerStep }) {
  const { number, titleLines, description, icon: Icon } = step;
  return (
    <li className="flex flex-col justify-between rounded-[8px] bg-[#eff1ef] p-[20px] sm:max-lg:last:col-span-2 lg:max-xl:col-span-2 lg:max-xl:nth-[n+4]:col-span-3 2xl:min-h-[398px] 2xl:p-[24px]">
      <div className="flex flex-col gap-[15px]">
        <div
          aria-hidden="true"
          className="flex items-center justify-between text-[#4b514d]"
        >
          <span className={cn("text-[28px]", STEP_NUMBER_CLASSES)}>{number}</span>
          <span className="flex size-[34px] items-center justify-center rounded-[12px] bg-white text-[#0a1b13]">
            <Icon className="size-[18px]" />
          </span>
        </div>
        <BuyerStepTitle lines={titleLines} />
        <p className="text-[16px] leading-[27px] text-[#434844] xl:text-[15px] xl:leading-[25px] 2xl:text-[16px] 2xl:leading-[27px]">
          {description}
        </p>
      </div>
      <p className="pt-[24px] text-[14px] leading-[24px] tracking-[0.1em] text-[#4b514d] uppercase sm:text-[16px]">
        {HOW_IT_WORKS_COPY.STEP_PREFIX} {number}
      </p>
    </li>
  );
}

function ClosetCallout() {
  return (
    <div className="flex flex-col items-start justify-between gap-[20px] rounded-[16px] bg-[#ddd9cf] p-[20px] sm:flex-row sm:items-center sm:p-[32px]">
      <div className="flex flex-col gap-[4px]">
        <p className="text-[20px] font-medium leading-[1.375] text-[#0a1b13] xl:text-[24px]">
          {HOW_IT_WORKS_COPY.CLOSET_TITLE}
        </p>
        <p className="text-[16px] leading-[22px] text-[#434844]">
          {HOW_IT_WORKS_COPY.CLOSET_BODY}
        </p>
      </div>
      <PrimaryLink
        href={HOW_IT_WORKS_ROUTES.SHOP}
        className="h-[52px] rounded-[8px] px-[20px] xl:h-[59px]"
      >
        {HOW_IT_WORKS_COPY.SHOPPING_CTA}
      </PrimaryLink>
    </div>
  );
}

export function BuyerStepsSection() {
  return (
    <section
      aria-labelledby={HOW_IT_WORKS_IDS.BUYERS_HEADING}
      className={cn(
        PAGE_CONTAINER_CLASSES,
        "flex flex-col gap-[28px] py-[56px] md:py-[72px] xl:gap-[40px] xl:py-[120px]"
      )}
      data-node-id="46:3002"
    >
      <SectionHeader
        headingId={HOW_IT_WORKS_IDS.BUYERS_HEADING}
        badge={<BuyersBadge />}
        heading={HOW_IT_WORKS_COPY.BUYERS_HEADING}
        intro={HOW_IT_WORKS_COPY.BUYERS_INTRO}
        className="max-w-[672px]"
        headingClassName="text-[#0a1b13]"
      />
      <ol className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 2xl:gap-[24px]">
        {BUYER_STEPS.map((step) => (
          <BuyerStepCard key={step.number} step={step} />
        ))}
      </ol>
      <ClosetCallout />
    </section>
  );
}
