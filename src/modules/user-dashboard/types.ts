import type { AuthUser } from "@/core/auth/auth-store";
import type { LoginFormValues } from "@/modules/auth/types";

export const DASHBOARD_ORDER_STATUSES = [
  "paid",
  "shipped",
  "cancelled",
  "completed",
] as const;

export type DashboardOrderStatus = (typeof DASHBOARD_ORDER_STATUSES)[number];

export type OrderFilterValue = "all" | DashboardOrderStatus;

export interface OrderFilterOption {
  readonly value: OrderFilterValue;
  readonly label: string;
}

export interface DashboardOrder {
  readonly id: string;
  readonly reference: string;
  readonly title: string;
  readonly seller: string;
  /** ISO calendar date, e.g. 2025-05-28. */
  readonly purchasedAt: string;
  readonly itemCount: number;
  /** Total in USD cents. */
  readonly totalMinor: number;
  /** Masked label, e.g. "Visa ending in 4242". */
  readonly paymentMethod: string;
  readonly status: DashboardOrderStatus;
  readonly imageSrc: string;
}

export type SidebarIconKey =
  | "orders"
  | "likes"
  | "following"
  | "reviews"
  | "listings"
  | "addListing"
  | "sales"
  | "earnings"
  | "messages"
  | "profile"
  | "returns"
  | "promo"
  | "notifications";

export interface SidebarNavItem {
  readonly iconKey: SidebarIconKey;
  readonly label: string;
  readonly href: string;
}

export interface ComingSoonSection {
  readonly iconKey: SidebarIconKey;
  readonly label: string;
  readonly slug: string;
}

export interface DashboardProfile {
  readonly name: string;
  readonly roleLabel: string;
  readonly avatarSrc: string;
}

export interface OrderDetailRow {
  readonly label: string;
  readonly value: string;
}

export type OrderDialogKind = "details" | "cancel";

export type OrderDialogState = {
  readonly kind: OrderDialogKind;
  readonly orderId: string;
} | null;

export type OrderAction = (orderId: string) => void;

export type Navigate = (path: string) => void;

export interface DemoLoginDependencies {
  readonly start?: () => Promise<AuthUser>;
  readonly login?: (values: LoginFormValues) => Promise<AuthUser>;
  readonly navigate?: Navigate;
}

export interface LogoutDependencies {
  readonly end?: () => Promise<void>;
  readonly navigate?: Navigate;
}
