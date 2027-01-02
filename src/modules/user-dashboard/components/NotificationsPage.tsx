"use client";

import { DASHBOARD_RULES } from "../constants";
import { useNotifications } from "../hooks/useNotifications";
import {
  NOTIFICATIONS_COPY,
  NOTIFICATIONS_IDS,
} from "../notifications-constants";
import {
  NOTIFICATIONS_CARD_CLASSES,
  NOTIFICATIONS_HEADING_CLASSES,
  NOTIFICATIONS_PAGE_CLASSES,
  NOTIFICATIONS_SUBTITLE_CLASSES,
} from "../notifications-styles";
import { ENTER_ANIMATION_CLASSES } from "../styles";
import { NotificationItem } from "./NotificationItem";

export function NotificationsPage() {
  const state = useNotifications();

  return (
    <div className={NOTIFICATIONS_PAGE_CLASSES}>
      <header className={ENTER_ANIMATION_CLASSES}>
        <h1
          id={NOTIFICATIONS_IDS.HEADING}
          tabIndex={DASHBOARD_RULES.FOCUSABLE_TAB_INDEX}
          className={NOTIFICATIONS_HEADING_CLASSES}
        >
          {NOTIFICATIONS_COPY.HEADING}
        </h1>
        <p className={NOTIFICATIONS_SUBTITLE_CLASSES}>
          {NOTIFICATIONS_COPY.SUBTITLE}
        </p>
      </header>
      <ul
        aria-label={NOTIFICATIONS_COPY.LIST_LABEL}
        className={NOTIFICATIONS_CARD_CLASSES}
      >
        {state.items.map((item) => (
          <NotificationItem
            key={item.id}
            item={item}
            onOpen={state.openNotification}
          />
        ))}
      </ul>
      <p role="status" className="sr-only">
        {state.announcement}
      </p>
    </div>
  );
}
