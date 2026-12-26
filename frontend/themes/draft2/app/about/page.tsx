"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "../inner-page.module.css";

export default function AboutPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].about;

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">{c.backHome}</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ {c.eyebrow} ✦</p>
        <h1>{c.heading}<span>♡</span></h1>
        <p>{c.intro}</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">✿</span>
          <h2>{c.cards.background.title}</h2>
          <p>{c.cards.background.body}</p>
        </section>
        <section className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">♡</span>
          <h2>{c.cards.education.title}</h2>
          <p>{c.cards.education.body}</p>
          <p style={{ marginTop: 6, fontSize: 13, opacity: 0.78 }}>{c.cards.education.subtext}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
            <Link className={styles.cardLink} href="/projects/production-line-management">{c.cards.education.link} {"\u2197\uFE0E"}</Link>
            <a
              className={styles.cardLink}
              href="/graduation-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              {c.cards.education.certificateLink} {"\u2197\uFE0E"}
            </a>
          </div>
        </section>
        <section className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">✧</span>
          <h2>{c.cards.process.title}</h2>
          <p>{c.cards.process.body}</p>
        </section>
        <section className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">★</span>
          <h2>{c.cards.goal.title}</h2>
          <p>{c.cards.goal.body}</p>
          <Link className={styles.cardLink} href="/contact">{c.cards.goal.link} {"\u2197\uFE0E"}</Link>
        </section>
      </div>
    </main>
  );
}
