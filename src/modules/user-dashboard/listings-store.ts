"use client";

import { create } from "zustand";
import type { Listing } from "./types";

interface ListingsStoreState {
  edits: Readonly<Record<string, Listing>>;
  deletedIds: readonly string[];
  save: (listing: Listing) => void;
  markDeleted: (listingId: string) => void;
  reset: () => void;
}

/** Keeps demo edits and deletions while moving around the dashboard. */
export const useListingsStore = create<ListingsStoreState>((set) => ({
  edits: {},
  deletedIds: [],
  save: (listing) =>
    set((state) => ({ edits: { ...state.edits, [listing.id]: listing } })),
  markDeleted: (listingId) =>
    set((state) => ({ deletedIds: [...state.deletedIds, listingId] })),
  reset: () => set({ edits: {}, deletedIds: [] }),
}));
