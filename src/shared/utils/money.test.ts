import { describe, expect, it } from "vitest";
import {
  addMoney,
  formatMoney,
  fromMinorUnits,
  fromPaisa,
  getCurrencyDecimals,
  multiplyMoney,
  percentageOf,
  subtractMoney,
  toMinorUnits,
  toPaisa,
} from "./money";

describe("money utilities (integer minor units / Stripe-compatible)", () => {
  it("converts major units to exact integer minor units without float drift", () => {
    expect(toPaisa(19.99)).toBe(1999);
    expect(fromPaisa(1999)).toBe(19.99);
    expect(toMinorUnits(25.5, "USD")).toBe(2550);
    expect(fromMinorUnits(2550, "USD")).toBe(25.5);
  });

  it("supports zero-decimal currencies like JPY and KRW", () => {
    expect(getCurrencyDecimals("JPY")).toBe(0);
    expect(getCurrencyDecimals("KRW")).toBe(0);
    expect(toMinorUnits(1500, "JPY")).toBe(1500);
    expect(fromMinorUnits(1500, "JPY")).toBe(1500);
    expect(formatMoney(1500, { currency: "JPY", locale: "en-US" })).toContain(
      "1,500"
    );
  });

  it("performs exact integer arithmetic", () => {
    expect(addMoney(1050, 2025, 300)).toBe(3375);
    expect(subtractMoney(5000, 1250)).toBe(3750);
    expect(multiplyMoney(149900, 3)).toBe(449700);
    expect(percentageOf(100000, 15)).toBe(15000);
  });

  it("rejects non-integer minor unit inputs", () => {
    expect(() => addMoney(10.5, 500)).toThrow(RangeError);
  });
});
