"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

export type LanguageId = "en" | "th";

const STORAGE_KEY = "portfolio-lang";
const DEFAULT_LANG: LanguageId = "en";
const CHANGE_EVENT = "portfolio-lang-change";

function isLanguageId(value: string | null | undefined): value is LanguageId {
  return value === "en" || value === "th";
}

function getClientSnapshot(): LanguageId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isLanguageId(saved) ? saved : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function getServerSnapshot(): LanguageId {
  return DEFAULT_LANG;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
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
  const lang = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: LanguageId) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = next;
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
