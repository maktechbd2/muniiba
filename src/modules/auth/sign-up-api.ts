import { requestWithSchema } from "@/core/http/client-http";
import { API_PATHS } from "@/core/http/paths";
import { loginApiResponseSchema } from "./dto";
import type { RegisterCredentialsPayload } from "./sign-up-types";
import type { AuthenticatedUserDto } from "./types";

async function establishBrowserSession(
  user: AuthenticatedUserDto
): Promise<void> {
  const response = await fetch(API_PATHS.auth.bffSession, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
    credentials: "same-origin",
  });

  if (!response.ok) {
    throw new Error("Failed to establish browser session.");
  }
}

export async function registerWithCredentials(
  payload: RegisterCredentialsPayload
): Promise<AuthenticatedUserDto> {
  const response = await requestWithSchema(
    {
      method: "POST",
      url: API_PATHS.auth.register,
      data: {
        name: payload.fullName,
        email: payload.email,
        password: payload.password,
      },
    },
    loginApiResponseSchema
  );

  await establishBrowserSession(response.user);
  return response.user;
}
