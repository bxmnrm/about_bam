"use client";

import { createElement, lazy, Suspense, type ComponentType } from "react";
import { useTheme } from "./theme-provider";

type Loader<P> = () => Promise<{ default: ComponentType<P> }>;

type ThemeSources<P> = {
  draft1: Loader<P>;
  draft2: Loader<P>;
  /** Default theme: bundled eagerly so it is server-rendered with no flash. */
  draft3: ComponentType<P>;
};

function whenIdle(task: () => void) {
  if (typeof window === "undefined") return;
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
  if (idle) idle(task);
  else window.setTimeout(task, 1500);
}

/**
 * Builds a component that renders the variant for the active theme.
 * Draft 1 / Draft 2 (GSAP, Lenis, etc.) are code-split and preloaded when the
 * browser is idle so switching themes stays instant.
 */
export function createThemed<P extends object>(sources: ThemeSources<P>): ComponentType<P> {
  const Draft1 = lazy(sources.draft1);
  const Draft2 = lazy(sources.draft2);
  const Draft3 = sources.draft3;

  whenIdle(() => {
    void sources.draft1().catch(() => {});
    void sources.draft2().catch(() => {});
  });

  if (typeof window !== "undefined") {
    let preloaded = false;
    window.addEventListener(
      "portfolio:preload-themes",
      () => {
        if (preloaded) return;
        preloaded = true;
        void sources.draft1().catch(() => {});
        void sources.draft2().catch(() => {});
      },
      { once: true }
    );
  }

  return function Themed(props: P) {
    const { theme } = useTheme();
    if (theme === "draft3") return createElement(Draft3, props);
    const Variant = (theme === "draft1" ? Draft1 : Draft2) as ComponentType<P>;
    return <Suspense fallback={null}>{createElement(Variant, props)}</Suspense>;
  };
}
