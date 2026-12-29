import {
  BadgeCheck,
  Banknote,
  Calculator,
  ClipboardCheck,
  CreditCard,
  Gavel,
  Hand,
  Landmark,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  TrendingUp,
  Truck,
} from "lucide-react";
import { FEES_COPY, FEES_ROUTES } from "./constants";
import type {
  EarningStep,
  OfferPerk,
  PayoutStage,
  PricingTier,
  TrustBadge,
  TrustNote,
} from "./types";

export const HERO_TRUST_BADGES: readonly TrustBadge[] = [
  { value: "0%", label: "Founding Seller Rate" },
  { value: "Stripe Connect", label: "Escrow Payouts", icon: Landmark },
  { value: "$0", label: "Monthly Subscriptions" },
];

export const OFFER_PERKS: readonly OfferPerk[] = [
  {
    title: "Verified Badge",
    description: "Atelier credibility indicator",
    icon: BadgeCheck,
  },
  {
    title: "Hero Placement",
    description: "Featured on homepage",
    icon: Sparkles,
  },
  {
    title: "White-Glove",
    description: "Direct seller onboarding",
    icon: Hand,
  },
  {
    title: "Growth Insights",
    description: "Direct feedback loops",
    icon: TrendingUp,
  },
];

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    badge: "Founding Seller",
    meta: "Limited Invitation",
    rate: "0%",
    rateNote: "Commission",
    period: "First 3 Months",
    periodTone: "bronze",
    summary:
      "Start your journey with zero Labiso platform commission during your initial three months as an eligible founding seller.",
    features: [
      "0% Labiso platform commission",
      "Special founding seller profile badge",
      "Build your storefront & audience risk-free",
      "No subscription fee during eligible period",
    ],
    cta: FEES_COPY.APPLY_CTA,
    href: FEES_ROUTES.SELL,
    tone: "featured",
  },
  {
    badge: "Introductory Rate",
    meta: "Launch Phase",
    rate: "~5%",
    rateNote: "(Approximate)",
    period: "First 6–12 Months After Launch",
    periodTone: "ink",
    summary:
      "Enjoy a gentle introductory commission rate designed to help emerging labels scale as marketplace liquidity grows.",
    features: [
      "Significantly reduced launch commission",
      "Keep ~95% of your product proceeds",
      "Access to growing modest fashion audience",
      "Pay-only-when-you-sell model",
    ],
    cta: FEES_COPY.GET_STARTED_CTA,
    href: FEES_ROUTES.SELL,
    tone: "muted",
  },
  {
    badge: "Standard Rate",
    meta: "Default Platform",
    rate: "8–10%",
    rateNote: "(Approximate)",
    period: "Long-Term Default",
    periodTone: "ink",
    summary:
      "A transparent, highly competitive marketplace rate funding payment escrow, editorial marketing, and fraud prevention.",
    features: [
      "Transparent commission deducted on sale",
      "No monthly platform subscriptions in v1",
      "Automatic escrow settlement & security",
      "Full access to seller dashboard & support",
    ],
    cta: FEES_COPY.SELLER_GUIDE_CTA,
    href: FEES_ROUTES.SELLER_GUIDE,
    tone: "muted",
  },
];

export const EARNING_STEPS: readonly EarningStep[] = [
  {
    number: "01",
    title: "List Your Items",
    description:
      "Upload high-resolution photography, specify modest garment cuts and sizing, and designate your desired selling prices. Listing is 100% free.",
    icon: Tag,
    progress: 1,
  },
  {
    number: "02",
    title: "Make a Sale",
    description:
      "A modest fashion shopper discovers your boutique and checks out securely through Labiso’s encrypted checkout system.",
    icon: ShoppingBag,
    progress: 2,
  },
  {
    number: "03",
    title: "Commission Deducted",
    description:
      "Labiso automatically accounts for the applicable commission rate (or 0% if you are a founding seller). No separate invoices to manage.",
    icon: Calculator,
    progress: 3,
  },
  {
    number: "04",
    title: "Receive Earnings",
    description:
      "Your remaining funds are automatically disbursed to your verified bank account via Stripe Connect following the delivery confirmation protocol.",
    icon: Landmark,
    progress: 4,
  },
];

export const PAYOUT_STAGES: readonly PayoutStage[] = [
  {
    stage: "Stage 01",
    title: "Buyer Completes Payment",
    description:
      "The buyer pays in full through Labiso’s encrypted checkout. Funds are immediately locked in escrow with Stripe.",
    chip: "Instant Verification",
    icon: CreditCard,
    highlighted: false,
  },
  {
    stage: "Stage 02",
    title: "Seller Ships the Item",
    description:
      "The merchant packages the garment and uploads an authentic carrier tracking number within the seller console.",
    chip: "Tracking Required",
    icon: Truck,
    highlighted: false,
  },
  {
    stage: "Stage 03 (Rule)",
    title: "Delivery Is Confirmed",
    description:
      "Funds are released as soon as the buyer confirms delivery, or automatically",
    emphasis: "three (3) days",
    chip: "3-Day Auto Release",
    icon: ShieldCheck,
    highlighted: true,
  },
  {
    stage: "Stage 04",
    title: "Seller Receives Earnings",
    description:
      "Applicable Labiso platform commission is automatically deducted, and all remaining revenue transfers directly to your bank account.",
    chip: "Direct Stripe Payout",
    icon: Banknote,
    highlighted: false,
  },
];

export const PAYOUT_TRUST_NOTES: readonly TrustNote[] = [
  {
    title: "Stripe Onboarding",
    description:
      "Sellers must complete standard Stripe verification before their first collection is published live.",
    icon: ClipboardCheck,
  },
  {
    title: "Zero Data Exposure",
    description:
      "Labiso never directly views, stores, or handles your sensitive routing numbers or credit card data.",
    icon: ShieldCheck,
  },
  {
    title: "Dispute Oversight",
    description:
      "A dedicated human marketplace administrator personally arbitrates and resolves claims according to fair policy.",
    icon: Gavel,
  },
];
