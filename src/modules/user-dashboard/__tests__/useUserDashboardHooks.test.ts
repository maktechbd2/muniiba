import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DEMO_ORDERS } from "../data";
import { useDemoLogin } from "../hooks/useDemoLogin";
import { useLogout } from "../hooks/useLogout";
import { useMyOrders } from "../hooks/useMyOrders";

import { useOrdersStore } from "../orders-store";

const [PAID_ORDER, SHIPPED_ORDER] = DEMO_ORDERS;

beforeEach(() => useOrdersStore.getState().reset());

describe("useMyOrders", () => {
  it("filters orders", () => {
    const { result } = renderHook(() => useMyOrders(DEMO_ORDERS));
    expect(result.current.visibleOrders).toHaveLength(9);

    act(() => result.current.selectFilter("paid"));
    expect(result.current.activeFilter).toBe("paid");
    expect(result.current.visibleOrders).toHaveLength(3);
  });

  it("opens and closes the cancel dialog", () => {
    const { result } = renderHook(() => useMyOrders(DEMO_ORDERS));
    act(() => result.current.requestCancel(PAID_ORDER!.id));
    expect(result.current.cancelTarget).toEqual(PAID_ORDER);

    act(() => result.current.closeDialog());
    expect(result.current.cancelTarget).toBeNull();
  });

  it("cancels a paid order after confirmation", () => {
    const { result } = renderHook(() => useMyOrders(DEMO_ORDERS));
    act(() => result.current.requestCancel(PAID_ORDER!.id));
    expect(result.current.cancelTarget).toEqual(PAID_ORDER);

    act(() => result.current.confirmCancel());
    expect(result.current.cancelTarget).toBeNull();
    expect(result.current.visibleOrders[0]?.status).toBe("cancelled");
    expect(result.current.announcement).toContain(PAID_ORDER!.reference);
  });

  it("ignores cancel requests for shipped orders", () => {
    const { result } = renderHook(() => useMyOrders(DEMO_ORDERS));
    act(() => result.current.requestCancel(SHIPPED_ORDER!.id));
    expect(result.current.cancelTarget).toBeNull();
  });
});

describe("useLogout", () => {
  it("ends the session and goes to login", async () => {
    const end = vi.fn().mockResolvedValue(undefined);
    const navigate = vi.fn();
    const { result } = renderHook(() => useLogout({ end, navigate }));

    await act(() => result.current.logout());
    expect(end).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledWith("/login");
  });

  it("stays on the page and shows an error on failure", async () => {
    const end = vi.fn().mockRejectedValue(new Error("offline"));
    const navigate = vi.fn();
    const { result } = renderHook(() => useLogout({ end, navigate }));

    await act(() => result.current.logout());
    expect(navigate).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toBeTruthy();
    expect(result.current.isLoggingOut).toBe(false);
  });
});

describe("useDemoLogin", () => {
  function setup() {
    const start = vi.fn().mockResolvedValue({
      userId: "demo",
      email: "demo@labiso.com",
      name: "Atik Adnan",
      role: "CUSTOMER",
    });
    const login = vi.fn().mockResolvedValue({
      userId: "real",
      email: "real@labiso.com",
      name: "Real",
      role: "CUSTOMER",
    });
    const navigate = vi.fn();
    const hook = renderHook(() => useDemoLogin({ start, login, navigate }));
    return { ...hook, start, login, navigate };
  }

  it("signs in with one click", async () => {
    const { result, start, navigate } = setup();
    await act(() => result.current.signInAsDemo());
    expect(start).toHaveBeenCalledOnce();
    expect(navigate).toHaveBeenCalledWith("/account/orders");
  });

  it("sends other credentials to the real login", async () => {
    const { result, start, login } = setup();
    await act(() =>
      result.current.submitCredentials({
        email: "real@labiso.com",
        password: "password123",
      })
    );
    expect(login).toHaveBeenCalledOnce();
    expect(start).not.toHaveBeenCalled();
  });

  it("reports a failed demo login", async () => {
    const { result, start, navigate } = setup();
    start.mockRejectedValue(new Error("offline"));
    await act(() => result.current.signInAsDemo());
    expect(navigate).not.toHaveBeenCalled();
    expect(result.current.errorMessage).toBeTruthy();
  });
});
