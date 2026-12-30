import type { FaqItem } from "./types";

/** Only the first answer appears in the Figma design. */
export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "what-is-labiso",
    question: "What is Labiso?",
    answer: [
      "Labiso is a curated modest fashion marketplace connecting thoughtful shoppers with independent",
      "designers, boutiques, and individual sellers offering both new and pre-loved modest apparel and accessories.",
    ],
  },
  {
    id: "create-account",
    question: "How do I create an account?",
    answer: [
      "Select Register at the top of the page, then sign up with your email address or continue with Google. It only takes a few minutes.",
    ],
  },
  {
    id: "buy-item",
    question: "How can I buy an item?",
    answer: [
      "Browse the collections, open an item you love and choose your options. Select Buy Now to check out right away, or Add to Bag to keep shopping first.",
    ],
  },
  {
    id: "become-seller",
    question: "How do I become a seller?",
    answer: [
      "Select Sell to create a seller account, complete your store profile and set up payouts with Stripe Connect. Then you can start listing your collection.",
    ],
  },
  {
    id: "product-condition",
    question: "Are the products new or pre-loved?",
    answer: [
      "You can find both. Sellers clearly state whether each item is brand new or pre-loved and describe any minor wear in the listing.",
    ],
  },
  {
    id: "track-order",
    question: "How can I track my order?",
    answer: [
      "Sellers add tracking information as soon as they ship. You can use it to follow your delivery from dispatch to your front door.",
    ],
  },
];
