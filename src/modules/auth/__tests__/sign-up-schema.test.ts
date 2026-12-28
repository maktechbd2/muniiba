import { describe, expect, it } from "vitest";
import {
  SIGN_UP_MESSAGES,
  SIGN_UP_VALIDATION,
} from "../sign-up-constants";
import { signUpFormSchema } from "../sign-up-dto";

const VALID_SIGN_UP_INPUT = {
  fullName: "  Amina Al-Mansoor  ",
  email: "  Amina@Example.com  ",
  password: "a".repeat(SIGN_UP_VALIDATION.MIN_PASSWORD_LENGTH),
  confirmPassword: "a".repeat(SIGN_UP_VALIDATION.MIN_PASSWORD_LENGTH),
  acceptTerms: true,
};

describe("signUpFormSchema", () => {
  it("accepts a valid payload and trims/normalizes full name and email", () => {
    const parsed = signUpFormSchema.safeParse(VALID_SIGN_UP_INPUT);

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.fullName).toBe("Amina Al-Mansoor");
      expect(parsed.data.email).toBe("amina@example.com");
      expect(parsed.data.acceptTerms).toBe(true);
    }
  });

  it("rejects empty or too-short full names", () => {
    const emptyResult = signUpFormSchema.safeParse({
      ...VALID_SIGN_UP_INPUT,
      fullName: "   ",
    });
    expect(emptyResult.success).toBe(false);
    if (!emptyResult.success) {
      expect(emptyResult.error.flatten().fieldErrors.fullName).toContain(
        SIGN_UP_MESSAGES.FULL_NAME_REQUIRED
      );
    }

    const shortResult = signUpFormSchema.safeParse({
      ...VALID_SIGN_UP_INPUT,
      fullName: "A",
    });
    expect(shortResult.success).toBe(false);
    if (!shortResult.success) {
      expect(shortResult.error.flatten().fieldErrors.fullName).toContain(
        SIGN_UP_MESSAGES.FULL_NAME_TOO_SHORT
      );
    }
  });

  it("rejects invalid email addresses", () => {
    const parsed = signUpFormSchema.safeParse({
      ...VALID_SIGN_UP_INPUT,
      email: "invalid-email",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.email).toContain(
        SIGN_UP_MESSAGES.EMAIL_INVALID
      );
    }
  });

  it("rejects passwords shorter than MIN_PASSWORD_LENGTH", () => {
    const shortPassword = "a".repeat(
      SIGN_UP_VALIDATION.MIN_PASSWORD_LENGTH - 1
    );
    const parsed = signUpFormSchema.safeParse({
      ...VALID_SIGN_UP_INPUT,
      password: shortPassword,
      confirmPassword: shortPassword,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.password).toContain(
        SIGN_UP_MESSAGES.PASSWORD_TOO_SHORT
      );
    }
  });

  it("rejects mismatched password and confirmPassword", () => {
    const parsed = signUpFormSchema.safeParse({
      ...VALID_SIGN_UP_INPUT,
      confirmPassword: "differentPassword1",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.confirmPassword).toContain(
        SIGN_UP_MESSAGES.PASSWORDS_DO_NOT_MATCH
      );
    }
  });

  it("rejects submission when terms and privacy policy are not accepted", () => {
    const parsed = signUpFormSchema.safeParse({
      ...VALID_SIGN_UP_INPUT,
      acceptTerms: false,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.acceptTerms).toContain(
        SIGN_UP_MESSAGES.TERMS_REQUIRED
      );
    }
  });
});
