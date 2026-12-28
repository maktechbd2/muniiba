import { publicEnv } from "@/core/config/env";
import { requestWithSchema } from "@/core/http/client-http";
import { API_PATHS } from "@/core/http/paths";
import { LOGIN_MESSAGES } from "./constants";
import { loginApiResponseSchema } from "./dto";
import type {
  AuthenticatedUserDto,
  LoginFormValues,
  SocialAuthProvider,
} from "./types";

async function syncBffSession(user: AuthenticatedUserDto): Promise<void> {
  const response = await fetch(API_PATHS.auth.bffSession, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
    credentials: "same-origin",
  });

  if (!response.ok) {
    throw new Error(LOGIN_MESSAGES.SESSION_SYNC_FAILED);
  }
}

export async function loginWithCredentials(
  credentials: LoginFormValues
): Promise<AuthenticatedUserDto> {
  const response = await requestWithSchema(
    {
      method: "POST",
      url: API_PATHS.auth.login,
      data: credentials,
    },
    loginApiResponseSchema
  );

  await syncBffSession(response.user);
  return response.user;
}

export function buildSocialAuthUrl(provider: SocialAuthProvider): string {
  return `${publicEnv.NEXT_PUBLIC_API_URL}/auth/oauth/${encodeURIComponent(provider)}`;
}
