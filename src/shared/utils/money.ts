/**
 * Integer-based money utilities (minor units: paisa / cents).
 * Matches Stripe's integer minor-unit convention 100%:
 * - USD $25.50 -> 2550 (2 decimals)
 * - BDT ৳1,250.50 -> 125050 (2 decimals)
 * - JPY ¥1,500 -> 1500 (0 decimals, zero-decimal currency)
 */

export type MinorUnitAmount = number;
export type Paisa = MinorUnitAmount;

export const CURRENCY_DECIMALS: Readonly<Record<string, number>> = {
  USD: 2,
  BDT: 2,
  EUR: 2,
  GBP: 2,
  CAD: 2,
  AUD: 2,
  INR: 2,
  // Zero-decimal currencies (Stripe sends/receives whole major units)
  JPY: 0,
  KRW: 0,
  VND: 0,
  CLP: 0,
  // Three-decimal currencies
  KWD: 3,
  BHD: 3,
};

export interface FormatMoneyOptions {
  currency?: string;
  locale?: string;
  minorUnit?: number;
  showDecimals?: boolean;
}

export function getCurrencyDecimals(currency = "BDT"): number {
  const code = currency.toUpperCase();
  return CURRENCY_DECIMALS[code] ?? 2;
}

export function getCurrencyMinorUnit(currency = "BDT"): number {
  return 10 ** getCurrencyDecimals(currency);
}

export function assertIntegerPaisa(value: number, label = "amount"): MinorUnitAmount {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(
      `${label} must be a safe integer in minor units, got ${value}`
    );
  }
  return value;
}

export function toMinorUnits(majorAmount: number, currency = "USD"): MinorUnitAmount {
  const factor = getCurrencyMinorUnit(currency);
  return Math.round(majorAmount * factor);
}

export function fromMinorUnits(
  minorAmount: MinorUnitAmount,
  currency = "USD"
): number {
  assertIntegerPaisa(minorAmount);
  const factor = getCurrencyMinorUnit(currency);
  return minorAmount / factor;
}

export function toPaisa(majorAmount: number, minorUnit = 100): Paisa {
  return Math.round(majorAmount * minorUnit);
}

export function fromPaisa(amountPaisa: Paisa, minorUnit = 100): number {
  assertIntegerPaisa(amountPaisa);
  return amountPaisa / minorUnit;
}

export function addMoney(...amounts: MinorUnitAmount[]): MinorUnitAmount {
  return amounts.reduce((sum, item) => sum + assertIntegerPaisa(item), 0);
}

export function subtractMoney(a: MinorUnitAmount, b: MinorUnitAmount): MinorUnitAmount {
  return assertIntegerPaisa(a) - assertIntegerPaisa(b);
}

export function multiplyMoney(
  unitAmount: MinorUnitAmount,
  quantity: number
): MinorUnitAmount {
  assertIntegerPaisa(unitAmount, "unitAmount");
  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new RangeError(
      `quantity must be a non-negative integer, got ${quantity}`
    );
  }
  return unitAmount * quantity;
}

export function percentageOf(
  amount: MinorUnitAmount,
  percent: number
): MinorUnitAmount {
  assertIntegerPaisa(amount);
  if (percent < 0 || percent > 100) {
    throw new RangeError(`percent must be between 0 and 100, got ${percent}`);
  }
  return Math.round((amount * percent) / 100);
}

export function clampNonNegative(amount: MinorUnitAmount): MinorUnitAmount {
  assertIntegerPaisa(amount);
  return amount < 0 ? 0 : amount;
}

export function formatMoney(
  minorAmount: MinorUnitAmount,
  options: FormatMoneyOptions = {}
): string {
  assertIntegerPaisa(minorAmount);
  const currency = (options.currency ?? "BDT").toUpperCase();
  const decimals = getCurrencyDecimals(currency);
  const minorUnit = options.minorUnit ?? 10 ** decimals;
  const locale = options.locale ?? (currency === "BDT" ? "en-BD" : "en-US");
  const showDecimals =
    options.showDecimals ?? (decimals > 0 && minorAmount % minorUnit !== 0);

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: showDecimals ? decimals : 0,
    maximumFractionDigits: showDecimals ? decimals : 0,
  }).format(minorAmount / minorUnit);
}
