"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type ThemeId = "draft1" | "draft2" | "draft3";

export type ThemeOption = {
  id: ThemeId;
  short: string;
  label: string;
  swatch: string;
  ring: string;
};

export const THEMES: ThemeOption[] = [
  { id: "draft1", short: "01", label: "Pastel", swatch: "#0d9488", ring: "#99f6e4" },
  { id: "draft2", short: "02", label: "Slide", swatch: "#f2609e", ring: "#fbcfe8" },
  { id: "draft3", short: "03", label: "Minimal", swatch: "#f1f0ed", ring: "#525252" },
];

const STORAGE_KEY = "portfolio-theme";
const DEFAULT_THEME: ThemeId = "draft1";

type TransitionOrigin = { x: number; y: number };

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function isThemeId(value: string | null | undefined): value is ThemeId {
  return value === "draft1" || value === "draft2" || value === "draft3";
}

function readTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const fromDom = document.documentElement.dataset.theme;
  if (isThemeId(fromDom)) return fromDom;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isThemeId(saved)) return saved;
  } catch {
    // Ignore storage errors (private browsing, etc.)
  }
  return DEFAULT_THEME;
}

const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  function handleStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY || !isThemeId(event.newValue)) return;
    document.documentElement.dataset.theme = event.newValue;
    listener();
  }
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

type ThemeContextValue = {
  theme: ThemeId;
  setTheme: (next: ThemeId, origin?: TransitionOrigin) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
});

export function ThemeProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => DEFAULT_THEME);

  function applyTheme(next: ThemeId) {
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors (private browsing, etc.)
    }
    flushSync(() => {
      notifyListeners();
    });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }

  function setTheme(next: ThemeId, origin?: TransitionOrigin) {
    if (next === theme) return;

    const doc = document as DocumentWithViewTransition;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!doc.startViewTransition || reducedMotion || !origin) {
      applyTheme(next);
      return;
    }

    const { x, y } = origin;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      applyTheme(next);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Fallback silently if transition is interrupted
      });
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
