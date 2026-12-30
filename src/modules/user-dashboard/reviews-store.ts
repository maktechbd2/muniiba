"use client";

import { create } from "zustand";

interface ReviewsStoreState {
  deletedIds: readonly string[];
  markDeleted: (reviewId: string) => void;
  reset: () => void;
}

/** Keeps demo deletions while moving around the dashboard. */
export const useReviewsStore = create<ReviewsStoreState>((set) => ({
  deletedIds: [],
  markDeleted: (reviewId) =>
    set((state) => ({ deletedIds: [...state.deletedIds, reviewId] })),
  reset: () => set({ deletedIds: [] }),
}));
