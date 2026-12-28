import {
  Camera,
  HeartHandshake,
  LayoutDashboard,
  LockKeyhole,
  MessageSquare,
  Recycle,
  Search,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  TrendingUp,
  Truck,
  UserRoundPen,
  UsersRound,
} from "lucide-react";
import type { Benefit, BuyerStep, HeroFigure, SellerStep } from "./types";

export const HERO_FIGURES: readonly HeroFigure[] = [
  { value: "100%", label: "Curated Artisans", tone: "forest" },
  { value: "0%", label: "Founder Comm.", tone: "bronze" },
  { value: "Direct", label: "Boutique Access", tone: "forest" },
];

export const BUYER_STEPS: readonly BuyerStep[] = [
  {
    number: "01",
    titleLines: ["Discover Your", "Style"],
    description:
      "Explore a curated collection of new and pre-loved modest fashion from independent creators. Find tailored abayas, formal jilbabs, scarves, and refined essentials.",
    icon: Search,
  },
  {
    number: "02",
    titleLines: ["Find Your Perfect", "Piece"],
    description:
      "Filter by exact sleeve length, hemline clearance, opacity level, fabric density, budget, and special occasions like Eid and celebrations.",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    titleLines: ["Connect with", "Sellers"],
    description:
      "Explore boutique profiles, verify designer stories, and message sellers directly to request bespoke tailoring notes or exact garment measurements.",
    icon: MessageSquare,
  },
  {
    number: "04",
    titleLines: ["Shop with", "Confidence"],
    description:
      "Add your cherished pieces to your cart and check out securely through our escrow-protected, encrypted payment gateway with buyer guarantee.",
    icon: LockKeyhole,
  },
  {
    number: "05",
    titleLines: ["Enjoy Your", "Find"],
    description:
      "Track real-time boutique dispatch updates straight to your doorstep and unfold your garment, ready to elevate your modest wardrobe.",
    icon: Truck,
  },
];

export const SELLER_STEPS: readonly SellerStep[] = [
  {
    number: "01",
    title: "Create Your Seller Account",
    description:
      "Join the Labiso community in minutes. Configure your atelier profile, upload your brand insignia, and introduce your philosophy to shoppers who honor modest aesthetics.",
    icon: UserRoundPen,
  },
  {
    number: "02",
    title: "Showcase Your Collection",
    description:
      "Upload high-resolution photography, set prices, and fill out our specialized modest metadata checklist: garment length, fabric composition, sleeve fit, and neckline coverage.",
    icon: Camera,
  },
  {
    number: "03",
    title: "Reach Your Audience",
    description:
      "Gain instant visibility across organic search, editorial curated capsules, and member newsletters. Attract discerning patrons actively searching for your design aesthetic.",
    icon: UsersRound,
  },
  {
    number: "04",
    title: "Manage Your Orders",
    description:
      "Print prepaid shipping labels with a single click, answer buyer inquiries in real time, and monitor payouts seamlessly via your dedicated seller command center.",
    icon: LayoutDashboard,
  },
  {
    number: "05",
    title: "Grow Your Business",
    description:
      "Establish verified boutique prestige, build a recurring clientele, access sales analytics, and participate in curated seasonal showroom drops.",
    icon: TrendingUp,
  },
];

export const BENEFITS: readonly Benefit[] = [
  {
    title: "Fashion with Purpose",
    description:
      "Discover singular, thoughtfully designed modest garments while backing independent artisans and women-led boutique houses.",
    icon: Sprout,
    tone: "forest",
  },
  {
    title: "New & Pre-Loved Finds",
    description:
      "Explore authentic designer sample pieces alongside gently cherished pre-loved occasionwear in a sustainable, circular ecosystem.",
    icon: Recycle,
    tone: "bronze",
  },
  {
    title: "A Community That Connects",
    description:
      "Directly bridge connections with creators and fashion lovers who hold a shared appreciation for modest silhouettes and culture.",
    icon: HeartHandshake,
    tone: "forest",
  },
  {
    title: "Style for Every Occasion",
    description:
      "From understated minimal office sets to handcrafted celebratory ensembles for Eid, Nikah, and weddings, uncover every silhouette.",
    icon: Sparkles,
    tone: "bronze",
  },
];
