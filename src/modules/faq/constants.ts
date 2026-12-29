export const FAQ_IDS = {
  MAIN_CONTENT: "faq-main-content",
  HEADLINE: "faq-headline",
  QUESTIONS_HEADING: "faq-questions-heading",
  SEARCH_INPUT: "faq-search-input",
  ITEM_PREFIX: "faq-item",
  TRIGGER_SUFFIX: "trigger",
  PANEL_SUFFIX: "panel",
} as const;

export const FAQ_ROUTES = {
  MAIN_CONTENT: `#${FAQ_IDS.MAIN_CONTENT}`,
} as const;

export const FAQ_SEARCH = {
  EMPTY_QUERY: "",
  MAX_LENGTH: 100,
  START_INDEX: 0,
  WHITESPACE: /\s+/,
} as const;

export const FAQ_ICON_STROKE = {
  SEARCH: 1.75,
  TOGGLE: 2.25,
} as const;

export const WORD_SEPARATOR = " ";
export const NO_ITEMS = 0;
export const SINGLE_ITEM = 1;

export const FAQ_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HERO_BADGE: "Concierge & Support",
  HEADLINE: "Got Questions? We’re Here to Help.",
  HERO_INTRO: [
    "Find answers to common questions about shopping, selling, payments, shipping,",
    "and your Labiso experience.",
  ],
  SEARCH_LABEL: "Search for a question",
  SEARCH_PLACEHOLDER: "Search for a question...",
  QUESTIONS_EYEBROW: "02 / Quick Answers",
  QUESTIONS_HEADING: "Popular Questions",
  RESULT_SINGULAR: "question found",
  RESULT_PLURAL: "questions found",
  EMPTY_TITLE: "No matching questions",
  EMPTY_BODY: "Try a different word or clear your search to see every answer.",
  CLEAR_SEARCH: "Clear search",
} as const;

export const FAQ_SEO = {
  TITLE: "FAQ | Labiso",
  DESCRIPTION:
    "Find answers to common questions about shopping, selling, payments and shipping on Labiso.",
} as const;
