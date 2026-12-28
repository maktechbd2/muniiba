import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AUTH_ROUTES, LOGIN_MESSAGES } from "../constants";
import { useLoginForm } from "../hooks/useLoginForm";

describe("useLoginForm", () => {
  it("initializes with hidden password, idle state, and no server error", () => {
    const { result } = renderHook(() =>
      useLoginForm({
        onSubmitCredentials: vi.fn(),
        onSocialAuth: vi.fn(),
        onSuccessRedirect: vi.fn(),
      })
    );

    expect(result.current.isPasswordVisible).toBe(false);
    expect(result.current.isSubmitting).toBe(false);
    expect(result.current.activeSocialProvider).toBeNull();
    expect(result.current.serverError).toBeNull();
  });

  it("toggles password visibility deterministically", () => {
    const { result } = renderHook(() =>
      useLoginForm({
        onSubmitCredentials: vi.fn(),
        onSocialAuth: vi.fn(),
        onSuccessRedirect: vi.fn(),
      })
    );

    act(() => {
      result.current.togglePasswordVisibility();
    });
    expect(result.current.isPasswordVisible).toBe(true);

    act(() => {
      result.current.togglePasswordVisibility();
    });
    expect(result.current.isPasswordVisible).toBe(false);
  });

  it("submits credentials and redirects to default post-login route on success", async () => {
    const onSubmitCredentials = vi.fn().mockResolvedValue(undefined);
    const onSuccessRedirect = vi.fn();

    const { result } = renderHook(() =>
      useLoginForm({
        onSubmitCredentials,
        onSocialAuth: vi.fn(),
        onSuccessRedirect,
      })
    );

    await act(async () => {
      await result.current.submitValidCredentials({
        email: "buyer@muniiba.com",
        password: "securePassword123",
      });
    });

    expect(onSubmitCredentials).toHaveBeenCalledWith({
      email: "buyer@muniiba.com",
      password: "securePassword123",
    });
    expect(onSuccessRedirect).toHaveBeenCalledWith(AUTH_ROUTES.AFTER_LOGIN);
    expect(result.current.serverError).toBeNull();
  });

  it("captures API failure into serverError without crashing", async () => {
    const onSubmitCredentials = vi
      .fn()
      .mockRejectedValue(new Error("Invalid email or password."));
    const onSuccessRedirect = vi.fn();

    const { result } = renderHook(() =>
      useLoginForm({
        onSubmitCredentials,
        onSocialAuth: vi.fn(),
        onSuccessRedirect,
      })
    );

    await act(async () => {
      await result.current.submitValidCredentials({
        email: "buyer@muniiba.com",
        password: "wrongPassword",
      });
    });

    expect(result.current.serverError).toBe("Invalid email or password.");
    expect(onSuccessRedirect).not.toHaveBeenCalled();
  });

  it("falls back to generic error message when rejection is not an Error instance", async () => {
    const onSubmitCredentials = vi.fn().mockRejectedValue("unexpected");

    const { result } = renderHook(() =>
      useLoginForm({
        onSubmitCredentials,
        onSocialAuth: vi.fn(),
        onSuccessRedirect: vi.fn(),
      })
    );

    await act(async () => {
      await result.current.submitValidCredentials({
        email: "buyer@muniiba.com",
        password: "wrongPassword",
      });
    });

    expect(result.current.serverError).toBe(LOGIN_MESSAGES.GENERIC_ERROR);
  });

  it("delegates Google and Apple social login actions to onSocialAuth", async () => {
    const onSocialAuth = vi.fn().mockResolvedValue(undefined);

    const { result } = renderHook(() =>
      useLoginForm({
        onSubmitCredentials: vi.fn(),
        onSocialAuth,
        onSuccessRedirect: vi.fn(),
      })
    );

    await act(async () => {
      await result.current.handleSocialAuth("google");
    });
    expect(onSocialAuth).toHaveBeenCalledWith("google");

    await act(async () => {
      await result.current.handleSocialAuth("apple");
    });
    expect(onSocialAuth).toHaveBeenCalledWith("apple");
    expect(result.current.activeSocialProvider).toBeNull();
  });
});
