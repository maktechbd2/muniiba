export const SELLER_GUIDELINES_IDS = {
  MAIN_CONTENT: "seller-guidelines-main-content",
  HEADLINE: "seller-guidelines-headline",
  STEPS_HEADING: "seller-guidelines-steps",
  GUIDELINES_HEADING: "seller-guidelines-listings",
  ORDERS_HEADING: "seller-guidelines-orders",
  TRUST_HEADING: "seller-guidelines-trust",
} as const;

export const SELLER_GUIDELINES_ROUTES = {
  MAIN_CONTENT: `#${SELLER_GUIDELINES_IDS.MAIN_CONTENT}`,
} as const;

export const SELLER_GUIDELINES_ASSETS = {
  HERO: "/assets/seller-guidelines/hero-rack.webp",
} as const;

export const SELLER_GUIDELINES_IMAGE_SIZES = {
  HERO: "(max-width: 1024px) 100vw, 46vw",
} as const;

export const STEP_NUMBER_FORMAT = {
  FIRST: 1,
  DIGITS: 2,
  PADDING: "0",
} as const;

export const TEXT_LINE_SEPARATOR = " ";
export const FIRST_LINE_INDEX = 0;

/** Array entries are the line breaks Figma uses on wide desktops. */
export const SELLER_GUIDELINES_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HERO_BADGE: "Seller Fees & Pricing",
  HEADLINE: ["Your Guide to Selling", "on Labiso"],
  HERO_INTRO: [
    "Everything you need to know to start selling, create great product",
    "listings, manage orders, and grow your modest fashion business on",
    "Labiso.",
  ],
  HERO_CTA: "Start Selling",
  HERO_IMAGE_ALT: "A rack of patterned floral dresses in a boutique",
  STEPS_HEADING: ["Get Started in a Few Simple Steps"],
  STEPS_ARIA: "Steps to start selling",
  GUIDELINES_HEADING: ["Showcase Your Products the Right", "Way"],
  GUIDELINES_INTRO:
    "Clear, transparent, and beautiful listings attract more shoppers and minimize returns.",
  GUIDELINES_ARIA: "Listing guidelines",
  ORDERS_HEADING: ["Everything You Need to Know About", "Orders"],
  TRUST_HEADING: ["Build Trust. Grow Your Business."],
  TRUST_ARIA: "Ways to build buyer trust",
} as const;

export const SELLER_GUIDELINES_SEO = {
  TITLE: "Seller Guidelines | Labiso",
  DESCRIPTION:
    "Learn how to start selling on Labiso, create great product listings, manage orders and get paid.",
} as const;
