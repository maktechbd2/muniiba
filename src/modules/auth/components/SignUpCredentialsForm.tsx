"use client";

import type { FormEventHandler } from "react";
import type {
  FieldErrors,
  UseFormRegister,
  UseFormRegisterReturn,
} from "react-hook-form";
import { cn } from "@/shared/utils/cn";
import {
  SIGN_UP_COPY,
  SIGN_UP_ELEMENT_IDS,
  SIGN_UP_VALIDATION,
} from "../sign-up-constants";
import type { SignUpFormValues } from "../sign-up-types";
import { SignUpPasswordInput } from "./SignUpPasswordInput";
import { SignUpTermsCheckbox } from "./SignUpTermsCheckbox";

interface SignUpTextFieldProps {
  id: string;
  errorId: string;
  label: string;
  type: "text" | "email";
  autoComplete: string;
  placeholder: string;
  maxLength: number;
  registration: UseFormRegisterReturn;
  error?: string;
  disabled: boolean;
}

function SignUpTextField({
  id,
  errorId,
  label,
  type,
  autoComplete,
  placeholder,
  maxLength,
  registration,
  error,
  disabled,
}: SignUpTextFieldProps) {
  return (
    <div className="flex w-full flex-col gap-1">
      <label
        htmlFor={id}
        className="text-[13px] font-medium leading-[18px] text-[#1c1c15]"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        disabled={disabled}
        className={cn(
          "h-12 w-full rounded-[8px] bg-[#f7f3e8] px-3 text-[14px] font-normal leading-normal text-[#1c1c15] outline-none transition-shadow placeholder:text-[#737972] focus-visible:ring-2 focus-visible:ring-[#465c4b]/40 disabled:cursor-not-allowed disabled:opacity-60",
          error && "ring-1 ring-destructive focus-visible:ring-destructive/40"
        )}
        {...registration}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-[12px] text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface SignUpPasswordFieldProps {
  id: string;
  errorId: string;
  label: string;
  placeholder: string;
  maxLength: number;
  showLabel: string;
  hideLabel: string;
  registration: UseFormRegisterReturn;
  isVisible: boolean;
  error?: string;
  disabled: boolean;
  onToggleVisibility: () => void;
}

function SignUpPasswordField({
  id,
  errorId,
  label,
  placeholder,
  maxLength,
  showLabel,
  hideLabel,
  registration,
  isVisible,
  error,
  disabled,
  onToggleVisibility,
}: SignUpPasswordFieldProps) {
  return (
    <div className="flex w-full flex-col gap-1">
      <label
        htmlFor={id}
        className="text-[13px] font-medium leading-[18px] text-[#1c1c15]"
      >
        {label}
      </label>
      <SignUpPasswordInput
        id={id}
        errorId={errorId}
        placeholder={placeholder}
        maxLength={maxLength}
        showLabel={showLabel}
        hideLabel={hideLabel}
        registration={registration}
        isVisible={isVisible}
        hasError={Boolean(error)}
        disabled={disabled}
        onToggleVisibility={onToggleVisibility}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-[12px] text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SignUpErrorBanner({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="w-full rounded-[8px] border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-[13px] font-medium text-destructive"
    >
      {message}
    </div>
  );
}

function SignUpSubmitButton({
  isBusy,
  isSubmitting,
}: {
  isBusy: boolean;
  isSubmitting: boolean;
}) {
  return (
    <div className="w-full pt-2">
      <button
        type="submit"
        disabled={isBusy}
        aria-busy={isSubmitting}
        className="flex h-12 w-full cursor-pointer items-center justify-center rounded-[8px] bg-[#465c4b] px-4 text-[14px] font-semibold leading-[20px] tracking-[0.14px] text-white shadow-[0px_1px_1px_rgba(0,0,0,0.05)] transition-all duration-150 hover:bg-[#3a4d3f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? SIGN_UP_COPY.SUBMITTING_CTA : SIGN_UP_COPY.SUBMIT_CTA}
      </button>
    </div>
  );
}

export interface SignUpCredentialsFormProps {
  register: UseFormRegister<SignUpFormValues>;
  fieldErrors: FieldErrors<SignUpFormValues>;
  isPasswordVisible: boolean;
  isConfirmPasswordVisible: boolean;
  isSubmitting: boolean;
  isBusy: boolean;
  serverError: string | null;
  onTogglePasswordVisibility: () => void;
  onToggleConfirmPasswordVisibility: () => void;
  onFormSubmit: FormEventHandler<HTMLFormElement>;
}

export function SignUpCredentialsForm({
  register,
  fieldErrors,
  isPasswordVisible,
  isConfirmPasswordVisible,
  isSubmitting,
  isBusy,
  serverError,
  onTogglePasswordVisibility,
  onToggleConfirmPasswordVisibility,
  onFormSubmit,
}: SignUpCredentialsFormProps) {
  return (
    <form
      noValidate
      onSubmit={onFormSubmit}
      className="flex w-full flex-col items-start gap-4"
    >
      <SignUpErrorBanner message={serverError} />

      <SignUpTextField
        id={SIGN_UP_ELEMENT_IDS.FULL_NAME_INPUT}
        errorId={SIGN_UP_ELEMENT_IDS.FULL_NAME_ERROR}
        label={SIGN_UP_COPY.FULL_NAME_LABEL}
        type="text"
        autoComplete="name"
        placeholder={SIGN_UP_COPY.FULL_NAME_PLACEHOLDER}
        maxLength={SIGN_UP_VALIDATION.MAX_FULL_NAME_LENGTH}
        registration={register("fullName")}
        error={fieldErrors.fullName?.message}
        disabled={isBusy}
      />

      <SignUpTextField
        id={SIGN_UP_ELEMENT_IDS.EMAIL_INPUT}
        errorId={SIGN_UP_ELEMENT_IDS.EMAIL_ERROR}
        label={SIGN_UP_COPY.EMAIL_LABEL}
        type="email"
        autoComplete="email"
        placeholder={SIGN_UP_COPY.EMAIL_PLACEHOLDER}
        maxLength={SIGN_UP_VALIDATION.MAX_EMAIL_LENGTH}
        registration={register("email")}
        error={fieldErrors.email?.message}
        disabled={isBusy}
      />

      <SignUpPasswordField
        id={SIGN_UP_ELEMENT_IDS.PASSWORD_INPUT}
        errorId={SIGN_UP_ELEMENT_IDS.PASSWORD_ERROR}
        label={SIGN_UP_COPY.PASSWORD_LABEL}
        placeholder={SIGN_UP_COPY.PASSWORD_PLACEHOLDER}
        maxLength={SIGN_UP_VALIDATION.MAX_PASSWORD_LENGTH}
        showLabel={SIGN_UP_COPY.SHOW_PASSWORD_LABEL}
        hideLabel={SIGN_UP_COPY.HIDE_PASSWORD_LABEL}
        registration={register("password")}
        isVisible={isPasswordVisible}
        error={fieldErrors.password?.message}
        disabled={isBusy}
        onToggleVisibility={onTogglePasswordVisibility}
      />

      <SignUpPasswordField
        id={SIGN_UP_ELEMENT_IDS.CONFIRM_PASSWORD_INPUT}
        errorId={SIGN_UP_ELEMENT_IDS.CONFIRM_PASSWORD_ERROR}
        label={SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL}
        placeholder={SIGN_UP_COPY.CONFIRM_PASSWORD_PLACEHOLDER}
        maxLength={SIGN_UP_VALIDATION.MAX_PASSWORD_LENGTH}
        showLabel={SIGN_UP_COPY.SHOW_CONFIRM_PASSWORD_LABEL}
        hideLabel={SIGN_UP_COPY.HIDE_CONFIRM_PASSWORD_LABEL}
        registration={register("confirmPassword")}
        isVisible={isConfirmPasswordVisible}
        error={fieldErrors.confirmPassword?.message}
        disabled={isBusy}
        onToggleVisibility={onToggleConfirmPasswordVisibility}
      />

      <SignUpTermsCheckbox
        registration={register("acceptTerms")}
        error={fieldErrors.acceptTerms?.message}
        disabled={isBusy}
      />

      <SignUpSubmitButton isBusy={isBusy} isSubmitting={isSubmitting} />
    </form>
  );
}
