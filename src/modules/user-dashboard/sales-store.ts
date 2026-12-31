"use client";

import { create } from "zustand";
import type { DashboardOrderStatus, SaleStatusChanges } from "./types";

interface SalesStoreState {
  statuses: SaleStatusChanges;
  tracking: Readonly<Record<string, string>>;
  setStatus: (orderId: string, status: DashboardOrderStatus) => void;
  saveTracking: (orderId: string, trackingNumber: string) => void;
  reset: () => void;
}

/** Keeps demo sales changes while moving between list and details. */
export const useSalesStore = create<SalesStoreState>((set) => ({
  statuses: {},
  tracking: {},
  setStatus: (orderId, status) =>
    set((state) => ({ statuses: { ...state.statuses, [orderId]: status } })),
  saveTracking: (orderId, trackingNumber) =>
    set((state) => ({
      tracking: { ...state.tracking, [orderId]: trackingNumber },
    })),
  reset: () => set({ statuses: {}, tracking: {} }),
}));
