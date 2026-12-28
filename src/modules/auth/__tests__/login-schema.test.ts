import { describe, expect, it } from "vitest";
import { AUTH_VALIDATION, LOGIN_MESSAGES } from "../constants";
import { loginFormSchema } from "../dto";

describe("loginFormSchema", () => {
  it("accepts a valid email and password and normalizes email casing/whitespace", () => {
    const parsed = loginFormSchema.safeParse({
      email: "  User@Muniiba.com  ",
      password: "a".repeat(AUTH_VALIDATION.MIN_PASSWORD_LENGTH),
    });

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.email).toBe("user@muniiba.com");
      expect(parsed.data.password).toHaveLength(
        AUTH_VALIDATION.MIN_PASSWORD_LENGTH
      );
    }
  });

  it("rejects empty email with required error message", () => {
    const parsed = loginFormSchema.safeParse({
      email: "   ",
      password: "validpassword",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.email).toContain(
        LOGIN_MESSAGES.EMAIL_REQUIRED
      );
    }
  });

  it("rejects malformed email addresses", () => {
    const parsed = loginFormSchema.safeParse({
      email: "not-an-email",
      password: "validpassword",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.email).toContain(
        LOGIN_MESSAGES.EMAIL_INVALID
      );
    }
  });

  it("rejects passwords shorter than MIN_PASSWORD_LENGTH", () => {
    const tooShort = "a".repeat(AUTH_VALIDATION.MIN_PASSWORD_LENGTH - 1);
    const parsed = loginFormSchema.safeParse({
      email: "shopper@muniiba.com",
      password: tooShort,
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.password).toContain(
        LOGIN_MESSAGES.PASSWORD_TOO_SHORT
      );
    }
  });

  it("rejects empty password with required error message", () => {
    const parsed = loginFormSchema.safeParse({
      email: "shopper@muniiba.com",
      password: "",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.flatten().fieldErrors.password).toContain(
        LOGIN_MESSAGES.PASSWORD_REQUIRED
      );
    }
  });
});
