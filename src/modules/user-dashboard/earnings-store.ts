"use client";

import { create } from "zustand";
import { DEMO_BALANCES, type PaymentRecord } from "./earnings-data";

interface EarningsStoreState {
  availableMinor: number;
  pendingMinor: number;
  withdrawals: readonly PaymentRecord[];
  requestWithdraw: (payment: PaymentRecord) => void;
  reset: () => void;
}

const INITIAL_STATE = {
  availableMinor: DEMO_BALANCES.availableMinor,
  pendingMinor: DEMO_BALANCES.pendingMinor,
  withdrawals: [] as readonly PaymentRecord[],
};

/** Keeps demo withdrawals while the earnings page stays in memory. */
export const useEarningsStore = create<EarningsStoreState>((set) => ({
  ...INITIAL_STATE,
  requestWithdraw: (payment) =>
    set((state) => ({
      availableMinor: state.availableMinor - payment.amountMinor,
      pendingMinor: state.pendingMinor + payment.amountMinor,
      withdrawals: [payment, ...state.withdrawals],
    })),
  reset: () => set(INITIAL_STATE),
}));
