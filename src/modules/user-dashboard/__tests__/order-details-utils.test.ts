import { describe, expect, it } from "vitest";
import { DEMO_ORDERS } from "../data";
import {
  buildOrderDetailsPath,
  calculateOrderTotals,
  formatItemCount,
  formatPlacedAt,
  formatQuantity,
  getLineTotal,
} from "../order-details-utils";
import { applyCancellations } from "../utils";

describe("order details helpers", () => {
  it("builds the details path", () => {
    expect(buildOrderDetailsPath("LB-24081")).toBe("/account/orders/LB-24081");
  });

  it("keeps every demo order total consistent with its lines", () => {
    for (const order of DEMO_ORDERS) {
      const totals = calculateOrderTotals(order);
      expect(totals.totalMinor).toBe(order.totalMinor);
      expect(totals.quantity).toBe(order.itemCount);
    }
  });

  it("multiplies unit price by quantity", () => {
    const line = { ...DEMO_ORDERS[0]!.lines[0]!, quantity: 2, unitMinor: 500 };
    expect(getLineTotal(line)).toBe(1000);
  });

  it("formats labels", () => {
    expect(formatItemCount(1)).toBe("1 item");
    expect(formatItemCount(4)).toBe("4 items");
    expect(formatQuantity(2)).toBe("2 PCS");
    expect(formatPlacedAt("2026-12-19T16:42:00Z")).toBe(
      "Placed December 19, 2026 at 10:42 AM CST"
    );
  });

  it("applies cancellations only to paid orders", () => {
    const [paid, shipped] = applyCancellations(DEMO_ORDERS, [
      DEMO_ORDERS[0]!.id,
      DEMO_ORDERS[1]!.id,
    ]);
    expect(paid?.status).toBe("cancelled");
    expect(shipped?.status).toBe("shipped");
  });
});
