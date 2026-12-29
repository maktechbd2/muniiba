import { cn } from "@/shared/utils/cn";
import { DIVIDER_CLASSES, SERIF_CLASSES } from "../styles";
import type { PrivacySectionContent } from "../types";
import { formatSectionNumber, getSectionIds, getSectionLabel } from "../utils";
import { PrivacyBlockView } from "./PrivacyBlocks";

export interface PrivacySectionProps {
  readonly section: PrivacySectionContent;
  readonly index: number;
}

interface SectionHeadingProps {
  readonly id: string;
  readonly index: number;
  readonly title: string;
}

/** A fixed number column keeps every title on the same left edge. */
function SectionNumber({ index }: { readonly index: number }) {
  return (
    <span className="min-w-[1.37em] shrink-0 text-[18px] leading-[1.36] font-bold tracking-[0.05em] text-[#5e7563] sm:text-[20px] xl:text-[22px] xl:leading-[30px]">
      {formatSectionNumber(index)}
    </span>
  );
}

function SectionTitle({ title }: { readonly title: string }) {
  return (
    <span
      className={cn(
        SERIF_CLASSES,
        "min-w-0 text-[24px] leading-[1.22] sm:text-[28px] xl:text-[32px] xl:leading-[39px]"
      )}
    >
      {title}
    </span>
  );
}

function SectionHeading({ id, index, title }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      aria-label={getSectionLabel(index, title)}
      className="flex items-baseline gap-[12px] sm:gap-[16px]"
    >
      <SectionNumber index={index} />
      <SectionTitle title={title} />
    </h2>
  );
}

function SectionBlocks({
  sectionId,
  blocks,
}: {
  readonly sectionId: string;
  readonly blocks: PrivacySectionContent["blocks"];
}) {
  return (
    <div className="flex flex-col gap-[16px]">
      {blocks.map((block, index) => (
        <PrivacyBlockView
          key={`${sectionId}-${index}`}
          sectionId={sectionId}
          block={block}
        />
      ))}
    </div>
  );
}

export function PrivacySection({ section, index }: PrivacySectionProps) {
  const { sectionId, headingId } = getSectionIds(section.id);

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col gap-[12px] py-[28px] sm:gap-[16px] xl:py-[40px]",
        section.dividedAfter && cn("border-b", DIVIDER_CLASSES)
      )}
    >
      <SectionHeading id={headingId} index={index} title={section.title} />
      <SectionBlocks sectionId={sectionId} blocks={section.blocks} />
    </section>
  );
}
