"use client";

import { create } from "zustand";
import {
  DEMO_DISPUTE_MESSAGES,
  type DisputeMessage,
} from "./returns-details-data";
import {
  DEMO_DISPUTES,
  type DisputeRecord,
  type DisputeStatus,
  type DisputeTab,
} from "./returns-data";

interface ReturnsStoreState {
  disputes: readonly DisputeRecord[];
  messagesById: Readonly<Record<string, readonly DisputeMessage[]>>;
  listTab: DisputeTab;
  addDispute: (dispute: DisputeRecord) => void;
  setStatus: (id: string, status: DisputeStatus) => void;
  removeDispute: (id: string) => void;
  addMessage: (id: string, message: DisputeMessage) => void;
  setListTab: (tab: DisputeTab) => void;
  reset: () => void;
}

function seedMessages(): Record<string, readonly DisputeMessage[]> {
  return Object.fromEntries(
    DEMO_DISPUTES.map((dispute) => [dispute.id, DEMO_DISPUTE_MESSAGES])
  );
}

/** Keeps demo dispute edits while the returns page stays in memory. */
export const useReturnsStore = create<ReturnsStoreState>((set) => ({
  disputes: DEMO_DISPUTES,
  messagesById: seedMessages(),
  listTab: "mine",
  addDispute: (dispute) =>
    set((state) => ({
      disputes: [dispute, ...state.disputes],
      messagesById: { ...state.messagesById, [dispute.id]: DEMO_DISPUTE_MESSAGES },
    })),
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
  addMessage: (id, message) =>
    set((state) => ({
      messagesById: {
        ...state.messagesById,
        [id]: [...(state.messagesById[id] ?? DEMO_DISPUTE_MESSAGES), message],
      },
    })),
  setListTab: (tab) => set({ listTab: tab }),
  reset: () =>
    set({
      disputes: DEMO_DISPUTES,
      messagesById: seedMessages(),
      listTab: "mine",
    }),
}));
