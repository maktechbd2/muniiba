"use client";

import Image from "next/image";
import { SOCIAL_PROVIDERS } from "../constants";
import type { SocialAuthProvider } from "../types";

export interface SocialAuthButtonsProps {
  disabled: boolean;
  activeProvider: SocialAuthProvider | null;
  onSelectProvider: (provider: SocialAuthProvider) => void;
}

export function SocialAuthButtons({
  disabled,
  activeProvider,
  onSelectProvider,
}: SocialAuthButtonsProps) {
  return (
    <div className="flex w-full flex-col gap-2 pt-2">
      {SOCIAL_PROVIDERS.map((provider) => {
        const isLoading = activeProvider === provider.id;

        return (
          <button
            key={provider.id}
            type="button"
            disabled={disabled || activeProvider !== null}
            aria-busy={isLoading}
            onClick={() => onSelectProvider(provider.id)}
            className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#f7f3e8] px-4 text-[14px] font-medium leading-[1.5] text-[#1c1c15] transition-all duration-150 hover:bg-[#efe9da] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Image
              src={provider.icon.SRC}
              alt=""
              width={provider.icon.WIDTH}
              height={provider.icon.HEIGHT}
              unoptimized
              aria-hidden="true"
              className="shrink-0"
            />
            <span>{provider.label}</span>
          </button>
        );
      })}
    </div>
  );
}
