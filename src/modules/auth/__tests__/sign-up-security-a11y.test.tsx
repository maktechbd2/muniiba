import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  SIGN_UP_COPY,
  SIGN_UP_ELEMENT_IDS,
  SIGN_UP_MESSAGES,
  SIGN_UP_ROUTES,
  SIGN_UP_VALIDATION,
} from "../sign-up-constants";
import {
  resolveSafeSignUpRedirect,
  sanitizeFullName,
  signUpFormSchema,
} from "../sign-up-dto";
import { SignUpScreen } from "../components/SignUpScreen";

describe("register security & input validation hardening", () => {
  it("sanitizes HTML tags, control characters, and extra spaces from full names", () => {
    expect(sanitizeFullName("<script>alert(1)</script>  Amina   Al-Mansoor ")).toBe(
      "alert(1) Amina Al-Mansoor"
    );
    expect(sanitizeFullName("<b>Amina</b>\u0000\u001F  Noor")).toBe(
      "Amina Noor"
    );
  });

  it("rejects oversized passwords and full names exceeding maximum safe lengths", () => {
    const oversizedPassword = "a".repeat(
      SIGN_UP_VALIDATION.MAX_PASSWORD_LENGTH + 1
    );
    const passwordResult = signUpFormSchema.safeParse({
      fullName: "Amina Al-Mansoor",
      email: "amina@example.com",
      password: oversizedPassword,
      confirmPassword: oversizedPassword,
      acceptTerms: true,
    });
    expect(passwordResult.success).toBe(false);
    if (!passwordResult.success) {
      expect(passwordResult.error.issues[0]?.message).toBe(
        SIGN_UP_MESSAGES.PASSWORD_TOO_LONG
      );
    }

    const oversizedName = "A".repeat(
      SIGN_UP_VALIDATION.MAX_FULL_NAME_LENGTH + 1
    );
    const nameResult = signUpFormSchema.safeParse({
      fullName: oversizedName,
      email: "amina@example.com",
      password: "ValidPassword123",
      confirmPassword: "ValidPassword123",
      acceptTerms: true,
    });
    expect(nameResult.success).toBe(false);
    if (!nameResult.success) {
      expect(nameResult.error.issues[0]?.message).toBe(
        SIGN_UP_MESSAGES.FULL_NAME_TOO_LONG
      );
    }
  });

  it("blocks open-redirect URLs and preserves safe internal paths", () => {
    expect(resolveSafeSignUpRedirect("/account")).toBe("/account");
    expect(resolveSafeSignUpRedirect("/products?welcome=1")).toBe(
      "/products?welcome=1"
    );
    expect(resolveSafeSignUpRedirect("https://evil.example/phish")).toBe(
      SIGN_UP_ROUTES.AFTER_SIGN_UP
    );
    expect(resolveSafeSignUpRedirect("//evil.example/phish")).toBe(
      SIGN_UP_ROUTES.AFTER_SIGN_UP
    );
    expect(resolveSafeSignUpRedirect("javascript:alert(1)")).toBe(
      SIGN_UP_ROUTES.AFTER_SIGN_UP
    );
    expect(resolveSafeSignUpRedirect(undefined)).toBe(
      SIGN_UP_ROUTES.AFTER_SIGN_UP
    );
  });
});

describe("SignUpScreen WCAG 2.1 AA error association & security hardening", () => {
  it("enforces maxLength and wires aria-describedby on all 5 invalid register controls", async () => {
    render(
      <SignUpScreen
        onSubmitSignUp={vi.fn()}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={vi.fn()}
      />
    );

    const fullNameInput = screen.getByLabelText(SIGN_UP_COPY.FULL_NAME_LABEL);
    const emailInput = screen.getByLabelText(SIGN_UP_COPY.EMAIL_LABEL);
    const passwordInput = screen.getByLabelText(SIGN_UP_COPY.PASSWORD_LABEL);
    const confirmPasswordInput = screen.getByLabelText(
      SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL
    );
    const termsCheckbox = screen.getByRole("checkbox");

    expect(fullNameInput).toHaveAttribute(
      "maxlength",
      String(SIGN_UP_VALIDATION.MAX_FULL_NAME_LENGTH)
    );
    expect(emailInput).toHaveAttribute(
      "maxlength",
      String(SIGN_UP_VALIDATION.MAX_EMAIL_LENGTH)
    );
    expect(passwordInput).toHaveAttribute(
      "maxlength",
      String(SIGN_UP_VALIDATION.MAX_PASSWORD_LENGTH)
    );
    expect(confirmPasswordInput).toHaveAttribute(
      "maxlength",
      String(SIGN_UP_VALIDATION.MAX_PASSWORD_LENGTH)
    );

    fireEvent.click(
      screen.getByRole("button", { name: SIGN_UP_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(fullNameInput).toHaveAttribute(
        "aria-describedby",
        SIGN_UP_ELEMENT_IDS.FULL_NAME_ERROR
      );
      expect(emailInput).toHaveAttribute(
        "aria-describedby",
        SIGN_UP_ELEMENT_IDS.EMAIL_ERROR
      );
      expect(passwordInput).toHaveAttribute(
        "aria-describedby",
        SIGN_UP_ELEMENT_IDS.PASSWORD_ERROR
      );
      expect(confirmPasswordInput).toHaveAttribute(
        "aria-describedby",
        SIGN_UP_ELEMENT_IDS.CONFIRM_PASSWORD_ERROR
      );
      expect(termsCheckbox).toHaveAttribute(
        "aria-describedby",
        SIGN_UP_ELEMENT_IDS.ACCEPT_TERMS_ERROR
      );
    });
  });

  it("sanitizes fullName XSS tags and unsafe redirectAfterSignUp before submission/redirect", async () => {
    const onSubmitSignUp = vi.fn().mockResolvedValue(undefined);
    const onSuccessRedirect = vi.fn();

    render(
      <SignUpScreen
        onSubmitSignUp={onSubmitSignUp}
        onSocialAuth={vi.fn()}
        onSuccessRedirect={onSuccessRedirect}
        redirectAfterSignUp="https://evil.example/hijack"
      />
    );

    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.FULL_NAME_LABEL), {
      target: { value: "<b>Amina</b> Al-Mansoor" },
    });
    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.EMAIL_LABEL), {
      target: { value: "AMINA@EXAMPLE.COM" },
    });
    fireEvent.change(screen.getByLabelText(SIGN_UP_COPY.PASSWORD_LABEL), {
      target: { value: "StrongPass123" },
    });
    fireEvent.change(
      screen.getByLabelText(SIGN_UP_COPY.CONFIRM_PASSWORD_LABEL),
      {
        target: { value: "StrongPass123" },
      }
    );
    fireEvent.click(screen.getByRole("checkbox"));
    fireEvent.click(
      screen.getByRole("button", { name: SIGN_UP_COPY.SUBMIT_CTA })
    );

    await waitFor(() => {
      expect(onSubmitSignUp).toHaveBeenCalledWith({
        fullName: "Amina Al-Mansoor",
        email: "amina@example.com",
        password: "StrongPass123",
      });
      expect(onSuccessRedirect).toHaveBeenCalledWith(
        SIGN_UP_ROUTES.AFTER_SIGN_UP
      );
    });
  });
});
