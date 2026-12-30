import {
  Headset,
  LockKeyhole,
  MapPin,
  MessagesSquare,
  Newspaper,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { Protection, TrustBadge } from "./types";

export const HERO_TRUST_BADGES: readonly TrustBadge[] = [
  { value: "0%", label: "Founding Seller Rate" },
  { value: "Stripe Connect", label: "Escrow Payouts", icon: Newspaper },
  { value: "$0", label: "Monthly Subscriptions" },
];

export const PROTECTIONS: readonly Protection[] = [
  {
    title: "Secure Payments",
    description:
      "Payments are processed securely through Stripe. Your card and personal billing details remain strictly tokenized and",
    closingLine: "encrypted at every stage.",
    icon: LockKeyhole,
    assurance: "Bank-Grade Encryption",
    assuranceIcon: ShieldCheck,
  },
  {
    title: "Order Tracking",
    description:
      "Sellers provide tracking information so buyers can follow their deliveries directly from the atelier dispatch to their front door.",
    icon: Truck,
    assurance: "Live Milestone Updates",
    assuranceIcon: MapPin,
  },
  {
    title: "Buyer Support",
    description:
      "If something goes wrong with an order, buyers can contact Labiso's support team for assistance with prompt, thoughtful mediation.",
    icon: Headset,
    assurance: "Dedicated Concierge",
    assuranceIcon: MessagesSquare,
  },
];
