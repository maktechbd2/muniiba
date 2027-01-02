import { afterEach, describe, expect, it, vi } from "vitest";
import { useAuthStore } from "../auth-store";
import { hydrateBrowserSession } from "../session-client";

const SESSION_USER = {
  userId: "demo-user",
  email: "demo@labiso.com",
  name: "Atik Adnan",
  role: "CUSTOMER",
} as const;

afterEach(() => {
  vi.unstubAllGlobals();
  useAuthStore.getState().clearUser();
});

describe("hydrateBrowserSession", () => {
  it("sets the user when the session cookie is valid", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ authenticated: true, user: SESSION_USER }),
      })
    );

    await hydrateBrowserSession();

    expect(useAuthStore.getState().status).toBe("authenticated");
    expect(useAuthStore.getState().user).toEqual(SESSION_USER);
  });

  it("clears the user when the session is missing", async () => {
    useAuthStore.getState().setUser(SESSION_USER);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ authenticated: false, user: null }),
      })
    );

    await hydrateBrowserSession();

    expect(useAuthStore.getState().status).toBe("unauthenticated");
    expect(useAuthStore.getState().user).toBeNull();
  });
});
