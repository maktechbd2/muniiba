export const TERMS_IDS = {
  MAIN_CONTENT: "terms-main-content",
  SECTION_PREFIX: "terms",
  HEADING_SUFFIX: "heading",
  INTRO_SUFFIX: "intro",
} as const;

export const TERMS_ROUTES = {
  MAIN_CONTENT: `#${TERMS_IDS.MAIN_CONTENT}`,
} as const;

export const SECTION_NUMBER_FORMAT = {
  FIRST: 1,
  DIGITS: 2,
  PADDING: "0",
} as const;

export const TERMS_ICONS = {
  ARROW_STROKE: 2.5,
  SHIELD_STROKE: 2.25,
} as const;

export const BACK_TO_TOP = {
  OFFSET: 0,
  FOCUS_INDEX: -1,
  REDUCED_MOTION_QUERY: "(prefers-reduced-motion: reduce)",
  SMOOTH: "smooth",
  INSTANT: "auto",
} as const;

export const TERMS_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  PAGE_TITLE: "Terms of Service",
  BACK_TO_TOP: "Back to Top",
  DOCUMENT_VERSION: "Document Version: 3.4.1",
  DISCLAIMER:
    "All legal copy is placeholder content and must be reviewed against Labiso's actual policies before publication.",
} as const;

export const TERMS_SEO = {
  TITLE: "Terms of Service | Labiso",
  DESCRIPTION:
    "Read the terms for using Labiso, including buyer and seller responsibilities and marketplace rules.",
} as const;
