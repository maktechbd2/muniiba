"use client";

import { useCallback } from "react";
import { useAuthStore } from "@/core/auth/auth-store";
import { loginWithCredentials } from "@/modules/auth/api";
import type { LoginFormValues } from "@/modules/auth/types";
import { DEMO_LOGIN_COPY } from "../constants";
import {
  isDemoCredentials,
  navigateBrowserTo,
  readPostLoginPath,
  startDemoSession,
} from "../demo-session";
import type { DemoLoginDependencies } from "../types";
import { useAsyncAction } from "./useAsyncAction";

export function useDemoLogin({
  start = startDemoSession,
  login = loginWithCredentials,
  navigate = navigateBrowserTo,
}: DemoLoginDependencies = {}) {
  const setUser = useAuthStore((state) => state.setUser);

  const goToDashboard = useCallback(
    () => navigate(readPostLoginPath()),
    [navigate]
  );

  const openDemoSession = useCallback(async () => {
    setUser(await start());
    goToDashboard();
  }, [start, setUser, goToDashboard]);

  const submitCredentials = useCallback(
    async (values: LoginFormValues) => {
      const authenticate = isDemoCredentials(values) ? start : login;
      setUser(await authenticate(values));
    },
    [start, login, setUser]
  );

  const { run, isPending, errorMessage } = useAsyncAction(
    openDemoSession,
    DEMO_LOGIN_COPY.ERROR
  );

  return {
    signInAsDemo: run,
    submitCredentials,
    goToDashboard,
    isSigningIn: isPending,
    errorMessage,
  };
}
