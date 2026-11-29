import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import en from "./en.json";
import uz from "./uz.json";

export type SiteLanguage = "en" | "uz";

type Primitive = string | number | boolean | null | undefined;

type DotPath<T> = {
  [K in keyof T & string]: T[K] extends Primitive
    ? K
    : T[K] extends Record<string, unknown>
    ? `${K}.${DotPath<T[K]>}`
    : never;
}[keyof T & string];

export type TranslationDictionary = typeof en;
export type TranslationKey = DotPath<TranslationDictionary>;
export type TranslationParams = Record<string, string | number>;

const STORAGE_KEY = "algojava-web-lang";

const DICTIONARIES: Record<SiteLanguage, TranslationDictionary> = {
  en,
  uz,
};

function detectInitialLanguage(): SiteLanguage {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "uz" || stored === "en") {
      return stored;
    }
    const browserLang = (navigator.language || "").toLowerCase();
    return browserLang.startsWith("uz") ? "uz" : "en";
  } catch {
    return "en";
  }
}

function lookupNested(
  obj: Record<string, unknown>,
  keyPath: string
): string | null {
  let current: unknown = obj;
  for (const part of keyPath.split(".")) {
    if (typeof current !== "object" || current === null || !(part in current)) {
      return null;
    }
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === "string" ? current : null;
}

function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, token: string) =>
    Object.prototype.hasOwnProperty.call(params, token)
      ? String(params[token])
      : `{{${token}}}`
  );
}

export function translate(
  language: SiteLanguage,
  key: TranslationKey,
  params?: TranslationParams
): string {
  const dict = DICTIONARIES[language] as unknown as Record<string, unknown>;
  const fallback = DICTIONARIES.en as unknown as Record<string, unknown>;
  const raw = lookupNested(dict, key) ?? lookupNested(fallback, key) ?? key;
  return interpolate(raw, params);
}

interface I18nContextValue {
  language: SiteLanguage;
  setLanguage: (lang: SiteLanguage) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey, params?: TranslationParams) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] =
    useState<SiteLanguage>(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const setLanguage = useCallback((lang: SiteLanguage) => {
    setLanguageState(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === "uz" ? "en" : "uz"));
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: TranslationParams) =>
      translate(language, key, params),
    [language]
  );

  return (
    <I18nContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useTranslation must be used inside I18nProvider");
  }
  return ctx;
}
