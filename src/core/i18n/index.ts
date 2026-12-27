import { siteConfig, type SiteLocale } from "@/core/config/site";
import { formatMoney } from "@/shared/utils/money";

export type Locale = SiteLocale;
export const DEFAULT_LOCALE: Locale = siteConfig.defaultLocale;

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" &&
    (siteConfig.locales as readonly string[]).includes(value)
  );
}

export function resolveLocale(value: unknown): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function formatMoneyByLocale(
  amountPaisa: number,
  locale: Locale = DEFAULT_LOCALE
): string {
  return formatMoney(amountPaisa, {
    locale: locale === "bn" ? "bn-BD" : "en-BD",
  });
}

export function formatDate(
  date: Date | string | number,
  locale: Locale = DEFAULT_LOCALE,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  }
): string {
  const parsed = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat(
    locale === "bn" ? "bn-BD" : "en-US",
    options
  ).format(parsed);
}
