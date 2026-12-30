import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CONTACT_LIMITS, CONTACT_STATUS } from "../constants";
import { EMPTY_CONTACT_FORM } from "../data";
import { useContactForm } from "../hooks/useContactForm";
import { contactFormSchema } from "../schema";
import type { ContactFormValues } from "../types";
import { getFieldIds, sanitizeText, toTelHref } from "../utils";

const VALID: ContactFormValues = {
  fullName: "Amina Hassan",
  phone: "+1 (206) 555-0123",
  email: "amina@example.com",
  subject: "Order help",
  message: "I have a question about my recent order.",
  consent: false,
};
const TOO_LONG = CONTACT_LIMITS.MESSAGE_MAX + CONTACT_LIMITS.MESSAGE_MIN;

function isValid(overrides: Partial<ContactFormValues>) {
  return contactFormSchema.safeParse({ ...VALID, ...overrides }).success;
}

describe("contact schema", () => {
  it("accepts a filled form, with consent optional", () => {
    expect(isValid({})).toBe(true);
    expect(isValid({ consent: true })).toBe(true);
  });

  it.each<Partial<ContactFormValues>>([
    { fullName: "  " },
    { fullName: "<b></b>" },
    { phone: "abc1234567" },
    { phone: "-------" },
    { phone: "12-34" },
    { email: "not-an-email" },
    { subject: "" },
    { message: "short" },
    { message: "x".repeat(TOO_LONG) },
  ])("rejects %o", (overrides) => {
    expect(isValid(overrides)).toBe(false);
  });

  it("trims values", () => {
    const parsed = contactFormSchema.parse({ ...VALID, fullName: "  Amina  " });
    expect(parsed.fullName).toBe("Amina");
  });
});

describe("contact utils", () => {
  it("strips tags and control characters but keeps line breaks", () => {
    expect(sanitizeText("<script>Hi</script>\u0007\nthere < 5")).toBe(
      "Hi\nthere < 5"
    );
  });

  it("builds tel links and related field ids", () => {
    expect(toTelHref("+1 (206) 555-0100")).toBe("tel:+12065550100");
    const { inputId, errorId } = getFieldIds("email");
    expect(errorId).toContain(inputId);
    expect(errorId).not.toBe(inputId);
  });
});

function renderContactForm(send = vi.fn(async () => {})) {
  return { send, ...renderHook(() => useContactForm(send)) };
}

describe("useContactForm", () => {
  it("starts empty and idle", () => {
    const { result } = renderContactForm();
    expect(result.current.getValues()).toEqual(EMPTY_CONTACT_FORM);
    expect(result.current.status).toBe(CONTACT_STATUS.IDLE);
  });

  it("does not send an invalid form", async () => {
    const { result, send } = renderContactForm();
    await act(() => result.current.submit());
    expect(send).not.toHaveBeenCalled();
    expect(result.current.errors.fullName).toBeDefined();
  });

  it("sends sanitized values, then resets the form", async () => {
    const { result, send } = renderContactForm();
    act(() => result.current.reset({ ...VALID, subject: "<i>Order help</i>" }));
    await act(() => result.current.submit());

    expect(send).toHaveBeenCalledWith(VALID);
    expect(result.current.status).toBe(CONTACT_STATUS.SENT);
    expect(result.current.getValues()).toEqual(EMPTY_CONTACT_FORM);
  });

  it("reports progress while sending", async () => {
    let finish = () => {};
    const send = vi.fn(
      () => new Promise<void>((resolve) => (finish = resolve))
    );
    const { result } = renderContactForm(send);
    act(() => result.current.reset(VALID));
    act(() => void result.current.submit());

    await waitFor(() =>
      expect(result.current.status).toBe(CONTACT_STATUS.SENDING)
    );
    await act(async () => finish());
    expect(result.current.status).toBe(CONTACT_STATUS.SENT);
  });

  it("keeps the answers when sending fails", async () => {
    const send = vi.fn(async () => {
      throw new Error("offline");
    });
    const { result } = renderContactForm(send);
    act(() => result.current.reset(VALID));
    await act(() => result.current.submit());

    expect(result.current.status).toBe(CONTACT_STATUS.FAILED);
    expect(result.current.getValues()).toEqual(VALID);
  });
});
