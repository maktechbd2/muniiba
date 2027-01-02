import { Bell } from "lucide-react";
import { DASHBOARD_ICON } from "../constants";
import type { DashboardNotification } from "../notifications-data";
import {
  NOTIFICATIONS_BODY_CLASSES,
  NOTIFICATIONS_DOT_CLASSES,
  NOTIFICATIONS_DOT_WRAP_CLASSES,
  NOTIFICATIONS_ICON_CLASSES,
  NOTIFICATIONS_ROW_READ_CLASSES,
  NOTIFICATIONS_ROW_UNREAD_CLASSES,
  NOTIFICATIONS_TIME_CLASSES,
  NOTIFICATIONS_TITLE_CLASSES,
} from "../notifications-styles";
import { notificationButtonLabel } from "../notifications-utils";

interface NotificationItemProps {
  readonly item: DashboardNotification;
  readonly onOpen: (id: string) => void;
}

export function NotificationItem({ item, onOpen }: NotificationItemProps) {
  return (
    <li>
      <button
        type="button"
        aria-label={notificationButtonLabel(item)}
        onClick={() => onOpen(item.id)}
        className={
          item.isUnread
            ? NOTIFICATIONS_ROW_UNREAD_CLASSES
            : NOTIFICATIONS_ROW_READ_CLASSES
        }
      >
        <span className={NOTIFICATIONS_DOT_WRAP_CLASSES} aria-hidden="true">
          <span className={NOTIFICATIONS_DOT_CLASSES} />
        </span>
        <span className={NOTIFICATIONS_ICON_CLASSES}>
          <Bell
            aria-hidden
            strokeWidth={DASHBOARD_ICON.THIN_STROKE_WIDTH}
            className="size-[18px] text-[#5e7563]"
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col items-start">
          <span className={NOTIFICATIONS_TITLE_CLASSES}>{item.title}</span>
          <span className={NOTIFICATIONS_BODY_CLASSES}>{item.body}</span>
          <span className={NOTIFICATIONS_TIME_CLASSES}>{item.timeLabel}</span>
        </span>
      </button>
    </li>
  );
}
