import { cn } from "@/shared/utils/cn";
import { DIVIDER_CLASSES, SERIF_CLASSES } from "../styles";
import type { TermsSectionContent } from "../types";
import {
  formatSectionNumber,
  getRulesLabelId,
  getSectionIds,
  getSectionLabel,
} from "../utils";

export interface TermsSectionProps {
  readonly section: TermsSectionContent;
  readonly index: number;
}

interface SectionHeadingProps {
  readonly id: string;
  readonly index: number;
  readonly title: string;
}

interface RuleListProps {
  readonly rules: readonly string[];
  readonly labelledBy?: string;
}

type SectionBodyProps = Pick<TermsSectionContent, "intro" | "rules"> & {
  readonly introId: string;
};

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

function RuleList({ rules, labelledBy }: RuleListProps) {
  return (
    <ul aria-labelledby={labelledBy} className="list-disc pl-[1.5em]">
      {rules.map((rule) => (
        <li key={rule} className="mb-[6px] last:mb-0 sm:mb-0">
          {rule}
        </li>
      ))}
    </ul>
  );
}

function SectionBody({ intro, rules, introId }: SectionBodyProps) {
  return (
    <div className="text-[16px] leading-[1.6] sm:text-[18px] xl:text-[20px]">
      {intro && <p id={introId}>{intro}</p>}
      {rules && (
        <RuleList rules={rules} labelledBy={getRulesLabelId(intro, introId)} />
      )}
    </div>
  );
}

export function TermsSection({ section, index }: TermsSectionProps) {
  const { sectionId, headingId, introId } = getSectionIds(section.id);

  return (
    <section
      id={sectionId}
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col gap-[12px] border-b py-[28px] sm:gap-[16px] xl:py-[40px]",
        DIVIDER_CLASSES
      )}
    >
      <SectionHeading id={headingId} index={index} title={section.title} />
      <SectionBody
        intro={section.intro}
        rules={section.rules}
        introId={introId}
      />
    </section>
  );
}
