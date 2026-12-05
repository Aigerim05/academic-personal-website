
import type { Locale } from "../types";

const localeTags: Record<Locale, string> = {
  en: "en-GB",
  ru: "ru-RU",
  kk: "kk-KZ",
};

const kazakhMonths = [
  "қаңтар",
  "ақпан",
  "наурыз",
  "сәуір",
  "мамыр",
  "маусым",
  "шілде",
  "тамыз",
  "қыркүйек",
  "қазан",
  "қараша",
  "желтоқсан",
];

export function formatMonthYear(date: string, locale: Locale): string {
  const [year, month] = date.split("-").map(Number);

  if (!year || !month || month < 1 || month > 12) {
    return date;
  }

  if (locale === "kk") {
    return `${kazakhMonths[month - 1]} ${year}`;
  }

  return new Date(year, month - 1, 1).toLocaleDateString(
    localeTags[locale],
    {
      month: "long",
      year: "numeric",
    }
  );
}
