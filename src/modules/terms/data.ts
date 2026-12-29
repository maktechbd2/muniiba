import type { TermsSectionContent } from "./types";

/** The "must" lead-ins are missing in Figma; the rules need them to make sense. */
export const TERMS_SECTIONS: readonly TermsSectionContent[] = [
  {
    id: "introduction",
    title: "Introduction",
    intro:
      "Welcome to Labiso! These Terms of Service govern your access to and use of the Labiso website and marketplace. By accessing or using Labiso, you agree to comply with these terms. If you do not agree, please do not use our platform.",
  },
  {
    id: "eligibility",
    title: "Eligibility & User Accounts",
    rules: [
      "Visitors can browse and explore listings without creating an account.",
      "Users must create an account to buy, sell, like items, or message sellers.",
      "Users are responsible for keeping their login credentials secure.",
      "Users must provide accurate account information.",
      "One account can be used for both buying and selling.",
    ],
  },
  {
    id: "buyers",
    title: "Buyer Responsibilities",
    rules: [
      "Provide accurate shipping and contact information.",
      "Review product descriptions, photos, sizes, and conditions before purchasing.",
      "Complete payments through the available checkout system.",
      "Communicate respectfully with sellers.",
      "Confirm delivery when an order has arrived.",
      "Contact Labiso support if an order-related issue occurs.",
    ],
  },
  {
    id: "sellers",
    title: "Seller Responsibilities",
    intro: "Sellers must:",
    rules: [
      "Complete Stripe Connect onboarding before publishing their first listing.",
      "Provide accurate product descriptions, photos, prices, sizes, and condition details.",
      "Ensure they have the right to sell the listed products.",
      "Set clear shipping costs or shipping options.",
      "Ship purchased items and provide tracking information.",
      "Communicate professionally with buyers.",
      "Follow Labiso's Seller Guidelines.",
    ],
  },
  {
    id: "listings",
    title: "Product Listings & Marketplace Rules",
    intro: "Users must not:",
    rules: [
      "Upload misleading product photos or descriptions.",
      "Misrepresent an item's condition.",
      "List products they are not authorized to sell.",
      "Publish fraudulent or deceptive listings.",
      "Use the platform to mislead or harm other users.",
    ],
  },
];
