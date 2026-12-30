export const BUYER_PROTECTION_IDS = {
  MAIN_CONTENT: "buyer-protection-main-content",
  HEADLINE: "buyer-protection-headline",
  PROTECTIONS: "buyer-protection-protections",
  PROTECTIONS_HEADING: "buyer-protection-protections-heading",
} as const;

export const BUYER_PROTECTION_ROUTES = {
  PROTECTIONS: `#${BUYER_PROTECTION_IDS.PROTECTIONS}`,
  MAIN_CONTENT: `#${BUYER_PROTECTION_IDS.MAIN_CONTENT}`,
} as const;

/** Figma uses the same photo here as on the Fees page. */
export const BUYER_PROTECTION_ASSETS = {
  HERO: "/assets/fees/hero-atelier.webp",
} as const;

export const BUYER_PROTECTION_IMAGE_SIZES = {
  HERO: "(max-width: 1024px) 100vw, 46vw",
} as const;

export const BUYER_PROTECTION_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HEADLINE_START: "Shop with Confidence",
  HEADLINE_END: "on Labiso.",
  HERO_INTRO_START:
    "Your shopping experience matters to us. Labiso helps make buying",
  HERO_INTRO_END: "from independent sellers simple, transparent, and secure.",
  HERO_CTA: "How Buyer Protection Works",
  TRUST_BADGES_ARIA: "Seller and payment highlights",
  HERO_IMAGE_ALT:
    "Two women in dusty rose and rust hijabs seated in a modest fashion studio",
  ASSURANCE_TITLE: "Buyer Safe Assurance",
  ASSURANCE_BODY: "Stripe Verified Marketplace",
  ASSURANCE_BADGE: "Verified",
  PROTECTIONS_HEADING: "What Helps Protect Your Purchase",
  PROTECTIONS_INTRO_START:
    "From discovery to unboxing, our ecosystem is built with discrete layers of security to preserve",
  PROTECTIONS_INTRO_END: "trust between patrons and modest ateliers.",
  PROTECTIONS_ARIA: "Purchase protections",
} as const;

export const BUYER_PROTECTION_SEO = {
  TITLE: "Buyer Protection | Labiso",
  DESCRIPTION:
    "See how Labiso protects your purchase with secure payments, order tracking and buyer support.",
} as const;
