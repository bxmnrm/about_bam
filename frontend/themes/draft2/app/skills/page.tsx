"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "../inner-page.module.css";

const icons = ["✿", "♡", "✧"];

export default function SkillsPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].skills;

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">{c.backHome}</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ {c.eyebrow} ✦</p>
        <h1>{c.heading}<span>♡</span></h1>
        <p>{c.intro}</p>
      </div>
      <div className={styles.grid}>
        {c.sections.map((section, idx) => (
          <section className={styles.card} key={section.id}>
            <span className={styles.cardIcon} aria-hidden="true">{icons[idx % icons.length]}</span>
            <h2>{section.label}</h2>
            <p style={{ marginBottom: 10 }}>{section.intro}</p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
              {section.items.map((item) => (
                <li key={item.title} style={{ fontSize: 14 }}>
                  <strong>{item.title}</strong> — {item.detail}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
