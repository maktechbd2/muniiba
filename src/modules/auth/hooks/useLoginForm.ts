"use client";

import { useCallback, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AUTH_ROUTES, AUTH_VALIDATION, LOGIN_MESSAGES } from "../constants";
import { loginFormSchema, resolveSafeRedirectPath } from "../dto";
import type {
  LoginFormValues,
  LoginScreenCallbacks,
  SocialAuthProvider,
} from "../types";

function extractErrorMessage(error: unknown): string {
  if (
    error instanceof Error &&
    error.message.trim().length > AUTH_VALIDATION.EMPTY_LENGTH
  ) {
    return error.message;
  }
  return LOGIN_MESSAGES.GENERIC_ERROR;
}

export function useLoginForm({
  onSubmitCredentials,
  onSocialAuth,
  onSuccessRedirect,
  redirectAfterLogin = AUTH_ROUTES.AFTER_LOGIN,
}: LoginScreenCallbacks) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSocialProvider, setActiveSocialProvider] =
    useState<SocialAuthProvider | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((previous) => !previous);
  }, []);

  const submitValidCredentials = useCallback(
    async (values: LoginFormValues) => {
      if (!onSubmitCredentials) return;

      setServerError(null);
      setIsSubmitting(true);

      try {
        await onSubmitCredentials(values);
        onSuccessRedirect?.(resolveSafeRedirectPath(redirectAfterLogin));
      } catch (error) {
        setServerError(extractErrorMessage(error));
      } finally {
        setIsSubmitting(false);
      }
    },
    [onSubmitCredentials, onSuccessRedirect, redirectAfterLogin]
  );

  const handleSocialAuth = useCallback(
    async (provider: SocialAuthProvider) => {
      if (!onSocialAuth) return;

      setServerError(null);
      setActiveSocialProvider(provider);

      try {
        await onSocialAuth(provider);
      } catch (error) {
        setServerError(extractErrorMessage(error));
      } finally {
        setActiveSocialProvider(null);
      }
    },
    [onSocialAuth]
  );

  const handleFormSubmit = form.handleSubmit(submitValidCredentials);

  return {
    register: form.register,
    fieldErrors: form.formState.errors,
    isPasswordVisible,
    isSubmitting,
    activeSocialProvider,
    serverError,
    togglePasswordVisibility,
    submitValidCredentials,
    handleFormSubmit,
    handleSocialAuth,
  };
}
