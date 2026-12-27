"use client";

import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/shared/utils/cn";
import { AUTH_ASSETS } from "../constants";

export interface SignUpPasswordInputProps {
  id: string;
  errorId?: string;
  placeholder: string;
  maxLength: number;
  showLabel: string;
  hideLabel: string;
  registration: UseFormRegisterReturn;
  isVisible: boolean;
  hasError: boolean;
  disabled: boolean;
  onToggleVisibility: () => void;
}

export function SignUpPasswordInput({
  id,
  errorId,
  placeholder,
  maxLength,
  showLabel,
  hideLabel,
  registration,
  isVisible,
  hasError,
  disabled,
  onToggleVisibility,
}: SignUpPasswordInputProps) {
  const toggleLabel = isVisible ? hideLabel : showLabel;

  return (
    <div className="relative flex w-full items-center">
      <input
        id={id}
        type={isVisible ? "text" : "password"}
        autoComplete="new-password"
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
        disabled={disabled}
        className={cn(
          "h-12 w-full rounded-[8px] bg-[#f7f3e8] pl-3 pr-11 text-[14px] font-normal leading-normal text-[#1c1c15] outline-none transition-shadow placeholder:text-[#737972] focus-visible:ring-2 focus-visible:ring-[#465c4b]/40 disabled:cursor-not-allowed disabled:opacity-60",
          hasError && "ring-1 ring-destructive focus-visible:ring-destructive/40"
        )}
        {...registration}
      />
      <button
        type="button"
        aria-label={toggleLabel}
        aria-pressed={isVisible}
        disabled={disabled}
        onClick={onToggleVisibility}
        className="absolute right-2 top-1/2 flex h-[37px] w-[32px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-md transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/40 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Image
          src={AUTH_ASSETS.EYE_ICON.SRC}
          alt=""
          width={AUTH_ASSETS.EYE_ICON.WIDTH}
          height={AUTH_ASSETS.EYE_ICON.HEIGHT}
          unoptimized
          aria-hidden="true"
          className={cn(
            "shrink-0 transition-opacity",
            isVisible ? "opacity-100" : "opacity-80"
          )}
        />
      </button>
    </div>
  );
}
