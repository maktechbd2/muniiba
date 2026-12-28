import { Store } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { FRAUNCES_VARIATION_STYLE } from "@/modules/landing/constants";
import {
  HOW_IT_WORKS_COPY,
  HOW_IT_WORKS_IDS,
  HOW_IT_WORKS_ROUTES,
} from "../constants";
import { SELLER_STEPS } from "../data";
import {
  CARD_TITLE_CLASSES,
  PAGE_CONTAINER_CLASSES,
  STEP_NUMBER_CLASSES,
} from "../styles";
import type { SellerStep } from "../types";
import { PrimaryLink } from "./PrimaryLink";
import { SectionHeader } from "./SectionHeader";
import { SellerShowcase } from "./SellerShowcase";

function SellersBadge() {
  return (
    <p className="flex items-center gap-[8px] rounded-[12px] bg-[#bfc3c0] px-[12px] py-[4px] text-[14px] leading-[24px] tracking-[0.1em] text-[#2f3d33] uppercase sm:text-[16px]">
      <Store aria-hidden="true" className="size-[12px] shrink-0" />
      {HOW_IT_WORKS_COPY.SELLERS_BADGE}
    </p>
  );
}

function SellerStepCard({ step }: { readonly step: SellerStep }) {
  const { number, title, description, icon: Icon } = step;
  return (
    <li className="flex flex-col gap-[15px] rounded-[16px] bg-white p-[20px] shadow-[0_1px_1px_#0000000d] sm:p-[32px] lg:max-xl:p-[24px]">
      <div
        aria-hidden="true"
        className="flex h-[15px] items-center justify-between text-[#7d5637]"
      >
        <span className={cn("text-[22px] font-bold", STEP_NUMBER_CLASSES)}>
          {number}
        </span>
        <Icon className="size-[18px] text-[#0a1b13]" />
      </div>
      <h3 className={CARD_TITLE_CLASSES} style={FRAUNCES_VARIATION_STYLE}>
        {title}
      </h3>
      <p className="text-[16px] leading-[1.6] text-[#434844] sm:text-[18px] lg:max-xl:text-[16px] 2xl:text-[20px]">
        {description}
      </p>
    </li>
  );
}

function SellerSteps() {
  return (
    <div className="flex flex-col items-start gap-[28px] xl:gap-[40px]">
      <ol className="flex w-full flex-col gap-[16px] xl:gap-[24px]">
        {SELLER_STEPS.map((step) => (
          <SellerStepCard key={step.number} step={step} />
        ))}
      </ol>
      <PrimaryLink
        href={HOW_IT_WORKS_ROUTES.SHOP}
        className="h-[52px] rounded-[8px] px-[20px] xl:h-[59px]"
      >
        {HOW_IT_WORKS_COPY.SHOPPING_CTA}
      </PrimaryLink>
    </div>
  );
}

export function SellerStepsSection() {
  return (
    <section
      aria-labelledby={HOW_IT_WORKS_IDS.SELLERS_HEADING}
      className="w-full bg-[#eaeceb] py-[56px] md:py-[72px] xl:py-[112px]"
      data-node-id="46:3088"
    >
      <div
        className={cn(
          PAGE_CONTAINER_CLASSES,
          "flex flex-col gap-[32px] xl:gap-[64px]"
        )}
      >
        <SectionHeader
          headingId={HOW_IT_WORKS_IDS.SELLERS_HEADING}
          badge={<SellersBadge />}
          heading={HOW_IT_WORKS_COPY.SELLERS_HEADING}
          intro={HOW_IT_WORKS_COPY.SELLERS_INTRO}
          className="max-w-[829px]"
          headingClassName="text-[#1e2621]"
        />
        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,602.67fr)_minmax(0,869.33fr)] lg:gap-[32px] 2xl:gap-[64px]">
          <SellerShowcase />
          <SellerSteps />
        </div>
      </div>
    </section>
  );
}
