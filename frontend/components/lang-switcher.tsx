"use client";

import { useLanguage } from "./language-provider";
import styles from "./floating-controls.module.css";

export default function LangSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className={styles.langPill} role="group" aria-label="Switch language">
      <button
        type="button"
        className={`${styles.langBtn} ${lang === "en" ? styles.langActive : ""}`}
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        className={`${styles.langBtn} ${lang === "th" ? styles.langActive : ""}`}
        onClick={() => setLang("th")}
        aria-pressed={lang === "th"}
      >
        TH
      </button>
    </div>
  );
}
