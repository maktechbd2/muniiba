"use client";

import Link from "next/link";
import type { UseFormRegisterReturn } from "react-hook-form";
import {
  SIGN_UP_COPY,
  SIGN_UP_ELEMENT_IDS,
  SIGN_UP_ROUTES,
} from "../sign-up-constants";

export interface SignUpTermsCheckboxProps {
  registration: UseFormRegisterReturn;
  error?: string;
  disabled: boolean;
}

export function SignUpTermsCheckbox({
  registration,
  error,
  disabled,
}: SignUpTermsCheckboxProps) {
  return (
    <div className="flex w-full flex-col gap-1 pt-1">
      <label
        htmlFor={SIGN_UP_ELEMENT_IDS.ACCEPT_TERMS_INPUT}
        className="flex w-full cursor-pointer items-start gap-2"
      >
        <span className="flex h-[20px] w-[18px] shrink-0 items-start pt-[2px]">
          <input
            id={SIGN_UP_ELEMENT_IDS.ACCEPT_TERMS_INPUT}
            type="checkbox"
            aria-invalid={Boolean(error)}
            aria-describedby={
              error ? SIGN_UP_ELEMENT_IDS.ACCEPT_TERMS_ERROR : undefined
            }
            disabled={disabled}
            className="size-[18px] cursor-pointer rounded-[2.5px] border border-[#767676] bg-white accent-[#465c4b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/40 disabled:cursor-not-allowed disabled:opacity-60"
            {...registration}
          />
        </span>
        <span className="text-[13px] font-normal leading-[18px] text-[#434843]">
          {SIGN_UP_COPY.TERMS_PREFIX}
          <Link
            href={SIGN_UP_ROUTES.TERMS}
            className="rounded-sm font-medium text-[#465c4b] underline decoration-1 [text-decoration-skip-ink:none] [text-underline-position:from-font] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/40"
          >
            {SIGN_UP_COPY.TERMS_LINK}
          </Link>
          {SIGN_UP_COPY.TERMS_CONNECTOR}
          <Link
            href={SIGN_UP_ROUTES.PRIVACY}
            className="rounded-sm font-medium text-[#465c4b] underline decoration-1 [text-decoration-skip-ink:none] [text-underline-position:from-font] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/40"
          >
            {SIGN_UP_COPY.PRIVACY_LINK}
          </Link>
          {SIGN_UP_COPY.TERMS_SUFFIX}
        </span>
      </label>

      {error ? (
        <p
          id={SIGN_UP_ELEMENT_IDS.ACCEPT_TERMS_ERROR}
          role="alert"
          className="text-[12px] text-destructive"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
