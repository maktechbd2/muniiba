"use client";

import { create } from "zustand";
import type { Listing } from "./types";

interface ListingsStoreState {
  created: readonly Listing[];
  edits: Readonly<Record<string, Listing>>;
  deletedIds: readonly string[];
  add: (listing: Listing) => void;
  save: (listing: Listing) => void;
  markDeleted: (listingId: string) => void;
  reset: () => void;
}

/** Keeps demo changes while moving around the dashboard. */
export const useListingsStore = create<ListingsStoreState>((set) => ({
  created: [],
  edits: {},
  deletedIds: [],
  add: (listing) =>
    set((state) => ({ created: [listing, ...state.created] })),
  save: (listing) =>
    set((state) => ({ edits: { ...state.edits, [listing.id]: listing } })),
  markDeleted: (listingId) =>
    set((state) => ({ deletedIds: [...state.deletedIds, listingId] })),
  reset: () => set({ created: [], edits: {}, deletedIds: [] }),
}));
