import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import {
  DASHBOARD_ICON,
  DASHBOARD_ROUTES,
  ORDER_DETAILS_COPY,
  ORDER_STATUS_LABELS,
  ORDERS_COPY,
} from "../constants";
import { formatItemCount, formatPlacedAt } from "../order-details-utils";
import {
  DETAILS_BADGE_CLASSES,
  DETAILS_TITLE_CLASSES,
  FOCUS_RING_CLASSES,
  INTER_CLASSES,
} from "../styles";
import type { DashboardOrder, DashboardOrderStatus } from "../types";
import { formatOrderTotal } from "../utils";
import { CopyTrackIdButton } from "./CopyTrackIdButton";

interface HeaderOptions {
  readonly backHref?: string;
  readonly badgeClasses?: Readonly<Record<DashboardOrderStatus, string>>;
  readonly aside?: ReactNode;
}

function BackToOrdersLink({ href }: { readonly href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        INTER_CLASSES,
        FOCUS_RING_CLASSES,
        "group inline-flex cursor-pointer items-center gap-1.5 self-start rounded-sm text-[13px] leading-[17px] font-medium text-[#6d6d68] transition-colors hover:text-[#161614]"
      )}
    >
      <ArrowLeft
        aria-hidden
        strokeWidth={DASHBOARD_ICON.SMALL_STROKE_WIDTH}
        className="size-[14px] shrink-0 transition-transform motion-safe:group-hover:-translate-x-0.5"
      />
      {ORDER_DETAILS_COPY.BACK_CTA}
    </Link>
  );
}

function MetaSeparator({ className }: { readonly className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(INTER_CLASSES, "text-[13px] text-[#a6a6a0]", className)}
    >
      {ORDERS_COPY.SEPARATOR}
    </span>
  );
}

function OrderMetaList({ order }: { readonly order: DashboardOrder }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] leading-[21px] text-[#6d6d68] @min-[700px]:gap-y-0">
      <span className="max-sm:w-full">{formatPlacedAt(order.placedAt)}</span>
      <MetaSeparator className="max-sm:hidden" />
      <span>{formatItemCount(order.itemCount)}</span>
      <MetaSeparator />
      <span className="font-medium text-[#161614]">
        {formatOrderTotal(order.totalMinor)}
      </span>
      <MetaSeparator />
      <span>{order.paymentMethod}</span>
    </p>
  );
}

function OrderTitle({
  order,
  badgeClasses = DETAILS_BADGE_CLASSES,
}: Pick<HeaderOptions, "badgeClasses"> & { readonly order: DashboardOrder }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1.5">
      <h1 className={DETAILS_TITLE_CLASSES}>
        {`${ORDER_DETAILS_COPY.ORDER_PREFIX}${order.reference}`}
      </h1>
      <span
        className={cn(
          INTER_CLASSES,
          "rounded-[4px] px-2 py-1 text-[12px] leading-4 whitespace-nowrap",
          badgeClasses[order.status]
        )}
      >
        {ORDER_STATUS_LABELS[order.status]}
      </span>
    </div>
  );
}

function TrackingBlock({ trackingId }: { readonly trackingId: string }) {
  return (
    <div className="flex shrink-0 flex-col items-start gap-3 @min-[880px]:gap-5">
      <p className={cn(DETAILS_TITLE_CLASSES, "@min-[880px]:pt-1.5")}>
        {`${ORDER_DETAILS_COPY.TRACK_PREFIX}${trackingId}`}
      </p>
      <CopyTrackIdButton trackingId={trackingId} />
    </div>
  );
}

export function OrderDetailsHeader({
  order,
  backHref = DASHBOARD_ROUTES.ORDERS,
  badgeClasses,
  aside,
}: HeaderOptions & {
  readonly order: DashboardOrder;
}) {
  return (
    <header className="flex flex-col gap-5 @min-[700px]:px-5 @min-[700px]:py-4 @min-[880px]:flex-row @min-[880px]:items-end @min-[880px]:justify-between">
      <div className="flex min-w-0 flex-col gap-2 pt-[3px]">
        <BackToOrdersLink href={backHref} />
        <OrderTitle order={order} badgeClasses={badgeClasses} />
        <OrderMetaList order={order} />
      </div>
      {aside ?? <TrackingBlock trackingId={order.trackingId} />}
    </header>
  );
}
