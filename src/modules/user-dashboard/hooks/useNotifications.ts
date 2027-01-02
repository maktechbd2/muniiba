"use client";

import { useCallback, useState } from "react";
import { NOTIFICATIONS_COPY } from "../notifications-constants";
import { useNotificationsStore } from "../notifications-store";

export function useNotifications() {
  const items = useNotificationsStore((state) => state.items);
  const markRead = useNotificationsStore((state) => state.markRead);
  const [announcement, setAnnouncement] = useState("");

  const openNotification = useCallback(
    (id: string) => {
      const current = items.find((item) => item.id === id);
      if (!current?.isUnread) {
        return;
      }
      markRead(id);
      setAnnouncement(NOTIFICATIONS_COPY.MARKED_READ);
    },
    [items, markRead]
  );

  return {
    items,
    announcement,
    openNotification,
  };
}
