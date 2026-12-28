import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SIGN_UP_MESSAGES, SIGN_UP_ROUTES } from "../sign-up-constants";
import { useSignUpForm } from "../hooks/useSignUpForm";

describe("useSignUpForm", () => {
  it("initializes with hidden password fields, idle state, and no server error", () => {
    const { result } = renderHook(() =>
      useSignUpForm({
        onSubmitSignUp: vi.fn(),
        onSocialAuth: vi.fn(),
        onSuccessRedirect: vi.fn(),
      })
    );

    expect(result.current.isPasswordVisible).toBe(false);
    expect(result.current.isConfirmPasswordVisible).toBe(false);
    expect(result.current.isSubmitting).toBe(false);
    expect(result.current.activeSocialProvider).toBeNull();
    expect(result.current.serverError).toBeNull();
  });

  it("toggles password and confirm-password visibility independently", () => {
    const { result } = renderHook(() =>
      useSignUpForm({
        onSubmitSignUp: vi.fn(),
        onSocialAuth: vi.fn(),
        onSuccessRedirect: vi.fn(),
      })
    );

    act(() => {
      result.current.togglePasswordVisibility();
    });
    expect(result.current.isPasswordVisible).toBe(true);
    expect(result.current.isConfirmPasswordVisible).toBe(false);

    act(() => {
      result.current.toggleConfirmPasswordVisibility();
    });
    expect(result.current.isPasswordVisible).toBe(true);
    expect(result.current.isConfirmPasswordVisible).toBe(true);
  });

  it("submits registration payload and redirects on success", async () => {
    const onSubmitSignUp = vi.fn().mockResolvedValue(undefined);
    const onSuccessRedirect = vi.fn();

    const { result } = renderHook(() =>
      useSignUpForm({
        onSubmitSignUp,
        onSocialAuth: vi.fn(),
        onSuccessRedirect,
      })
    );

    await act(async () => {
      await result.current.submitValidSignUp({
        fullName: "Amina Al-Mansoor",
        email: "amina@example.com",
        password: "securePassword123",
        confirmPassword: "securePassword123",
        acceptTerms: true,
      });
    });

    expect(onSubmitSignUp).toHaveBeenCalledWith({
      fullName: "Amina Al-Mansoor",
      email: "amina@example.com",
      password: "securePassword123",
    });
    expect(onSuccessRedirect).toHaveBeenCalledWith(SIGN_UP_ROUTES.AFTER_SIGN_UP);
    expect(result.current.serverError).toBeNull();
  });

  it("captures API failure message into serverError without redirecting", async () => {
    const onSubmitSignUp = vi
      .fn()
      .mockRejectedValue(new Error("An account with this email already exists."));
    const onSuccessRedirect = vi.fn();

    const { result } = renderHook(() =>
      useSignUpForm({
        onSubmitSignUp,
        onSocialAuth: vi.fn(),
        onSuccessRedirect,
      })
    );

    await act(async () => {
      await result.current.submitValidSignUp({
        fullName: "Amina Al-Mansoor",
        email: "amina@example.com",
        password: "securePassword123",
        confirmPassword: "securePassword123",
        acceptTerms: true,
      });
    });

    expect(result.current.serverError).toBe(
      "An account with this email already exists."
    );
    expect(onSuccessRedirect).not.toHaveBeenCalled();
  });

  it("falls back to generic error message for non-Error rejections", async () => {
    const onSubmitSignUp = vi.fn().mockRejectedValue("unexpected");

    const { result } = renderHook(() =>
      useSignUpForm({
        onSubmitSignUp,
        onSocialAuth: vi.fn(),
        onSuccessRedirect: vi.fn(),
      })
    );

    await act(async () => {
      await result.current.submitValidSignUp({
        fullName: "Amina Al-Mansoor",
        email: "amina@example.com",
        password: "securePassword123",
        confirmPassword: "securePassword123",
        acceptTerms: true,
      });
    });

    expect(result.current.serverError).toBe(SIGN_UP_MESSAGES.GENERIC_ERROR);
  });

  it("delegates Google and Apple social auth calls cleanly", async () => {
    const onSocialAuth = vi.fn().mockResolvedValue(undefined);

    const { result } = renderHook(() =>
      useSignUpForm({
        onSubmitSignUp: vi.fn(),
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
