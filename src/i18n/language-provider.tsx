"use client";

import * as React from "react";
import {
  defaultLocale,
  localeDirection,
  locales,
  type Locale,
} from "./config";
import { getDictionary, type Dictionary } from "./dictionary";

interface LanguageContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "portfolio-locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(defaultLocale);

  // Hydrate from storage / browser preference once mounted.
  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && locales.includes(stored)) {
      setLocaleState(stored);
      return;
    }
    if (navigator.language?.toLowerCase().startsWith("ar")) {
      setLocaleState("ar");
    }
  }, []);

  // Reflect locale on <html> for correct direction + font.
  React.useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = localeDirection[locale];
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = React.useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: localeDirection[locale],
      t: getDictionary(locale),
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}

/** Pick the locale-appropriate value from a {en, ar} pair. */
export function useLocalized() {
  const { locale } = useLanguage();
  return React.useCallback(
    <T,>(pair: { en: T; ar: T }) => pair[locale],
    [locale]
  );
}
