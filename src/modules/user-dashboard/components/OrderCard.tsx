import Image from "next/image";
import Link from "next/link";
import { cn } from "@/shared/utils/cn";
import { DASHBOARD_SIZES, ORDERS_COPY } from "../constants";
import { buildOrderDetailsPath } from "../order-details-utils";
import {
  ENTER_ANIMATION_CLASSES,
  FRAUNCES_CLASSES,
  PRIMARY_BUTTON_CLASSES,
  SECONDARY_BUTTON_CLASSES,
} from "../styles";
import type { DashboardOrder, OrderAction } from "../types";
import {
  buildActionLabel,
  canCancelOrder,
  formatOrderDate,
  formatOrderTotal,
} from "../utils";
import { OrderStatusBadge } from "./OrderStatusBadge";

type ImageLoading = "eager" | "lazy";

interface OrderSummaryProps {
  readonly order: DashboardOrder;
  readonly imageLoading: ImageLoading;
}

function OrderMeta({ order }: { readonly order: DashboardOrder }) {
  return (
    <p className="pt-1 text-[13px] leading-[normal] text-[#4b514d] sm:text-[16px] @min-[1000px]:text-[14px] @min-[1200px]:text-[16px] @min-[1400px]:whitespace-nowrap">
      {ORDERS_COPY.SOLD_BY}{" "}
      <span className="font-semibold text-[#1e2621]">{order.seller}</span>{" "}
      {ORDERS_COPY.SEPARATOR}{" "}
      <span className="whitespace-nowrap">
        {ORDERS_COPY.PURCHASED}{" "}
        <time dateTime={order.purchasedAt}>
          {formatOrderDate(order.purchasedAt)}
        </time>
      </span>
    </p>
  );
}

function OrderSummary({ order, imageLoading }: OrderSummaryProps) {
  return (
    <div className="col-span-2 flex min-w-0 items-center gap-3 sm:gap-[18px] @min-[640px]:pr-[130px] @min-[1000px]:col-span-1 @min-[1000px]:pr-0">
      <div className="relative h-[73px] w-[72px] shrink-0 overflow-hidden rounded-[10px] bg-[linear-gradient(145deg,#5c5e5d_6%,#252827_94%)] sm:h-[91px] sm:w-[90px]">
        <Image
          src={order.imageSrc}
          alt=""
          fill
          loading={imageLoading}
          sizes={DASHBOARD_SIZES.ORDER_IMAGE_SIZES}
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
        />
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-[10px] leading-[15px] text-[#6f776f]">
          {order.reference}
        </p>
        <h2
          title={order.title}
          className={cn(
            "max-w-[240px] truncate pt-1 text-[18px] sm:pt-2 sm:text-[24px]",
            FRAUNCES_CLASSES
          )}
        >
          {order.title}
        </h2>
        <OrderMeta order={order} />
      </div>
    </div>
  );
}

function OrderStat({
  label,
  value,
}: {
  readonly label: string;
  readonly value: string | number;
}) {
  return (
    <div className="flex flex-col gap-[2px] whitespace-nowrap">
      <dt className="text-[12px] leading-[normal] text-[#6f776f]">{label}</dt>
      <dd className={cn("text-[20px] sm:text-[24px]", FRAUNCES_CLASSES)}>
        {value}
      </dd>
    </div>
  );
}

function OrderStats({ order }: { readonly order: DashboardOrder }) {
  return (
    <dl className="flex items-center gap-6 sm:gap-8 @min-[1000px]:w-[170px] @min-[1000px]:justify-between @min-[1200px]:w-[220px] @min-[1400px]:w-[302px]">
      <OrderStat label={ORDERS_COPY.ITEM_LABEL} value={order.itemCount} />
      <OrderStat
        label={ORDERS_COPY.TOTAL_LABEL}
        value={formatOrderTotal(order.totalMinor)}
      />
    </dl>
  );
}

interface OrderActionsProps {
  readonly order: DashboardOrder;
  readonly onCancel: OrderAction;
}

function OrderActions({ order, onCancel }: OrderActionsProps) {
  return (
    <div className="col-span-2 flex flex-wrap items-center gap-2 sm:gap-4 @min-[640px]:col-span-1 @min-[640px]:justify-end @min-[1000px]:gap-3 @min-[1400px]:gap-4">
      <Link
        href={buildOrderDetailsPath(order.id)}
        aria-label={buildActionLabel(ORDERS_COPY.DETAILS_CTA, order.reference)}
        className={cn(
          SECONDARY_BUTTON_CLASSES,
          "flex-1 motion-safe:active:scale-[0.97] sm:w-[136px] sm:flex-none"
        )}
      >
        {ORDERS_COPY.DETAILS_CTA}
      </Link>
      <button
        type="button"
        aria-label={buildActionLabel(ORDERS_COPY.CANCEL_CTA, order.reference)}
        disabled={!canCancelOrder(order)}
        onClick={() => onCancel(order.id)}
        className={PRIMARY_BUTTON_CLASSES}
      >
        {ORDERS_COPY.CANCEL_CTA}
      </button>
    </div>
  );
}

type OrderCardProps = OrderSummaryProps & OrderActionsProps;

export function OrderCard({
  order,
  imageLoading,
  onCancel,
}: OrderCardProps) {
  return (
    <article
      className={cn(
        ENTER_ANIMATION_CLASSES,
        "group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-4 rounded-[12px] border border-[#e2e5df] bg-white p-[15px] transition-shadow duration-200 hover:shadow-[0_6px_20px_rgba(30,38,33,0.08)]",
        "@min-[1000px]:grid-cols-[minmax(0,1fr)_auto_120px_auto] @min-[1000px]:gap-4 @min-[1000px]:pr-[19px]",
        "@min-[1400px]:grid-cols-[minmax(0,603fr)_minmax(0,432fr)_minmax(0,265fr)_auto] @min-[1400px]:gap-0"
      )}
    >
      <OrderSummary order={order} imageLoading={imageLoading} />
      <OrderStats order={order} />
      <div className="flex justify-self-end @min-[640px]:absolute @min-[640px]:top-[15px] @min-[640px]:right-[15px] @min-[1000px]:static @min-[1000px]:justify-self-start">
        <OrderStatusBadge status={order.status} />
      </div>
      <OrderActions
        order={order}
        onCancel={onCancel}
      />
    </article>
  );
}
