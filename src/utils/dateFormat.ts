import type { Locale } from "../types";

const localeTags: Record<Locale, string> = {
  en: "en-GB",
  ru: "ru-RU",
  kk: "kk-KZ",
};

/** Formats a "YYYY-MM" date as a localized month and year, e.g. "November 2026". */
export function formatMonthYear(date: string, locale: Locale): string {
  const [year, month] = date.split("-").map(Number);
  if (!year || !month || month < 1 || month > 12) {
    return date;
  }
  return new Date(year, month - 1, 1).toLocaleDateString(localeTags[locale], {
    month: "long",
    year: "numeric",
  });
}
