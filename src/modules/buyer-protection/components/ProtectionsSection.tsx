import { cn } from "@/shared/utils/cn";
import { BUYER_PROTECTION_COPY, BUYER_PROTECTION_IDS } from "../constants";
import { PROTECTIONS } from "../data";
import {
  DESKTOP_LINE_CLASSES,
  DISPLAY_HEADING_CLASSES,
  INTRO_CLASSES,
  PAGE_CONTAINER_CLASSES,
} from "../styles";
import { ProtectionCard } from "./ProtectionCard";

function ProtectionsHeader() {
  return (
    <div className="flex max-w-[864px] flex-col gap-[16px] text-center">
      <h2
        id={BUYER_PROTECTION_IDS.PROTECTIONS_HEADING}
        className={DISPLAY_HEADING_CLASSES}
      >
        {BUYER_PROTECTION_COPY.PROTECTIONS_HEADING}
      </h2>
      <p className={INTRO_CLASSES}>
        <span className={DESKTOP_LINE_CLASSES}>
          {BUYER_PROTECTION_COPY.PROTECTIONS_INTRO_START}
        </span>{" "}
        <span className={DESKTOP_LINE_CLASSES}>
          {BUYER_PROTECTION_COPY.PROTECTIONS_INTRO_END}
        </span>
      </p>
    </div>
  );
}

function ProtectionsList() {
  return (
    <ul
      aria-label={BUYER_PROTECTION_COPY.PROTECTIONS_ARIA}
      className="grid w-full grid-cols-1 gap-[16px] md:gap-[24px] lg:grid-cols-3 lg:gap-[16px] xl:gap-[24px] 2xl:gap-[32px]"
    >
      {PROTECTIONS.map((protection) => (
        <ProtectionCard key={protection.title} protection={protection} />
      ))}
    </ul>
  );
}

export function ProtectionsSection() {
  return (
    <section
      id={BUYER_PROTECTION_IDS.PROTECTIONS}
      aria-labelledby={BUYER_PROTECTION_IDS.PROTECTIONS_HEADING}
      className={cn(
        PAGE_CONTAINER_CLASSES,
        "flex scroll-mt-[230px] flex-col items-center gap-[28px] py-[48px] md:scroll-mt-[190px] lg:scroll-mt-[140px] md:py-[72px] xl:scroll-mt-[100px] xl:gap-[40px] xl:py-[120px]"
      )}
      data-node-id="75:3189"
    >
      <ProtectionsHeader />
      <ProtectionsList />
    </section>
  );
}
