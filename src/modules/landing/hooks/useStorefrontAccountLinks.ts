"use client";

import { useAuthStore } from "@/core/auth/auth-store";
import { LANDING_ROUTES } from "../constants";

export interface StorefrontAccountLinks {
  readonly isAuthenticated: boolean;
  readonly sellHref: string;
  readonly wishlistHref: string;
  readonly accountHref: string;
  readonly messagesHref: string;
  readonly loginForMessagesHref: string;
}

export function useStorefrontAccountLinks(): StorefrontAccountLinks {
  const status = useAuthStore((state) => state.status);
  const isAuthenticated = status === "authenticated";

  return {
    isAuthenticated,
    sellHref: isAuthenticated
      ? LANDING_ROUTES.ADD_LISTING
      : LANDING_ROUTES.SELL,
    wishlistHref: isAuthenticated
      ? LANDING_ROUTES.LIKES
      : LANDING_ROUTES.WISHLIST,
    accountHref: LANDING_ROUTES.ACCOUNT,
    messagesHref: LANDING_ROUTES.MESSAGES,
    loginForMessagesHref: `${LANDING_ROUTES.LOGIN}?next=${encodeURIComponent(
      LANDING_ROUTES.MESSAGES
    )}`,
  };
}
