"use client";

import { create } from "zustand";

interface OrdersStoreState {
  cancelledIds: readonly string[];
  markCancelled: (orderId: string) => void;
  reset: () => void;
}

/** Keeps demo cancellations while moving between list and details. */
export const useOrdersStore = create<OrdersStoreState>((set) => ({
  cancelledIds: [],
  markCancelled: (orderId) =>
    set((state) => ({ cancelledIds: [...state.cancelledIds, orderId] })),
  reset: () => set({ cancelledIds: [] }),
}));
