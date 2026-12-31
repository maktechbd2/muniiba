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

export interface OrderCustomer {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly region: string;
  readonly city: string;
  readonly zipCode: string;
  readonly address: string;
}

export interface OrderLine {
  readonly id: string;
  readonly product: string;
  readonly category: string;
  readonly color: string;
  readonly size: string;
  readonly quantity: number;
  /** Unit price in USD cents. */
  readonly unitMinor: number;
}

export interface OrderTotals {
  readonly quantity: number;
  readonly subtotalMinor: number;
  readonly shippingMinor: number;
  readonly totalMinor: number;
}

export type CopyStatus = "idle" | "copied" | "failed";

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
  readonly trackingId: string;
  /** ISO timestamp. */
  readonly placedAt: string;
  readonly customer: OrderCustomer;
  readonly lines: readonly OrderLine[];
  readonly shippingMinor: number;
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

export interface FollowedSeller {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly rating: number;
  readonly followers: number;
  readonly listings: number;
}

export interface CustomerReview {
  readonly id: string;
  readonly author: string;
  readonly product: string | null;
  readonly createdAt: string;
  readonly rating: number;
  readonly comment: string;
}

/** Number of reviews per star rating. */
export type RatingCounts = Readonly<Record<number, number>>;

export interface RatingRow {
  readonly stars: number;
  readonly count: number;
  readonly percent: number;
}

export interface RatingSummary {
  readonly total: number;
  readonly average: number;
  readonly rows: readonly RatingRow[];
}

export const LISTING_CONDITIONS = [
  "brandNew",
  "likeNew",
  "usedExcellent",
  "usedGood",
  "usedFair",
] as const;

export type ListingCondition = (typeof LISTING_CONDITIONS)[number];

export interface Listing {
  readonly id: string;
  readonly title: string;
  readonly sizes: readonly string[];
  readonly category: string;
  readonly condition: ListingCondition;
  readonly priceMinor: number;
  readonly compareAtMinor: number | null;
  readonly imageSrc: string;
  readonly details?: ListingDetails;
}

export interface ListingDetails {
  readonly description: string;
  readonly photoUrls: readonly string[];
  readonly attributes: ListingAttributes;
}

export interface ListingFormValues {
  readonly title: string;
  readonly sizes: string;
  readonly category: string;
  readonly condition: string;
  readonly price: string;
  readonly compareAt: string;
}

export type ListingFormField = keyof ListingFormValues;

export type ListingFormErrors = Partial<Record<ListingFormField, string>>;

export type ListingFormResult =
  | { readonly listing: Listing }
  | { readonly errors: ListingFormErrors };

export const ADD_LISTING_STEPS = [
  "photos",
  "about",
  "category",
  "details",
  "price",
] as const;

export type AddListingStep = (typeof ADD_LISTING_STEPS)[number];

export interface ListingPhoto {
  readonly id: string;
  readonly url: string;
}

export interface ListingAttributes {
  readonly size: string;
  readonly condition: string;
  readonly sleeveLength: string;
  readonly sheerness: string;
  readonly length: string;
  readonly fit: string;
  readonly occasion: string;
  readonly fabric: string;
  readonly brand: string;
  readonly color: string;
}

export interface ListingDraft extends ListingAttributes {
  readonly photos: readonly ListingPhoto[];
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly price: string;
}

export type DraftTextField = Exclude<keyof ListingDraft, "photos">;

export type DraftErrors = Partial<Record<keyof ListingDraft, string>>;

export interface DraftOption {
  readonly value: string;
  readonly label: string;
}

export interface AttributeField {
  readonly field: keyof ListingAttributes;
  readonly label: string;
  readonly placeholder: string;
  /** Fields without options are free text. */
  readonly options?: readonly DraftOption[];
  readonly isRequired?: boolean;
}

export interface CommissionTier {
  readonly name: string;
  readonly percent: number;
}

export interface EarningsEstimate {
  readonly priceMinor: number;
  readonly commissionMinor: number;
  readonly earningsMinor: number;
}

export interface SaleOrder extends DashboardOrder {
  /** ISO calendar date. */
  readonly estimatedDelivery: string;
}

export type SaleStatusChanges = Readonly<
  Partial<Record<string, DashboardOrderStatus>>
>;

export interface SalesStat {
  readonly key: OrderFilterValue;
  readonly label: string;
  readonly count: number;
}

export interface SalesPageResult {
  readonly items: readonly SaleOrder[];
  readonly page: number;
  readonly hasPrevious: boolean;
  readonly hasNext: boolean;
  readonly summary: string;
}

export type SaleStatusAction = (
  order: SaleOrder,
  status: DashboardOrderStatus
) => void;
