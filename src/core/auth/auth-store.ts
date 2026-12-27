"use client";

import { create } from "zustand";
import type { Role } from "./rbac";

export interface AuthUser {
  userId: string;
  email: string;
  name: string;
  role: Role;
}

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthStoreState {
  user: AuthUser | null;
  status: AuthStatus;
  authModalOpen: boolean;
  setUser: (user: AuthUser | null) => void;
  clearUser: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
}

export const useAuthStore = create<AuthStoreState>((set) => ({
  user: null,
  status: "loading",
  authModalOpen: false,
  setUser: (user) =>
    set({
      user,
      status: user ? "authenticated" : "unauthenticated",
    }),
  clearUser: () =>
    set({
      user: null,
      status: "unauthenticated",
    }),
  openAuthModal: () => set({ authModalOpen: true }),
  closeAuthModal: () => set({ authModalOpen: false }),
}));
