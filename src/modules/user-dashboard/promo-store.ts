"use client";

import { create } from "zustand";
import { DEMO_PROMO_CODES, type PromoCodeRecord, type PromoStatus } from "./promo-data";

interface PromoStoreState {
  codes: readonly PromoCodeRecord[];
  addCode: (code: PromoCodeRecord) => void;
  updateCode: (code: PromoCodeRecord) => void;
  setStatus: (id: string, status: PromoStatus) => void;
  setListings: (id: string, listings: readonly string[]) => void;
  removeCode: (id: string) => void;
  reset: () => void;
}

/** Keeps demo promo edits while the promo pages stay in memory. */
export const usePromoStore = create<PromoStoreState>((set) => ({
  codes: DEMO_PROMO_CODES,
  addCode: (code) => set((state) => ({ codes: [code, ...state.codes] })),
  updateCode: (code) =>
    set((state) => ({
      codes: state.codes.map((item) => (item.id === code.id ? code : item)),
    })),
  setStatus: (id, status) =>
    set((state) => ({
      codes: state.codes.map((item) =>
        item.id === id ? { ...item, status } : item
      ),
    })),
  setListings: (id, listings) =>
    set((state) => ({
      codes: state.codes.map((item) =>
        item.id === id ? { ...item, listings } : item
      ),
    })),
  removeCode: (id) =>
    set((state) => ({
      codes: state.codes.filter((item) => item.id !== id),
    })),
  reset: () => set({ codes: DEMO_PROMO_CODES }),
}));
