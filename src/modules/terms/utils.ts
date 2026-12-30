import { BACK_TO_TOP, SECTION_NUMBER_FORMAT, TERMS_IDS } from "./constants";

export function formatSectionNumber(index: number): string {
  const { FIRST, DIGITS, PADDING } = SECTION_NUMBER_FORMAT;
  return String(index + FIRST).padStart(DIGITS, PADDING);
}

export function getSectionLabel(index: number, title: string): string {
  return `${formatSectionNumber(index)} ${title}`;
}

export function getRulesLabelId(intro: string | undefined, introId: string) {
  return intro ? introId : undefined;
}

export function getSectionIds(id: string) {
  const base = `${TERMS_IDS.SECTION_PREFIX}-${id}`;
  return {
    sectionId: base,
    headingId: `${base}-${TERMS_IDS.HEADING_SUFFIX}`,
    introId: `${base}-${TERMS_IDS.INTRO_SUFFIX}`,
  };
}

export function getScrollBehavior(prefersReducedMotion: boolean): ScrollBehavior {
  return prefersReducedMotion ? BACK_TO_TOP.INSTANT : BACK_TO_TOP.SMOOTH;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia(BACK_TO_TOP.REDUCED_MOTION_QUERY).matches;
}
