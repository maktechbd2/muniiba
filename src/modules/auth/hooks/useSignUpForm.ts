"use client";

import { useCallback, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { SIGN_UP_MESSAGES, SIGN_UP_ROUTES } from "../sign-up-constants";
import {
  resolveSafeSignUpRedirect,
  signUpFormSchema,
  toRegisterPayload,
} from "../sign-up-dto";
import type {
  SignUpFormValues,
  SignUpScreenCallbacks,
} from "../sign-up-types";
import type { SocialAuthProvider } from "../types";

function extractSignUpErrorMessage(error: unknown): string {
  if (error instanceof Error && Boolean(error.message.trim())) {
    return error.message;
  }
  return SIGN_UP_MESSAGES.GENERIC_ERROR;
}

export function useSignUpForm({
  onSubmitSignUp,
  onSocialAuth,
  onSuccessRedirect,
  redirectAfterSignUp = SIGN_UP_ROUTES.AFTER_SIGN_UP,
}: SignUpScreenCallbacks) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeSocialProvider, setActiveSocialProvider] =
    useState<SocialAuthProvider | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpFormSchema),
    mode: "onSubmit",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const togglePasswordVisibility = useCallback(() => {
    setIsPasswordVisible((previous) => !previous);
  }, []);

  const toggleConfirmPasswordVisibility = useCallback(() => {
    setIsConfirmPasswordVisible((previous) => !previous);
  }, []);

  const submitValidSignUp = useCallback(
    async (values: SignUpFormValues) => {
      if (!onSubmitSignUp) return;

      setServerError(null);
      setIsSubmitting(true);

      try {
        await onSubmitSignUp(toRegisterPayload(values));
        onSuccessRedirect?.(resolveSafeSignUpRedirect(redirectAfterSignUp));
      } catch (error) {
        setServerError(extractSignUpErrorMessage(error));
      } finally {
        setIsSubmitting(false);
      }
    },
    [onSubmitSignUp, onSuccessRedirect, redirectAfterSignUp]
  );

  const handleSocialAuth = useCallback(
    async (provider: SocialAuthProvider) => {
      if (!onSocialAuth) return;

      setServerError(null);
      setActiveSocialProvider(provider);

      try {
        await onSocialAuth(provider);
      } catch (error) {
        setServerError(extractSignUpErrorMessage(error));
      } finally {
        setActiveSocialProvider(null);
      }
    },
    [onSocialAuth]
  );

  const handleFormSubmit = form.handleSubmit(submitValidSignUp);

  return {
    register: form.register,
    fieldErrors: form.formState.errors,
    isPasswordVisible,
    isConfirmPasswordVisible,
    isSubmitting,
    activeSocialProvider,
    serverError,
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
    submitValidSignUp,
    handleFormSubmit,
    handleSocialAuth,
  };
}
