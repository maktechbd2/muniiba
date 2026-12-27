"use client";

import * as React from "react";
import { cn } from "@/shared/utils/cn";

export const BD_PHONE_REGEX = /^(?:\+?880|0)1[3-9]\d{8}$/;

export function normalizeBdPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("880") && digits.length === 13) {
    return `+${digits}`;
  }
  if (digits.startsWith("01") && digits.length === 11) {
    return `+88${digits}`;
  }
  if (digits.startsWith("1") && digits.length === 10) {
    return `+880${digits}`;
  }
  return raw.trim();
}

export interface PhoneInputProps
  extends Omit<React.ComponentProps<"input">, "type"> {
  error?: boolean;
}

export const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  function PhoneInput({ className, error, ...props }, ref) {
    return (
      <div
        className={cn(
          "flex h-9 items-center overflow-hidden rounded-lg border border-input bg-background text-sm focus-within:ring-2 focus-within:ring-ring/50",
          error && "border-destructive",
          className
        )}
      >
        <span className="select-none border-r border-input bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
          +880
        </span>
        <input
          ref={ref}
          type="tel"
          inputMode="numeric"
          placeholder="1XXXXXXXXX"
          className="h-full w-full bg-transparent px-2.5 outline-none placeholder:text-muted-foreground"
          {...props}
        />
      </div>
    );
  }
);
