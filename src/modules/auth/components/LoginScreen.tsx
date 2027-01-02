"use client";

import { useCallback, useState } from "react";
import { useAuthStore } from "@/core/auth/auth-store";
import { buildSocialAuthUrl, loginWithCredentials } from "../api";
import { AUTH_ROUTES } from "../constants";
import { useLoginForm } from "../hooks/useLoginForm";
import type {
  LoginFormValues,
  LoginScreenCallbacks,
  SocialAuthProvider,
} from "../types";
import { LoginCard } from "./LoginCard";

function navigateBrowserTo(path: string): void {
  window.location.assign(path);
}

function readNextQuery(): string | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }
  return new URLSearchParams(window.location.search).get("next") ?? undefined;
}

export function LoginScreen({
  onSubmitCredentials,
  onSocialAuth,
  onSuccessRedirect,
  redirectAfterLogin,
}: LoginScreenCallbacks = {}) {
  const setUser = useAuthStore((state) => state.setUser);
  const [nextFromQuery] = useState(readNextQuery);

  const defaultSubmitCredentials = useCallback(
    async (values: LoginFormValues) => {
      const authenticatedUser = await loginWithCredentials(values);
      setUser(authenticatedUser);
    },
    [setUser]
  );

  const defaultSocialAuth = useCallback(async (provider: SocialAuthProvider) => {
    navigateBrowserTo(buildSocialAuthUrl(provider));
  }, []);

  const login = useLoginForm({
    onSubmitCredentials: onSubmitCredentials ?? defaultSubmitCredentials,
    onSocialAuth: onSocialAuth ?? defaultSocialAuth,
    onSuccessRedirect: onSuccessRedirect ?? navigateBrowserTo,
    redirectAfterLogin:
      redirectAfterLogin ?? nextFromQuery ?? AUTH_ROUTES.AFTER_LOGIN,
  });

  return (
    <LoginCard
      register={login.register}
      fieldErrors={login.fieldErrors}
      isPasswordVisible={login.isPasswordVisible}
      isSubmitting={login.isSubmitting}
      activeSocialProvider={login.activeSocialProvider}
      serverError={login.serverError}
      onTogglePasswordVisibility={login.togglePasswordVisibility}
      onFormSubmit={login.handleFormSubmit}
      onSocialAuth={login.handleSocialAuth}
    />
  );
}
