"use client";

import { useCallback } from "react";
import { useAuthStore } from "@/core/auth/auth-store";
import { buildSocialAuthUrl, loginWithCredentials } from "../api";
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

export function LoginScreen({
  onSubmitCredentials,
  onSocialAuth,
  onSuccessRedirect,
  redirectAfterLogin,
}: LoginScreenCallbacks = {}) {
  const setUser = useAuthStore((state) => state.setUser);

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
    redirectAfterLogin,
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
