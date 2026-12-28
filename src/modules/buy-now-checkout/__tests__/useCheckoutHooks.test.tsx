import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useBillingForm } from "../hooks/useBillingForm";
import { useCheckoutPromo } from "../hooks/useCheckoutPromo";

describe("useBillingForm", () => {
  it("validates empty fields and clears an error once updated", () => {
    const onValidSubmit = vi.fn();
    const { result } = renderHook(() => useBillingForm(onValidSubmit));

    act(() => {
      result.current.submit();
    });

    expect(onValidSubmit).not.toHaveBeenCalled();
    expect(result.current.errors.firstName).toBeDefined();
    expect(result.current.errors.email).toBeDefined();

    act(() => {
      result.current.updateField("firstName", "Amina");
    });

    expect(result.current.values.firstName).toBe("Amina");
    expect(result.current.errors.firstName).toBeUndefined();
  });

  it("resets city when region changes to a state that does not contain the current city", () => {
    const onValidSubmit = vi.fn();
    const { result } = renderHook(() => useBillingForm(onValidSubmit));

    act(() => {
      result.current.updateField("region", "Washington");
    });
    act(() => {
      result.current.updateField("city", "Seattle");
    });

    expect(result.current.values.city).toBe("Seattle");
    expect(result.current.availableCities).toContain("Seattle");

    act(() => {
      result.current.updateField("region", "California");
    });

    expect(result.current.values.city).toBe("");
    expect(result.current.availableCities).toContain("Los Angeles");
  });

  it("invokes onValidSubmit with sanitized values when all fields are valid", () => {
    const onValidSubmit = vi.fn();
    const { result } = renderHook(() => useBillingForm(onValidSubmit));

    act(() => {
      result.current.updateField("firstName", "Amina");
      result.current.updateField("lastName", "Rahman");
      result.current.updateField("email", "amina@labiso.com");
      result.current.updateField("phone", "+1 206 555 0199");
      result.current.updateField("region", "Washington");
    });
    act(() => {
      result.current.updateField("city", "Seattle");
      result.current.updateField("zipCode", "98101");
      result.current.updateField("address", "410 Pine Street, Apt 4B");
    });

    act(() => {
      result.current.submit();
    });

    expect(onValidSubmit).toHaveBeenCalledTimes(1);
    expect(onValidSubmit).toHaveBeenCalledWith({
      firstName: "Amina",
      lastName: "Rahman",
      email: "amina@labiso.com",
      phone: "+1 206 555 0199",
      region: "Washington",
      city: "Seattle",
      zipCode: "98101",
      address: "410 Pine Street, Apt 4B",
    });
    expect(result.current.errors).toEqual({});
  });
});

describe("useCheckoutPromo", () => {
  it("shows an error for empty or invalid promo codes and applies valid codes", () => {
    const { result } = renderHook(() => useCheckoutPromo());

    act(() => {
      result.current.applyPromo();
    });
    expect(result.current.errorMessage).toBeTruthy();
    expect(result.current.appliedPromo).toBeNull();

    act(() => {
      result.current.setDraftCode("BADCODE");
    });
    act(() => {
      result.current.applyPromo();
    });
    expect(result.current.errorMessage).toBeTruthy();
    expect(result.current.appliedPromo).toBeNull();

    act(() => {
      result.current.setDraftCode("labiso10");
    });
    act(() => {
      result.current.applyPromo();
    });
    expect(result.current.errorMessage).toBeNull();
    expect(result.current.appliedPromo?.code).toBe("LABISO10");

    act(() => {
      result.current.removePromo();
    });
    expect(result.current.appliedPromo).toBeNull();
    expect(result.current.draftCode).toBe("");
  });
});
