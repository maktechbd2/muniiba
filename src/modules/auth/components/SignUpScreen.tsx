"use client";

import { useCallback } from "react";
import { useAuthStore } from "@/core/auth/auth-store";
import { buildSocialAuthUrl } from "../api";
import { useSignUpForm } from "../hooks/useSignUpForm";
import { registerWithCredentials } from "../sign-up-api";
import type {
  RegisterCredentialsPayload,
  SignUpScreenCallbacks,
} from "../sign-up-types";
import type { SocialAuthProvider } from "../types";
import { SignUpCard } from "./SignUpCard";

function navigateBrowserTo(path: string): void {
  window.location.assign(path);
}

export function SignUpScreen({
  onSubmitSignUp,
  onSocialAuth,
  onSuccessRedirect,
  redirectAfterSignUp,
}: SignUpScreenCallbacks = {}) {
  const setUser = useAuthStore((state) => state.setUser);

  const defaultSubmitSignUp = useCallback(
    async (payload: RegisterCredentialsPayload) => {
      const registeredUser = await registerWithCredentials(payload);
      setUser(registeredUser);
    },
    [setUser]
  );

  const defaultSocialAuth = useCallback(async (provider: SocialAuthProvider) => {
    navigateBrowserTo(buildSocialAuthUrl(provider));
  }, []);

  const signUp = useSignUpForm({
    onSubmitSignUp: onSubmitSignUp ?? defaultSubmitSignUp,
    onSocialAuth: onSocialAuth ?? defaultSocialAuth,
    onSuccessRedirect: onSuccessRedirect ?? navigateBrowserTo,
    redirectAfterSignUp,
  });

  return (
    <SignUpCard
      register={signUp.register}
      fieldErrors={signUp.fieldErrors}
      isPasswordVisible={signUp.isPasswordVisible}
      isConfirmPasswordVisible={signUp.isConfirmPasswordVisible}
      isSubmitting={signUp.isSubmitting}
      activeSocialProvider={signUp.activeSocialProvider}
      serverError={signUp.serverError}
      onTogglePasswordVisibility={signUp.togglePasswordVisibility}
      onToggleConfirmPasswordVisibility={
        signUp.toggleConfirmPasswordVisibility
      }
      onFormSubmit={signUp.handleFormSubmit}
      onSocialAuth={signUp.handleSocialAuth}
    />
  );
}
