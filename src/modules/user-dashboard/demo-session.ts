import type { AuthUser } from "@/core/auth/auth-store";
import { API_PATHS } from "@/core/http/paths";
import type { LoginFormValues } from "@/modules/auth/types";
import {
  DEMO_CREDENTIALS,
  DEMO_LOGIN_COPY,
  DEMO_LOGIN_DISABLED_VALUE,
  DEMO_SESSION_USER,
  SHELL_COPY,
} from "./constants";
import { resolvePostLoginPath } from "./utils";

export function isDemoLoginEnabled(flag: string | undefined): boolean {
  return flag !== DEMO_LOGIN_DISABLED_VALUE;
}

export function isDemoCredentials({ email, password }: LoginFormValues) {
  return (
    email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password
  );
}

async function requestSession(
  init: RequestInit,
  errorMessage: string
): Promise<void> {
  const response = await fetch(API_PATHS.auth.bffSession, {
    ...init,
    credentials: "same-origin",
  });
  if (!response.ok) {
    throw new Error(errorMessage);
  }
}

export async function startDemoSession(): Promise<AuthUser> {
  await requestSession(
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEMO_SESSION_USER),
    },
    DEMO_LOGIN_COPY.ERROR
  );
  return DEMO_SESSION_USER;
}

export function endSession(): Promise<void> {
  return requestSession({ method: "DELETE" }, SHELL_COPY.LOGOUT_ERROR);
}

export function readPostLoginPath(): string {
  return resolvePostLoginPath(window.location.search);
}

/** Full navigation so the proxy re-checks the session cookie. */
export function navigateBrowserTo(path: string): void {
  window.location.assign(path);
}
