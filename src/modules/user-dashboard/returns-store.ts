"use client";

import { create } from "zustand";
import {
  DEMO_DISPUTES,
  type DisputeRecord,
  type DisputeStatus,
} from "./returns-data";

interface ReturnsStoreState {
  disputes: readonly DisputeRecord[];
  addDispute: (dispute: DisputeRecord) => void;
  setStatus: (id: string, status: DisputeStatus) => void;
  removeDispute: (id: string) => void;
  reset: () => void;
}

/** Keeps demo dispute edits while the returns page stays in memory. */
export const useReturnsStore = create<ReturnsStoreState>((set) => ({
  disputes: DEMO_DISPUTES,
  addDispute: (dispute) =>
    set((state) => ({ disputes: [dispute, ...state.disputes] })),
  setStatus: (id, status) =>
    set((state) => ({
      disputes: state.disputes.map((dispute) =>
        dispute.id === id ? { ...dispute, status } : dispute
      ),
    })),
  removeDispute: (id) =>
    set((state) => ({
      disputes: state.disputes.filter((dispute) => dispute.id !== id),
    })),
  reset: () => set({ disputes: DEMO_DISPUTES }),
}));
