"use client";

import type { FormEventHandler } from "react";
import Link from "next/link";
import type {
  FieldErrors,
  UseFormRegister,
  UseFormRegisterReturn,
} from "react-hook-form";
import { cn } from "@/shared/utils/cn";
import {
  AUTH_ROUTES,
  AUTH_VALIDATION,
  LOGIN_COPY,
  LOGIN_ELEMENT_IDS,
} from "../constants";
import type { LoginFormValues } from "../types";
import { PasswordInput } from "./PasswordInput";

export interface LoginCredentialsFormProps {
  register: UseFormRegister<LoginFormValues>;
  fieldErrors: FieldErrors<LoginFormValues>;
  isPasswordVisible: boolean;
  isSubmitting: boolean;
  isBusy: boolean;
  serverError: string | null;
  onTogglePasswordVisibility: () => void;
  onFormSubmit: FormEventHandler<HTMLFormElement>;
}

function ServerErrorAlert({ message }: { message: string | null }) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="alert"
      className="mb-4 w-full rounded-[8px] border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-[13px] font-medium text-destructive"
    >
      {message}
    </div>
  );
}

interface EmailFieldProps {
  registration: UseFormRegisterReturn;
  errorMessage?: string;
  disabled: boolean;
}

function EmailField({ registration, errorMessage, disabled }: EmailFieldProps) {
  const hasError = Boolean(errorMessage);

  return (
    <div className="flex w-full flex-col gap-1 pb-4">
      <label
        htmlFor={LOGIN_ELEMENT_IDS.EMAIL_INPUT}
        className="text-[14px] font-medium leading-[1.5] text-[#1c1c15]"
      >
        {LOGIN_COPY.EMAIL_LABEL}
      </label>
      <input
        id={LOGIN_ELEMENT_IDS.EMAIL_INPUT}
        type="email"
        autoComplete="email"
        maxLength={AUTH_VALIDATION.MAX_EMAIL_LENGTH}
        placeholder={LOGIN_COPY.EMAIL_PLACEHOLDER}
        aria-invalid={hasError}
        aria-describedby={hasError ? LOGIN_ELEMENT_IDS.EMAIL_ERROR : undefined}
        disabled={disabled}
        className={cn(
          "h-12 w-full rounded-[8px] bg-[#f7f3e8] px-3 text-[14px] font-normal leading-normal text-[#1c1c15] outline-none transition-shadow placeholder:text-[#737972] focus-visible:ring-2 focus-visible:ring-[#5e7563]/40 disabled:cursor-not-allowed disabled:opacity-60",
          hasError &&
            "ring-1 ring-destructive focus-visible:ring-destructive/40"
        )}
        {...registration}
      />
      {errorMessage ? (
        <p
          id={LOGIN_ELEMENT_IDS.EMAIL_ERROR}
          role="alert"
          className="text-[12px] text-destructive"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

interface PasswordFieldProps {
  registration: UseFormRegisterReturn;
  errorMessage?: string;
  isVisible: boolean;
  disabled: boolean;
  onToggleVisibility: () => void;
}

function PasswordField({
  registration,
  errorMessage,
  isVisible,
  disabled,
  onToggleVisibility,
}: PasswordFieldProps) {
  return (
    <div className="flex w-full flex-col gap-1 pb-2">
      <div className="flex w-full items-center justify-between gap-2">
        <label
          htmlFor={LOGIN_ELEMENT_IDS.PASSWORD_INPUT}
          className="text-[14px] font-medium leading-[1.5] text-[#1c1c15]"
        >
          {LOGIN_COPY.PASSWORD_LABEL}
        </label>
        <Link
          href={AUTH_ROUTES.FORGOT_PASSWORD}
          className="rounded-sm text-[13px] font-medium leading-[18px] text-[#465c4b] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]/40"
        >
          {LOGIN_COPY.FORGOT_PASSWORD}
        </Link>
      </div>

      <PasswordInput
        id={LOGIN_ELEMENT_IDS.PASSWORD_INPUT}
        errorId={LOGIN_ELEMENT_IDS.PASSWORD_ERROR}
        registration={registration}
        isVisible={isVisible}
        hasError={Boolean(errorMessage)}
        disabled={disabled}
        onToggleVisibility={onToggleVisibility}
      />

      {errorMessage ? (
        <p
          id={LOGIN_ELEMENT_IDS.PASSWORD_ERROR}
          role="alert"
          className="text-[12px] text-destructive"
        >
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}

function SubmitButton({
  isBusy,
  isSubmitting,
}: {
  isBusy: boolean;
  isSubmitting: boolean;
}) {
  return (
    <div className="w-full pt-4">
      <button
        type="submit"
        disabled={isBusy}
        aria-busy={isSubmitting}
        className="flex h-12 w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#5e7563] px-4 text-[14px] font-semibold leading-[20px] tracking-[0.14px] text-white transition-all duration-150 hover:bg-[#4e6353] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]/50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? LOGIN_COPY.SUBMITTING_CTA : LOGIN_COPY.SUBMIT_CTA}
      </button>
    </div>
  );
}

export function LoginCredentialsForm({
  register,
  fieldErrors,
  isPasswordVisible,
  isSubmitting,
  isBusy,
  serverError,
  onTogglePasswordVisibility,
  onFormSubmit,
}: LoginCredentialsFormProps) {
  return (
    <form
      noValidate
      onSubmit={onFormSubmit}
      className="flex w-full flex-col items-start"
    >
      <ServerErrorAlert message={serverError} />
      <EmailField
        registration={register("email")}
        errorMessage={fieldErrors.email?.message}
        disabled={isBusy}
      />
      <PasswordField
        registration={register("password")}
        errorMessage={fieldErrors.password?.message}
        isVisible={isPasswordVisible}
        disabled={isBusy}
        onToggleVisibility={onTogglePasswordVisibility}
      />
      <SubmitButton isBusy={isBusy} isSubmitting={isSubmitting} />
    </form>
  );
}
