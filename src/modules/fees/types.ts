import type { LucideIcon } from "lucide-react";

export interface TrustBadge {
  readonly value: string;
  readonly label: string;
  readonly icon?: LucideIcon;
}

export interface OfferPerk {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

export type TierTone = "featured" | "muted";

export interface PricingTier {
  readonly badge: string;
  readonly meta: string;
  readonly rate: string;
  readonly rateNote: string;
  readonly period: string;
  readonly periodTone: "bronze" | "ink";
  readonly summary: string;
  readonly features: readonly string[];
  readonly cta: string;
  readonly href: string;
  readonly tone: TierTone;
}

export interface EarningStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  /** Share of the progress bar that is filled, from 1 to STEPS.length. */
  readonly progress: number;
}

export interface PayoutStage {
  readonly stage: string;
  readonly title: string;
  readonly description: string;
  readonly chip: string;
  readonly icon: LucideIcon;
  readonly highlighted: boolean;
  readonly emphasis?: string;
}

export interface TrustNote {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}
