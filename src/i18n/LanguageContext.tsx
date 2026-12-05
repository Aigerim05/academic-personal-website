import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Locale } from "../types";
import { defaultLocale, locales, localeNames } from "../types";
import { site } from "../content/site";

const STORAGE_KEY = "preferred-language";

function readStoredLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null && (locales as string[]).includes(stored)) {
      return stored as Locale;
    }
  } catch {
    // Storage may be unavailable (privacy settings); fall back to default.
  }
  return defaultLocale;
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  resolve: (value: Record<Locale, string>) => string;
  localizeLinks: (text: string) => string[];
  linkUrl: (id: string) => string | null;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title =
      locale === "en"
        ? "Aigerim Darmesh"
        : locale === "ru"
          ? "Айгерим Дармеш"
          : "Айгерім Дармеш";
    const descriptions: Record<Locale, string> = {
      en: "Personal academic website of Aigerim Darmesh: education, research, projects, communities and travel.",
      ru: "Личный академический сайт Айгерим Дармеш: образование, исследования, проекты, сообщества и путешествия.",
      kk: "Айгерім Дармештің жеке академиялық сайты: білім, зерттеулер, жобалар, қауымдастықтар және саяхаттар.",
    };
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", descriptions[locale]);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures; the preference just will not persist.
    }
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const t = (key: string) => {
      const entry = site.ui[key];
      return entry ? entry[locale] : key;
    };
    const resolve = (record: Record<Locale, string>) => record[locale];
    const linkUrl = (id: string) => site.organizationLinks[id] ?? null;
    // Splits "[label](key)" patterns; keys resolve safely at render time.
    const localizeLinks = (text: string): string[] =>
      text.split(/\[([^\]]+)\]\(([^)]+)\)/g);
    return { locale, setLocale, t, resolve, localizeLinks, linkUrl };
  }, [locale, setLocale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export { localeNames };
