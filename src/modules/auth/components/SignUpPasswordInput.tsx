"use client";

import { Eye, EyeOff } from "lucide-react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/shared/utils/cn";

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
        className="absolute right-2 top-1/2 flex h-[37px] w-[32px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#434843] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#465c4b]/40 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isVisible ? (
          <EyeOff
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[18px] shrink-0 sm:size-[20px]"
          />
        ) : (
          <Eye
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-[18px] shrink-0 opacity-85 sm:size-[20px]"
          />
        )}
      </button>
    </div>
  );
}
