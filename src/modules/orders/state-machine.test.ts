import { describe, expect, it } from "vitest";
import {
  assertOrderTransition,
  canTransitionOrder,
  isTerminalOrderStatus,
} from "./state-machine";

describe("order state machine", () => {
  it("allows valid forward order transitions", () => {
    expect(canTransitionOrder("PENDING_PAYMENT", "CONFIRMED")).toBe(true);
    expect(canTransitionOrder("CONFIRMED", "PACKING")).toBe(true);
    expect(canTransitionOrder("PACKING", "SHIPPED")).toBe(true);
    expect(canTransitionOrder("SHIPPED", "DELIVERED")).toBe(true);
  });

  it("supports Stripe checkout.session.expired stock-release transition", () => {
    expect(canTransitionOrder("PENDING_PAYMENT", "EXPIRED")).toBe(true);
    expect(isTerminalOrderStatus("EXPIRED")).toBe(true);
  });

  it("supports Stripe charge.refunded partial and full refund transitions", () => {
    expect(canTransitionOrder("DELIVERED", "PARTIALLY_REFUNDED")).toBe(true);
    expect(canTransitionOrder("PARTIALLY_REFUNDED", "REFUNDED")).toBe(true);
  });

  it("rejects illegal transitions", () => {
    expect(canTransitionOrder("PENDING_PAYMENT", "DELIVERED")).toBe(false);
    expect(() => assertOrderTransition("REFUNDED", "PLACED")).toThrow();
    expect(() => assertOrderTransition("EXPIRED", "CONFIRMED")).toThrow();
  });

  it("identifies terminal statuses", () => {
    expect(isTerminalOrderStatus("REFUNDED")).toBe(true);
    expect(isTerminalOrderStatus("EXPIRED")).toBe(true);
    expect(isTerminalOrderStatus("DELIVERED")).toBe(false);
  });
});
