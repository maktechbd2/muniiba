export const PRIVACY_IDS = {
  MAIN_CONTENT: "privacy-main-content",
  SECTION_PREFIX: "privacy",
  HEADING_SUFFIX: "heading",
} as const;

export const PRIVACY_ROUTES = {
  MAIN_CONTENT: `#${PRIVACY_IDS.MAIN_CONTENT}`,
} as const;

export const SECTION_NUMBER_FORMAT = {
  FIRST: 1,
  DIGITS: 2,
  PADDING: "0",
} as const;

export const PRIVACY_ICONS = {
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

export const PRIVACY_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  PAGE_TITLE: "Privacy Policy",
  BACK_TO_TOP: "Back to Top",
  DOCUMENT_VERSION: "Document Version: 3.4.1",
  LABEL_SUFFIX: ":",
  DISCLAIMER:
    "All legal copy is placeholder content and must be reviewed against Labiso's actual policies before publication.",
} as const;

export const PRIVACY_SEO = {
  TITLE: "Privacy Policy | Labiso",
  DESCRIPTION:
    "Learn how Labiso collects, uses, stores, and shares personal information on the marketplace.",
} as const;

export const SLUG = {
  SEPARATOR: "-",
  NON_SLUG: /[^a-z0-9]+/g,
  EDGE_SEPARATORS: /^-+|-+$/g,
} as const;
