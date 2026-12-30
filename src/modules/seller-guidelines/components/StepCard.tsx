import { cn } from "@/shared/utils/cn";
import { formatStepNumber } from "../format";
import { CARD_CLASSES, SANS_TITLE_CLASSES, SERIF_CLASSES } from "../styles";
import type { IllustratedGuideItem } from "../types";
import { IconTile } from "./IconTile";
import { TextLines } from "./TextLines";

export interface StepCardProps {
  readonly step: IllustratedGuideItem;
  readonly index: number;
}

/** Figma fades the number to 60%; 70% is needed for 3:1 large-text contrast. */
function StepHeader({ step, index }: StepCardProps) {
  return (
    <div className="flex items-center justify-between gap-[12px] xl:pb-[1px]">
      <span
        aria-hidden="true"
        className={cn(
          SERIF_CLASSES,
          "text-[40px] font-semibold leading-[1.23] text-[#7d5637] opacity-70 sm:text-[48px] 2xl:text-[52px] 2xl:leading-[64px]"
        )}
      >
        {formatStepNumber(index)}
      </span>
      <IconTile icon={step.icon} variant="step" />
    </div>
  );
}

export function StepCard({ step, index }: StepCardProps) {
  return (
    <li
      data-guideline-card
      className={cn(
        CARD_CLASSES,
        "flex flex-col gap-y-[12px] bg-[#f3efe4] p-[24px] sm:p-[32px] min-[90rem]:max-2xl:p-[24px] xl:gap-y-[15px]"
      )}
    >
      <StepHeader step={step} index={index} />
      <span aria-hidden="true" className="h-[2px] w-[32px] bg-[#7d563766]" />
      <h3 className={cn(SANS_TITLE_CLASSES, "text-[#1e2621] xl:pt-[1px]")}>
        {step.title}
      </h3>
      <p className="text-[16px] leading-[1.375] text-[#2f3d33]">
        <TextLines lines={step.description} />
      </p>
    </li>
  );
}
