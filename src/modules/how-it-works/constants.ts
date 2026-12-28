import { LANDING_ROUTES } from "@/modules/landing/constants";

export const HOW_IT_WORKS_IDS = {
  MAIN_CONTENT: "how-it-works-main-content",
  HEADLINE: "how-it-works-headline",
  HERO_TEXT: "how-it-works-hero-text",
  QUALITY_TAG: "how-it-works-quality-tag",
  BUYERS_HEADING: "how-it-works-buyers-heading",
  SELLERS_HEADING: "how-it-works-sellers-heading",
  BENEFITS_HEADING: "how-it-works-benefits-heading",
} as const;

/** `/products` is still a placeholder, so shoppers go to the live catalogue. */
export const HOW_IT_WORKS_ROUTES = {
  SHOP: LANDING_ROUTES.ABAYAS,
  SELL: LANDING_ROUTES.SELL,
} as const;

export const HOW_IT_WORKS_ASSETS = {
  HERO_PORTRAIT: "/assets/how-it-works/hero-portrait.webp",
  MERCHANT_SPOTLIGHT: "/assets/how-it-works/merchant-spotlight.webp",
} as const;

export const HOW_IT_WORKS_IMAGE_SIZES = {
  HERO: "(max-width: 1024px) 100vw, 43vw",
  SPOTLIGHT: "(max-width: 1024px) 100vw, 40vw",
} as const;

export const HOW_IT_WORKS_COPY = {
  SKIP_TO_CONTENT: "Skip to main content",
  HERO_BADGE: "How It Works",
  HEADLINE: "Modest Fashion Made Simple.",
  HERO_INTRO:
    "Whether you’re looking for your next favorite outfit or ready to share your collection with the world, Labiso makes buying and selling modest fashion simple, convenient, and meaningful.",
  EXPLORE_CTA: "Start Exploring",
  SELLER_CTA: "Become a Seller",
  HERO_IMAGE_ALT:
    "Woman in a light grey hijab resting her chin on her hand behind green leaves",
  QUALITY_TITLE: "Atelier Quality Guarantee",
  QUALITY_BODY:
    "Every pre-loved and designer garment is inspected for verified silhouette, hemline, and fabric integrity.",
  BUYERS_BADGE: "For Buyers",
  BUYERS_HEADING: "Your Next Favorite Find Is Just a Few Steps Away.",
  BUYERS_INTRO:
    "Discover unique modest fashion, explore independent sellers, and find pieces that match your personal style with effortless transparency.",
  STEP_PREFIX: "Step",
  CLOSET_TITLE: "Ready to enrich your closet?",
  CLOSET_BODY:
    "Browse hundreds of newly listed pieces from vetted regional creators.",
  SHOPPING_CTA: "Start Shopping",
  SELLERS_BADGE: "For Sellers",
  SELLERS_HEADING: "Turn Your Passion for Fashion into Opportunity.",
  SELLERS_INTRO:
    "Join a dedicated community that celebrates modest aesthetics. Showcase your curated capsule, reach engaged patrons, and scale your brand seamlessly.",
  SPOTLIGHT_IMAGE_ALT:
    "Two women in hijabs and patterned modest wear looking out of a window",
  SPOTLIGHT_LABEL: "Merchant Spotlight",
  SPOTLIGHT_NAME: "Sarah Al-Mansoor Atelier",
  SPOTLIGHT_QUOTE:
    "“Labiso connected my small Seattle boutique with women who deeply value artisan embroidery and modest tailoring.”",
  FOUNDING_LABEL: "Founding Sellers Program",
  FOUNDING_RATE: "0% Comm",
  FOUNDING_BODY:
    "Seattle designers and boutique owners enjoy zero commission fees for their first 3 months, white-glove onboarding, and prominent homepage placement.",
  FOUNDING_CTA: "Explore Founding Seller Benefits",
  BENEFITS_HEADING_START: "More Than a Marketplace.",
  BENEFITS_HEADING_END: "A Thriving Community.",
  BENEFITS_INTRO:
    "Labiso unites intentional design, individuality, and conscious commerce to establish a meaningful modest fashion sanctuary.",
} as const;

export const HOW_IT_WORKS_SEO = {
  TITLE: "How It Works | Labiso",
  DESCRIPTION:
    "See how buying and selling modest fashion works on Labiso, from finding your next piece to opening your own shop.",
} as const;
