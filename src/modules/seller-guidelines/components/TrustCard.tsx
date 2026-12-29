import { BadgeCheck } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { BODY_CLASSES, CARD_CLASSES, SANS_TITLE_CLASSES } from "../styles";
import type { GuideItem } from "../types";
import { TextLines } from "./TextLines";

export function TrustCard({ practice }: { readonly practice: GuideItem }) {
  return (
    <li
      data-guideline-card
      className={cn(
        CARD_CLASSES,
        "flex items-start gap-[16px] bg-[#fefdfc] p-[20px] sm:p-[24px] 2xl:gap-[14px]"
      )}
    >
      <BadgeCheck
        aria-hidden="true"
        className="mt-[3px] size-[22px] shrink-0 text-[#506258] sm:size-[24px] 2xl:-mt-[2px] 2xl:-ml-[1px] 2xl:size-[25px]"
      />
      <div className="flex min-w-0 flex-col gap-[4px]">
        <h3 className={cn(SANS_TITLE_CLASSES, "text-[#1c1b1b]")}>
          {practice.title}
        </h3>
        <p className={BODY_CLASSES}>
          <TextLines lines={practice.description} />
        </p>
      </div>
    </li>
  );
}
