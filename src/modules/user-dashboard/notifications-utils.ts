import type { DashboardNotification } from "./notifications-data";
import { NOTIFICATIONS_COPY } from "./notifications-constants";

export function countUnreadNotifications(
  items: readonly DashboardNotification[]
): number {
  return items.filter((item) => item.isUnread).length;
}

export function notificationButtonLabel(item: DashboardNotification): string {
  return item.isUnread
    ? `${NOTIFICATIONS_COPY.UNREAD_PREFIX}${item.title}`
    : item.title;
}
