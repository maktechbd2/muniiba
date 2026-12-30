import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import {
  BODY_CLASSES,
  DISPLAY_HEADING_CLASSES,
  PAGE_CONTAINER_CLASSES,
} from "../styles";
import type { WrappedText } from "../types";
import { TextLines } from "./TextLines";

const REGULAR_SPACING = "gap-[28px] xl:gap-[48px]";
const COMPACT_SPACING = "gap-[28px] xl:gap-[40px]";

export interface GuideSectionProps {
  readonly headingId: string;
  readonly heading: WrappedText;
  readonly intro?: string;
  readonly hasHeadingInset?: boolean;
  readonly compact?: boolean;
  readonly nodeId: string;
  readonly children: ReactNode;
}

function SectionHeader({
  headingId,
  heading,
  intro,
  hasHeadingInset,
}: Pick<GuideSectionProps, "headingId" | "heading" | "intro" | "hasHeadingInset">) {
  return (
    <div
      className={cn("flex flex-col gap-[4px]", hasHeadingInset && "xl:pt-[12px]")}
    >
      <h2 id={headingId} className={DISPLAY_HEADING_CLASSES}>
        <TextLines lines={heading} />
      </h2>
      {intro && <p className={BODY_CLASSES}>{intro}</p>}
    </div>
  );
}

function getSectionClasses(compact: boolean) {
  return cn(
    PAGE_CONTAINER_CLASSES,
    "flex flex-col",
    compact ? COMPACT_SPACING : REGULAR_SPACING
  );
}

export function GuideSection({
  compact = false,
  nodeId,
  children,
  ...header
}: GuideSectionProps) {
  return (
    <section
      aria-labelledby={header.headingId}
      className={getSectionClasses(compact)}
      data-node-id={nodeId}
    >
      <SectionHeader {...header} />
      {children}
    </section>
  );
}
