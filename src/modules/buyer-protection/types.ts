import type { LucideIcon } from "lucide-react";

export interface TrustBadge {
  readonly value: string;
  readonly label: string;
  readonly icon?: LucideIcon;
}

export interface Protection {
  readonly title: string;
  readonly description: string;
  /** Trailing phrase that Figma moves to its own line on wide desktops. */
  readonly closingLine?: string;
  readonly icon: LucideIcon;
  readonly assurance: string;
  readonly assuranceIcon: LucideIcon;
}
