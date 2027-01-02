"use client";

import { create } from "zustand";
import {
  DEMO_NOTIFICATIONS,
  type DashboardNotification,
} from "./notifications-data";

interface NotificationsStoreState {
  items: readonly DashboardNotification[];
  markRead: (id: string) => void;
  reset: () => void;
}

/** Keeps demo notification reads while the page stays in memory. */
export const useNotificationsStore = create<NotificationsStoreState>((set) => ({
  items: DEMO_NOTIFICATIONS,
  markRead: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, isUnread: false } : item
      ),
    })),
  reset: () => set({ items: DEMO_NOTIFICATIONS }),
}));
