import type { LucideIcon } from "lucide-react";

export type AccentTone = "forest" | "bronze";

export interface HeroFigure {
  readonly value: string;
  readonly label: string;
  readonly tone: AccentTone;
}

export interface BuyerStep {
  readonly number: string;
  /** Two parts, because the five-column layout always breaks between them. */
  readonly titleLines: readonly [string, string];
  readonly description: string;
  readonly icon: LucideIcon;
}

export interface SellerStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

export interface Benefit {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  readonly tone: AccentTone;
}
