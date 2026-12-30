"use client";

import { create } from "zustand";
import { toggleSellerId } from "./following-utils";

interface FollowingStoreState {
  unfollowedIds: readonly string[];
  toggle: (sellerId: string) => void;
  reset: () => void;
}

/** Keeps demo follow changes while moving around the dashboard. */
export const useFollowingStore = create<FollowingStoreState>((set) => ({
  unfollowedIds: [],
  toggle: (sellerId) =>
    set((state) => ({
      unfollowedIds: toggleSellerId(state.unfollowedIds, sellerId),
    })),
  reset: () => set({ unfollowedIds: [] }),
}));
