import { cn } from "@/shared/utils/cn";
import { BODY_SIZE_CLASSES, CARD_CLASSES, SERIF_CLASSES } from "../styles";
import type { IllustratedGuideItem } from "../types";
import { IconTile } from "./IconTile";
import { TextLines } from "./TextLines";

/** The 31px padding plus the 1px border matches Figma's 32px inset. */
export function GuidelineCard({
  guideline,
}: {
  readonly guideline: IllustratedGuideItem;
}) {
  return (
    <li
      data-guideline-card
      className={cn(
        CARD_CLASSES,
        "flex flex-col border border-[#eaeaea] bg-white p-[20px] sm:p-[24px] 2xl:p-[31px]"
      )}
    >
      <IconTile icon={guideline.icon} variant="guideline" />
      <h3
        className={cn(
          SERIF_CLASSES,
          "mt-[16px] text-[22px] font-bold leading-[1.25] text-[#1e2621] sm:text-[24px]"
        )}
      >
        {guideline.title}
      </h3>
      <p className={cn(BODY_SIZE_CLASSES, "mt-[12px] text-[#59645c] xl:mt-[15px]")}>
        <TextLines lines={guideline.description} />
      </p>
    </li>
  );
}
