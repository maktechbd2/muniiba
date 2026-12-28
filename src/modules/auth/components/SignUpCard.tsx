"use client";

import type { FormEventHandler } from "react";
import Link from "next/link";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { FRAUNCES_FONT_VARIATION_SETTINGS } from "../constants";
import {
  SIGN_UP_COPY,
  SIGN_UP_ELEMENT_IDS,
  SIGN_UP_ROUTES,
} from "../sign-up-constants";
import type { SignUpFormValues } from "../sign-up-types";
import type { SocialAuthProvider } from "../types";
import { AuthDivider } from "./AuthDivider";
import { BackToHomeLink } from "./BackToHomeLink";
import { BrandLogo } from "./BrandLogo";
import { SignUpCredentialsForm } from "./SignUpCredentialsForm";
import { SocialAuthButtons } from "./SocialAuthButtons";

export interface SignUpCardProps {
  register: UseFormRegister<SignUpFormValues>;
  fieldErrors: FieldErrors<SignUpFormValues>;
  isPasswordVisible: boolean;
  isConfirmPasswordVisible: boolean;
  isSubmitting: boolean;
  activeSocialProvider: SocialAuthProvider | null;
  serverError: string | null;
  onTogglePasswordVisibility: () => void;
  onToggleConfirmPasswordVisibility: () => void;
  onFormSubmit: FormEventHandler<HTMLFormElement>;
  onSocialAuth: (provider: SocialAuthProvider) => void;
}

function SignUpCardHeader() {
  return (
    <header className="flex w-full flex-col items-center gap-4 text-center">
      <BrandLogo />
      <div className="flex w-full flex-col items-center gap-1">
        <h1
          id={SIGN_UP_ELEMENT_IDS.HEADING}
          style={{ fontVariationSettings: FRAUNCES_FONT_VARIATION_SETTINGS }}
          className="font-[family-name:var(--font-fraunces)] text-[26px] font-semibold leading-normal text-[#1c1c15] sm:text-[28px]"
        >
          {SIGN_UP_COPY.HEADING}
        </h1>
        <p className="text-[15px] font-normal leading-normal text-[#434843] sm:text-[16px]">
          {SIGN_UP_COPY.SUBTITLE}
        </p>
      </div>
    </header>
  );
}

function SignUpCardFooter() {
  return (
    <footer className="flex w-full flex-wrap items-baseline justify-center gap-1 pt-2 text-center text-[13px] leading-[18px]">
      <span className="font-normal text-[#434843]">
        {SIGN_UP_COPY.HAVE_ACCOUNT_PROMPT}
      </span>
      <Link
        href={SIGN_UP_ROUTES.LOGIN}
        className="rounded-sm font-medium text-[#465c4b] underline decoration-1 [text-decoration-skip-ink:none] [text-underline-position:from-font] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/40"
      >
        {SIGN_UP_COPY.LOG_IN_LINK}
      </Link>
    </footer>
  );
}

export function SignUpCard({
  register,
  fieldErrors,
  isPasswordVisible,
  isConfirmPasswordVisible,
  isSubmitting,
  activeSocialProvider,
  serverError,
  onTogglePasswordVisibility,
  onToggleConfirmPasswordVisibility,
  onFormSubmit,
  onSocialAuth,
}: SignUpCardProps) {
  const isBusy = isSubmitting || activeSocialProvider !== null;

  return (
    <section
      aria-labelledby={SIGN_UP_ELEMENT_IDS.HEADING}
      className="flex w-full max-w-[440px] flex-col gap-6 rounded-[12px] bg-white p-5 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.10),0px_8px_10px_-6px_rgba(0,0,0,0.10)] animate-in fade-in-0 slide-in-from-bottom-2 duration-300 sm:p-8"
    >
      <SignUpCardHeader />
      <SocialAuthButtons
        disabled={isSubmitting}
        activeProvider={activeSocialProvider}
        onSelectProvider={onSocialAuth}
      />
      <AuthDivider />
      <SignUpCredentialsForm
        register={register}
        fieldErrors={fieldErrors}
        isPasswordVisible={isPasswordVisible}
        isConfirmPasswordVisible={isConfirmPasswordVisible}
        isSubmitting={isSubmitting}
        isBusy={isBusy}
        serverError={serverError}
        onTogglePasswordVisibility={onTogglePasswordVisibility}
        onToggleConfirmPasswordVisibility={onToggleConfirmPasswordVisibility}
        onFormSubmit={onFormSubmit}
      />
      <SignUpCardFooter />
      <BackToHomeLink />
    </section>
  );
}
