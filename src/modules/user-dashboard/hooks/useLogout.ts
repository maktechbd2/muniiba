"use client";

import { useCallback } from "react";
import { useAuthStore } from "@/core/auth/auth-store";
import { DASHBOARD_ROUTES, SHELL_COPY } from "../constants";
import { endSession, navigateBrowserTo } from "../demo-session";
import type { LogoutDependencies } from "../types";
import { useAsyncAction } from "./useAsyncAction";

export function useLogout({
  end = endSession,
  navigate = navigateBrowserTo,
}: LogoutDependencies = {}) {
  const clearUser = useAuthStore((state) => state.clearUser);

  const signOut = useCallback(async () => {
    await end();
    clearUser();
    navigate(DASHBOARD_ROUTES.LOGIN);
  }, [end, clearUser, navigate]);

  const { run, isPending, errorMessage } = useAsyncAction(
    signOut,
    SHELL_COPY.LOGOUT_ERROR
  );

  return { logout: run, isLoggingOut: isPending, errorMessage };
}
