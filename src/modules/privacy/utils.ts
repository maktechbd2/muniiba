import {
  BACK_TO_TOP,
  PRIVACY_IDS,
  SECTION_NUMBER_FORMAT,
  SLUG,
} from "./constants";
import type { PrivacyBlock } from "./types";

export function formatSectionNumber(index: number): string {
  const { FIRST, DIGITS, PADDING } = SECTION_NUMBER_FORMAT;
  return String(index + FIRST).padStart(DIGITS, PADDING);
}

export function getSectionLabel(index: number, title: string): string {
  return `${formatSectionNumber(index)} ${title}`;
}

export function getSectionIds(id: string) {
  const sectionId = `${PRIVACY_IDS.SECTION_PREFIX}${SLUG.SEPARATOR}${id}`;
  return {
    sectionId,
    headingId: `${sectionId}${SLUG.SEPARATOR}${PRIVACY_IDS.HEADING_SUFFIX}`,
  };
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(SLUG.NON_SLUG, SLUG.SEPARATOR)
    .replace(SLUG.EDGE_SEPARATORS, "");
}

export function getBlockHeadingId(sectionId: string, heading: string): string {
  return `${sectionId}${SLUG.SEPARATOR}${slugify(heading)}`;
}

export function hasBlockContent(block: PrivacyBlock): boolean {
  if (block.kind === "paragraphs") {
    return block.paragraphs.length > 0;
  }
  if (block.kind === "subsection") {
    return Boolean(block.items?.length || block.paragraphs?.length);
  }
  return block.lead.length > 0 || block.entries.length > 0;
}

export function getScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? BACK_TO_TOP.INSTANT : BACK_TO_TOP.SMOOTH;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia(BACK_TO_TOP.REDUCED_MOTION_QUERY).matches;
}
