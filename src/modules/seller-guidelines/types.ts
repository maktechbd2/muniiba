import type { LucideIcon } from "lucide-react";

/** One sentence, split where Figma breaks the line on wide desktops. */
export type WrappedText = readonly string[];

export interface GuideItem {
  readonly title: string;
  readonly description: WrappedText;
}

export interface IllustratedGuideItem extends GuideItem {
  readonly icon: LucideIcon;
}

export interface OrderGroup {
  readonly id: string;
  readonly title: string;
  readonly icon: LucideIcon;
  readonly rules: readonly WrappedText[];
}
