"use client";

import { useEffect, useRef, useState } from "react";
import { THEMES, useTheme, type ThemeId } from "./theme-provider";
import styles from "./theme-switcher.module.css";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.max(0, THEMES.findIndex((item) => item.id === theme));
  const activeTheme = THEMES[activeIndex];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(id: ThemeId, event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setTheme(id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    setOpen(false);
  }

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${open ? styles.open : ""}`}
      onMouseEnter={() => {
        window.dispatchEvent(new Event("portfolio:preload-themes"));
      }}
      onFocus={() => {
        window.dispatchEvent(new Event("portfolio:preload-themes"));
      }}
    >
      <div
        className={styles.menu}
        role="menu"
        aria-label="Switch portfolio theme"
        aria-hidden={!open}
      >
        {THEMES.map((item) => {
          const active = item.id === theme;
          return (
            <button
              key={item.id}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              tabIndex={open ? 0 : -1}
              className={`${styles.option} ${active ? styles.optionActive : ""}`}
              onClick={(event) => handleSelect(item.id, event)}
              title={`Draft ${item.short} — ${item.label}`}
            >
              <span
                className={styles.optionDot}
                aria-hidden="true"
                style={{
                  backgroundColor: item.swatch,
                  boxShadow: active ? `0 0 0 2px ${item.ring}` : undefined,
                }}
              />
              <span className={styles.optionMeta}>
                <span className={styles.optionLabel}>{item.label}</span>
                <span className={styles.optionCode}>{item.short}</span>
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Current theme: ${activeTheme.label}. Click to switch theme.`}
      >
        <span className={styles.swatchStack} aria-hidden="true">
          {THEMES.map((item) => (
            <span
              key={item.id}
              className={`${styles.stackDot} ${item.id === theme ? styles.stackDotActive : ""}`}
              style={{ backgroundColor: item.swatch }}
            />
          ))}
        </span>
        <span className={styles.triggerLabel}>{activeTheme.label}</span>
        <svg
          className={styles.chevron}
          width="10"
          height="10"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 7.5L6 4L9.5 7.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
