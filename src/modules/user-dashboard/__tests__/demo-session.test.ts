import { afterEach, describe, expect, it, vi } from "vitest";
import { DEMO_CREDENTIALS, DEMO_SESSION_USER } from "../constants";
import {
  endSession,
  isDemoCredentials,
  isDemoLoginEnabled,
  startDemoSession,
} from "../demo-session";

function mockFetch(ok: boolean) {
  const fetchMock = vi.fn().mockResolvedValue({ ok });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("demo session", () => {
  it("is on by default and can be switched off", () => {
    expect(isDemoLoginEnabled(undefined)).toBe(true);
    expect(isDemoLoginEnabled("true")).toBe(true);
    expect(isDemoLoginEnabled("false")).toBe(false);
  });

  it("matches only the demo credentials", () => {
    expect(isDemoCredentials(DEMO_CREDENTIALS)).toBe(true);
    expect(
      isDemoCredentials({ ...DEMO_CREDENTIALS, password: "wrong-password" })
    ).toBe(false);
  });

  it("opens a customer-only session", async () => {
    const fetchMock = mockFetch(true);
    await expect(startDemoSession()).resolves.toEqual(DEMO_SESSION_USER);
    expect(DEMO_SESSION_USER.role).toBe("CUSTOMER");
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/session",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify(DEMO_SESSION_USER),
      })
    );
  });

  it("ends the session and reports failures", async () => {
    const fetchMock = mockFetch(true);
    await endSession();
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/auth/session",
      expect.objectContaining({ method: "DELETE" })
    );

    mockFetch(false);
    await expect(startDemoSession()).rejects.toThrow();
    await expect(endSession()).rejects.toThrow();
  });
});
