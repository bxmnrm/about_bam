"use client";

import { createElement, lazy, Suspense, type ComponentType } from "react";
import { useTheme } from "./theme-provider";

type Loader<P> = () => Promise<{ default: ComponentType<P> }>;

type ThemeSources<P> = {
  /** Default theme: bundled eagerly so it is server-rendered with no flash. */
  draft1: ComponentType<P>;
  draft2: Loader<P>;
  draft3: Loader<P>;
};

function whenIdle(task: () => void) {
  if (typeof window === "undefined") return;
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
  if (idle) idle(task);
  else window.setTimeout(task, 1500);
}

/**
 * Builds a component that renders the variant for the active theme.
 * Draft 2 / Draft 3 are code-split and preloaded when the browser is idle so
 * switching themes stays instant, while the default theme (Draft 1) renders eagerly.
 */
export function createThemed<P extends object>(sources: ThemeSources<P>): ComponentType<P> {
  const Draft1 = sources.draft1;
  const Draft2 = lazy(sources.draft2);
  const Draft3 = lazy(sources.draft3);

  whenIdle(() => {
    void sources.draft2().catch(() => {});
    void sources.draft3().catch(() => {});
  });

  if (typeof window !== "undefined") {
    let preloaded = false;
    window.addEventListener(
      "portfolio:preload-themes",
      () => {
        if (preloaded) return;
        preloaded = true;
        void sources.draft2().catch(() => {});
        void sources.draft3().catch(() => {});
      },
      { once: true }
    );
  }

  return function Themed(props: P) {
    const { theme } = useTheme();
    if (theme === "draft1") return createElement(Draft1, props);
    const Variant = (theme === "draft2" ? Draft2 : Draft3) as ComponentType<P>;
    return <Suspense fallback={null}>{createElement(Variant, props)}</Suspense>;
  };
}
