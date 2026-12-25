"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type LanguageId = "en" | "th";

const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG: LanguageId = "en";

function isLanguageId(value: string | null | undefined): value is LanguageId {
  return value === "en" || value === "th";
}

type LanguageContextValue = {
  lang: LanguageId;
  setLang: (next: LanguageId) => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
});

export function LanguageProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [lang, setLangState] = useState<LanguageId>(DEFAULT_LANG);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initial = isLanguageId(saved) ? saved : DEFAULT_LANG;
    setLangState(initial);
    document.documentElement.lang = initial;
  }, []);

  function setLang(next: LanguageId) {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
