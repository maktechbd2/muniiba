"use client";

import { z } from "zod";
import { API_PATHS } from "@/core/http/paths";
import { useAuthStore } from "./auth-store";
import { ROLES } from "./rbac";

const sessionUserSchema = z.object({
  userId: z.string().min(1),
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(ROLES),
});

const sessionResponseSchema = z.object({
  authenticated: z.boolean(),
  user: sessionUserSchema.nullable(),
});

/** Reads the httpOnly session cookie through the BFF and updates the auth store. */
export async function hydrateBrowserSession(): Promise<void> {
  const { setUser, clearUser } = useAuthStore.getState();

  try {
    const response = await fetch(API_PATHS.auth.bffSession, {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
    });

    if (!response.ok) {
      clearUser();
      return;
    }

    const parsed = sessionResponseSchema.safeParse(await response.json());
    if (parsed.success && parsed.data.user) {
      setUser(parsed.data.user);
      return;
    }

    clearUser();
  } catch {
    clearUser();
  }
}
