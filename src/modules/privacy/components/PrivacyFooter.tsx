import { Shield } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { PRIVACY_COPY, PRIVACY_ICONS } from "../constants";
import { DIVIDER_CLASSES, META_CLASSES } from "../styles";
import { BackToTopButton } from "./BackToTopButton";

function ShieldIcon() {
  return (
    <Shield
      aria-hidden="true"
      strokeWidth={PRIVACY_ICONS.SHIELD_STROKE}
      className="-mx-[2px] size-[14px] shrink-0 translate-y-px text-[#5e7563]"
    />
  );
}

function DocumentVersion() {
  return (
    <p className="flex items-center gap-[8px] text-[13px] leading-[20px] text-[#444748]">
      <ShieldIcon />
      <span>{PRIVACY_COPY.DOCUMENT_VERSION}</span>
    </p>
  );
}

function PrivacyActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-[24px] gap-y-[12px]">
      <BackToTopButton />
      <DocumentVersion />
    </div>
  );
}

/** The text is slightly darker than Figma's #747878 for 4.5:1 contrast. */
function Disclaimer() {
  return (
    <p
      className={cn(
        "border-t pt-[16px] text-[13px] leading-[22px] text-[#6a6e6e] italic",
        DIVIDER_CLASSES
      )}
    >
      {PRIVACY_COPY.DISCLAIMER}
    </p>
  );
}

export function PrivacyFooter() {
  return (
    <div
      className={cn(META_CLASSES, "flex flex-col gap-[24px] pt-[30px] pb-[40px]")}
    >
      <PrivacyActions />
      <Disclaimer />
    </div>
  );
}
