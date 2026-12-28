import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  AUTH_ROUTES,
  AUTH_VALIDATION,
  LOGIN_COPY,
  LOGIN_ELEMENT_IDS,
  LOGIN_MESSAGES,
} from "../constants";
import { loginFormSchema, resolveSafeRedirectPath } from "../dto";
import { LoginScreen } from "../components/LoginScreen";

describe("login security & input validation hardening", () => {
  it("rejects passwords exceeding the maximum safe length", () => {
    const oversizedPassword = "a".repeat(AUTH_VALIDATION.MAX_PASSWORD_LENGTH + 1);
    const result = loginFormSchema.safeParse({
      email: "user@example.com",
      password: oversizedPassword,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe(
        LOGIN_MESSAGES.PASSWORD_TOO_LONG
      );
    }
  });

  it("blocks open-redirect URLs and preserves safe internal relative paths", () => {
    expect(resolveSafeRedirectPath("/account")).toBe("/account");
    expect(resolveSafeRedirectPath("/checkout?step=2")).toBe("/checkout?step=2");
    expect(resolveSafeRedirectPath("https://evil.example/phish")).toBe(
      AUTH_ROUTES.AFTER_LOGIN
    );
    expect(resolveSafeRedirectPath("//evil.example/phish")).toBe(
      AUTH_ROUTES.AFTER_LOGIN
    );
    expect(resolveSafeRedirectPath("javascript:alert(1)")).toBe(
      AUTH_ROUTES.AFTER_LOGIN
    );
    expect(resolveSafeRedirectPath("   ")).toBe(AUTH_ROUTES.AFTER_LOGIN);
    expect(resolveSafeRedirectPath(undefined)).toBe(AUTH_ROUTES.AFTER_LOGIN);
  });
});

describe("LoginScreen WCAG 2.1 AA error association & input constraints", () => {
  it("wires aria-describedby on invalid email and password inputs to their alert messages", async () => {
    render(
      <LoginScreen
        onSubmitCredentials={vi.fn()}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    const emailInput = screen.getByLabelText(LOGIN_COPY.EMAIL_LABEL);
    const passwordInput = screen.getByLabelText(LOGIN_COPY.PASSWORD_LABEL);

    expect(emailInput).toHaveAttribute(
      "maxlength",
      String(AUTH_VALIDATION.MAX_EMAIL_LENGTH)
    );
    expect(passwordInput).toHaveAttribute(
      "maxlength",
      String(AUTH_VALIDATION.MAX_PASSWORD_LENGTH)
    );
    expect(emailInput).not.toHaveAttribute("aria-describedby");
    expect(passwordInput).not.toHaveAttribute("aria-describedby");

    fireEvent.click(screen.getByRole("button", { name: LOGIN_COPY.SUBMIT_CTA }));

    await waitFor(() => {
      expect(emailInput).toHaveAttribute(
        "aria-describedby",
        LOGIN_ELEMENT_IDS.EMAIL_ERROR
      );
      expect(passwordInput).toHaveAttribute(
        "aria-describedby",
        LOGIN_ELEMENT_IDS.PASSWORD_ERROR
      );
    });

    expect(document.getElementById(LOGIN_ELEMENT_IDS.EMAIL_ERROR)).toHaveTextContent(
      LOGIN_MESSAGES.EMAIL_REQUIRED
    );
    expect(
      document.getElementById(LOGIN_ELEMENT_IDS.PASSWORD_ERROR)
    ).toHaveTextContent(LOGIN_MESSAGES.PASSWORD_REQUIRED);
  });

  it("sanitizes unsafe redirectAfterLogin targets before invoking onSuccessRedirect", async () => {
    const onSubmitCredentials = vi.fn().mockResolvedValue(undefined);
    const onSuccessRedirect = vi.fn();

    render(
      <LoginScreen
        onSubmitCredentials={onSubmitCredentials}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={onSuccessRedirect}
        redirectAfterLogin="https://evil.example/steal"
      />
    );

    fireEvent.change(screen.getByLabelText(LOGIN_COPY.EMAIL_LABEL), {
      target: { value: "customer@labiso.com" },
    });
    fireEvent.change(screen.getByLabelText(LOGIN_COPY.PASSWORD_LABEL), {
      target: { value: "ValidPass123" },
    });
    fireEvent.click(screen.getByRole("button", { name: LOGIN_COPY.SUBMIT_CTA }));

    await waitFor(() => {
      expect(onSuccessRedirect).toHaveBeenCalledWith(AUTH_ROUTES.AFTER_LOGIN);
    });
  });
});
