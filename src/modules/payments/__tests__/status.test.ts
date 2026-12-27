import { describe, expect, it } from "vitest";
import {
  getPaymentStatusLabel,
  isTerminalPaymentStatus,
  PAYMENT_POLL_MAX_ATTEMPTS,
  shouldClearCartForPaymentStatus,
  shouldContinuePolling,
} from "../status";

describe("Stripe payment status & polling rules", () => {
  it("never clears cart unless webhook-verified status is paid (Success Page != Paid)", () => {
    expect(shouldClearCartForPaymentStatus(undefined)).toBe(false);
    expect(shouldClearCartForPaymentStatus("pending")).toBe(false);
    expect(shouldClearCartForPaymentStatus("failed")).toBe(false);
    expect(shouldClearCartForPaymentStatus("expired")).toBe(false);
    expect(shouldClearCartForPaymentStatus("paid")).toBe(true);
  });

  it("polls only while status is pending and within max attempts", () => {
    expect(shouldContinuePolling(undefined, 0)).toBe(true);
    expect(shouldContinuePolling("pending", 0)).toBe(true);
    expect(shouldContinuePolling("pending", PAYMENT_POLL_MAX_ATTEMPTS - 1)).toBe(
      true
    );
    expect(shouldContinuePolling("pending", PAYMENT_POLL_MAX_ATTEMPTS)).toBe(
      false
    );
    expect(shouldContinuePolling("paid", 1)).toBe(false);
    expect(shouldContinuePolling("failed", 1)).toBe(false);
    expect(shouldContinuePolling("expired", 1)).toBe(false);
  });

  it("classifies terminal payment statuses accurately", () => {
    expect(isTerminalPaymentStatus("pending")).toBe(false);
    expect(isTerminalPaymentStatus("paid")).toBe(true);
    expect(isTerminalPaymentStatus("failed")).toBe(true);
    expect(isTerminalPaymentStatus("expired")).toBe(true);
    expect(isTerminalPaymentStatus("refunded")).toBe(true);
    expect(isTerminalPaymentStatus("partially_refunded")).toBe(true);
  });

  it("provides user-facing labels for every payment status", () => {
    expect(getPaymentStatusLabel("pending")).toBe("Confirming your payment...");
    expect(getPaymentStatusLabel("paid")).toBe("Payment confirmed");
    expect(getPaymentStatusLabel("expired")).toBe("Payment session expired");
  });
});
