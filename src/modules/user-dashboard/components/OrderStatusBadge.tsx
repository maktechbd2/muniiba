import { cn } from "@/shared/utils/cn";
import { ORDER_STATUS_LABELS } from "../constants";
import { STATUS_BADGE_CLASSES } from "../styles";
import type { DashboardOrderStatus } from "../types";

export function OrderStatusBadge({
  status,
}: {
  readonly status: DashboardOrderStatus;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[20px] px-3 py-1 text-[13px] font-medium leading-[normal] whitespace-nowrap transition-colors duration-200 sm:px-4 sm:text-[16px]",
        STATUS_BADGE_CLASSES[status]
      )}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}
