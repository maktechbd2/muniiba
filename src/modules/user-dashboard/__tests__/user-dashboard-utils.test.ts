import { describe, expect, it } from "vitest";
import { DEMO_ORDERS, ORDER_FILTERS, SIDEBAR_NAV_ITEMS } from "../data";
import { dashboardOrderSchema } from "../schema";
import type { DashboardOrder } from "../types";
import {
  canCancelOrder,
  cancelOrderById,
  filterOrders,
  findComingSoonSection,
  findOrderById,
  formatOrderDate,
  formatOrderTotal,
  isActiveNavPath,
  resolvePostLoginPath,
} from "../utils";

const ORDER: DashboardOrder = {
  ...DEMO_ORDERS[0]!,
  id: "order-1",
  reference: "LB-24081",
  title: "Black Open Abaya",
  seller: "Noor Collection",
  purchasedAt: "2025-05-28",
  itemCount: 2,
  totalMinor: 20000,
  paymentMethod: "Visa ending in 4242",
  status: "paid",
  imageSrc: "/assets/user-dashboard/order-item-1.webp",
};

const SHIPPED_ORDER: DashboardOrder = {
  ...ORDER,
  id: "order-2",
  status: "shipped",
};

describe("demo dashboard data", () => {
  it("matches the nine orders and statuses in Figma 194:3429", () => {
    expect(DEMO_ORDERS.map((order) => order.status)).toEqual([
      "paid",
      "shipped",
      "completed",
      "completed",
      "paid",
      "completed",
      "shipped",
      "paid",
      "cancelled",
    ]);
    for (const order of DEMO_ORDERS) {
      expect(dashboardOrderSchema.safeParse(order).success).toBe(true);
    }
  });

  it("keeps the Figma filter and sidebar order", () => {
    expect(ORDER_FILTERS.map((filter) => filter.label)).toEqual([
      "All Orders",
      "Paid",
      "Shipped",
      "Cancelled",
      "Completed",
    ]);
    expect(SIDEBAR_NAV_ITEMS).toHaveLength(13);
    expect(SIDEBAR_NAV_ITEMS[0]?.label).toBe("My Orders");
    expect(SIDEBAR_NAV_ITEMS.at(-1)?.label).toBe("Notifications");
  });

  it("rejects remote images and invalid amounts", () => {
    expect(
      dashboardOrderSchema.safeParse({
        ...ORDER,
        imageSrc: "javascript:alert(1)",
      }).success
    ).toBe(false);
    expect(
      dashboardOrderSchema.safeParse({ ...ORDER, totalMinor: -1 }).success
    ).toBe(false);
  });
});

describe("order helpers", () => {
  it("filters by status", () => {
    const orders = [ORDER, SHIPPED_ORDER];
    expect(filterOrders(orders, "all")).toEqual(orders);
    expect(filterOrders(orders, "shipped")).toEqual([SHIPPED_ORDER]);
    expect(filterOrders(orders, "completed")).toEqual([]);
  });

  it("only cancels paid orders", () => {
    expect(canCancelOrder(ORDER)).toBe(true);
    expect(canCancelOrder(SHIPPED_ORDER)).toBe(false);

    const orders = [ORDER, SHIPPED_ORDER];
    expect(cancelOrderById(orders, ORDER.id)[0]?.status).toBe("cancelled");
    expect(cancelOrderById(orders, SHIPPED_ORDER.id)).toEqual(orders);
    expect(ORDER.status).toBe("paid");
  });

  it("finds an order or returns null", () => {
    expect(findOrderById([ORDER], ORDER.id)).toBe(ORDER);
    expect(findOrderById([ORDER], "missing")).toBeNull();
    expect(findOrderById([ORDER], null)).toBeNull();
  });

  it("formats money and dates like the design", () => {
    expect(formatOrderTotal(20000)).toBe("$200.00");
    expect(formatOrderDate("2025-05-28")).toBe("May 28, 2025");
  });
});

describe("navigation helpers", () => {
  it("finds coming soon sections by slug", () => {
    expect(findComingSoonSection("notifications")?.label).toBe("Notifications");
    expect(findComingSoonSection("following")).toBeNull();
    expect(findComingSoonSection("likes")).toBeNull();
    expect(findComingSoonSection("orders")).toBeNull();
  });


  it("marks My Orders active on both account entry points", () => {
    expect(isActiveNavPath("/account/orders", "/account/orders")).toBe(true);
    expect(isActiveNavPath("/account/orders", "/account")).toBe(true);
    expect(isActiveNavPath("/account/orders", "/account/orders/1")).toBe(true);
    expect(isActiveNavPath("/account/orders", "/account/ordersx")).toBe(false);
    expect(isActiveNavPath(null, "/account")).toBe(false);
  });

  it("only returns to dashboard paths after login", () => {
    expect(resolvePostLoginPath("?next=/account/orders")).toBe(
      "/account/orders"
    );
    expect(resolvePostLoginPath("")).toBe("/account/orders");
    expect(resolvePostLoginPath("?next=//evil.com")).toBe("/account/orders");
    expect(resolvePostLoginPath("?next=https://evil.com")).toBe(
      "/account/orders"
    );
    expect(resolvePostLoginPath("?next=/dashboard")).toBe("/account/orders");
    expect(resolvePostLoginPath("?next=/account/../dashboard")).toBe(
      "/account/orders"
    );
  });
});
