import { LANDING_ROUTES } from "@/modules/landing/constants";

export const FEES_IDS = {
  MAIN_CONTENT: "fees-main-content",
  HEADLINE: "fees-headline",
  FOUNDING_OFFER: "fees-founding-offer",
  TIERS_HEADING: "fees-tiers-heading",
  STEPS_HEADING: "fees-steps-heading",
  PAYOUT_HEADING: "fees-payout-heading",
} as const;

export const FEES_ROUTES = {
  SELL: LANDING_ROUTES.SELL,
  SELLER_GUIDE: LANDING_ROUTES.HOW_IT_WORKS,
  FOUNDING_OFFER: `#${FEES_IDS.FOUNDING_OFFER}`,
} as const;

export const FEES_ASSETS = {
  HERO: "/assets/fees/hero-atelier.webp",
} as const;

export const FEES_IMAGE_SIZES = {
  HERO: "(max-width: 1024px) 100vw, 46vw",
} as const;

export const FEES_COUNTS = {
  PROGRESS_FULL: 4,
} as const;

export const FEES_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HERO_BADGE: "Seller Fees & Pricing",
  HEADLINE_START: "Transparent Fees.",
  HEADLINE_ACCENT: "More Reasons",
  HEADLINE_END: " to Sell.",
  HERO_INTRO:
    "Selling on Labiso is simple and straightforward. Enjoy a special commission-free period as a founding seller, then benefit from transparent selling fees designed to help your modest fashion atelier thrive.",
  START_SELLING_CTA: "Start Selling",
  EXPLORE_OFFER_CTA: "Explore Founding Offer",
  HERO_IMAGE_ALT:
    "Two women in dusty rose and rust hijabs seated in a modest fashion studio",
  TRUST_TITLE: "Atelier Trust Guarantee",
  TRUST_BODY: "0% Founder Commission • 100% Payout Transparency",
  TRUST_BADGE: "Verified",
  OFFER_BADGE: "Exclusive Founding Seller Offer",
  OFFER_HEADING_START: "Your First 3 Months",
  OFFER_HEADING_END: "Are on Us.",
  OFFER_BODY:
    "Join Labiso as a founding seller and enjoy zero Labiso commission on completed sales for your first three months. Start building your store, showcase your collection, and grow your audience without platform fees during your founding period.",
  FOUNDING_CTA: "Become a Founding Seller",
  OFFER_COHORT: "Limited Seattle & Global Cohort",
  OFFER_NOTE:
    "* The founding period starts when an eligible seller joins and is verified as a founding seller by Labiso administration.",
  OFFER_RATE: "0%",
  OFFER_RATE_LABEL: "Commission Rate",
  OFFER_RATE_BODY:
    "Keep 100% of your earnings minus standard carrier shipping costs & Stripe card processing.",
  TIERS_HEADING: "Fair Fees. More Room to Grow.",
  TIERS_HEADING_START: "Fair Fees. More Room to",
  TIERS_HEADING_END: "Grow.",
  TIERS_INTRO:
    "Whether you’re just starting or expanding an established fashion label, Labiso offers an honest commission structure designed to support independent modest designers.",
  TIERS_ARIA: "Commission tiers",
  NOTICE_TITLE: "Administrator Commission Notice",
  NOTICE_BODY:
    "The introductory and standard rates are approximate figures designed for platform sustainability. Final percentages and applicable duration periods are configurable by the Labiso marketplace administrator based on regional cohort agreements and do not represent permanent fixed contractual figures.",
  STEPS_HEADING: "Simple Fees. Easy Earnings.",
  STEPS_INTRO:
    "From listing your first abaya or dress to receiving your Stripe payout, Labiso makes the monetization loop intuitive and reliable.",
  STEPS_ARIA: "How earnings work",
  PAYOUT_BADGE: "Security & Settlements",
  PAYOUT_HEADING_START: "Your Sales. Your Earnings.",
  PAYOUT_HEADING_ACCENT: "Made Simple.",
  PAYOUT_INTRO:
    "Labiso integrates directly with Stripe Connect to safeguard your revenue in escrow until the customer receives their order in perfect condition.",
  ESCROW_PILL: "Stripe Connect Escrow Shield Active",
  STAGES_ARIA: "Payout stages",
  APPLY_CTA: "Apply as Founding Seller",
  GET_STARTED_CTA: "Get Started",
  SELLER_GUIDE_CTA: "View Seller Guide",
} as const;

export const FEES_SEO = {
  TITLE: "Fees | Labiso",
  DESCRIPTION:
    "See Labiso seller fees: a founding commission-free period, then transparent rates, with payouts held in escrow until delivery.",
} as const;
