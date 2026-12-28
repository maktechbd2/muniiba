"use client";

import type { FormEventHandler } from "react";
import Link from "next/link";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import {
  AUTH_ROUTES,
  FRAUNCES_FONT_VARIATION_SETTINGS,
  LOGIN_COPY,
  LOGIN_ELEMENT_IDS,
} from "../constants";
import type { LoginFormValues, SocialAuthProvider } from "../types";
import { AuthDivider } from "./AuthDivider";
import { BackToHomeLink } from "./BackToHomeLink";
import { BrandLogo } from "./BrandLogo";
import { LoginCredentialsForm } from "./LoginCredentialsForm";
import { SocialAuthButtons } from "./SocialAuthButtons";

export interface LoginCardProps {
  register: UseFormRegister<LoginFormValues>;
  fieldErrors: FieldErrors<LoginFormValues>;
  isPasswordVisible: boolean;
  isSubmitting: boolean;
  activeSocialProvider: SocialAuthProvider | null;
  serverError: string | null;
  onTogglePasswordVisibility: () => void;
  onFormSubmit: FormEventHandler<HTMLFormElement>;
  onSocialAuth: (provider: SocialAuthProvider) => void;
}

function LoginCardHeader() {
  return (
    <header className="flex w-full flex-col items-center gap-4 text-center">
      <BrandLogo />
      <div className="flex w-full flex-col items-center gap-1">
        <h1
          id={LOGIN_ELEMENT_IDS.HEADING}
          style={{ fontVariationSettings: FRAUNCES_FONT_VARIATION_SETTINGS }}
          className="font-[family-name:var(--font-fraunces)] text-[26px] font-semibold leading-normal text-[#1c1c15] sm:text-[28px]"
        >
          {LOGIN_COPY.HEADING}
        </h1>
        <p className="text-[15px] font-normal leading-normal text-[#434843] sm:text-[16px]">
          {LOGIN_COPY.SUBTITLE}
        </p>
      </div>
    </header>
  );
}

function LoginCardFooter() {
  return (
    <footer className="flex w-full flex-wrap items-baseline justify-center gap-1 pt-2 text-center">
      <span className="text-[14px] font-normal leading-[20px] text-[#434843]">
        {LOGIN_COPY.NO_ACCOUNT_PROMPT}
      </span>
      <Link
        href={AUTH_ROUTES.REGISTER}
        className="rounded-sm text-[13px] font-medium leading-[18px] text-[#465c4b] transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]/40"
      >
        {LOGIN_COPY.SIGN_UP}
      </Link>
    </footer>
  );
}

export function LoginCard({
  register,
  fieldErrors,
  isPasswordVisible,
  isSubmitting,
  activeSocialProvider,
  serverError,
  onTogglePasswordVisibility,
  onFormSubmit,
  onSocialAuth,
}: LoginCardProps) {
  const isBusy = isSubmitting || activeSocialProvider !== null;

  return (
    <section
      aria-labelledby={LOGIN_ELEMENT_IDS.HEADING}
      className="flex w-full max-w-[440px] flex-col gap-6 rounded-[12px] bg-white p-5 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.10),0px_8px_10px_-6px_rgba(0,0,0,0.10)] animate-in fade-in-0 slide-in-from-bottom-2 duration-300 sm:p-8"
    >
      <LoginCardHeader />
      <SocialAuthButtons
        disabled={isSubmitting}
        activeProvider={activeSocialProvider}
        onSelectProvider={onSocialAuth}
      />
      <AuthDivider />
      <LoginCredentialsForm
        register={register}
        fieldErrors={fieldErrors}
        isPasswordVisible={isPasswordVisible}
        isSubmitting={isSubmitting}
        isBusy={isBusy}
        serverError={serverError}
        onTogglePasswordVisibility={onTogglePasswordVisibility}
        onFormSubmit={onFormSubmit}
      />
      <LoginCardFooter />
      <BackToHomeLink />
    </section>
  );
}
