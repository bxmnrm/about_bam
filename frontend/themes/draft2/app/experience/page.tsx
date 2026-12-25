"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "../inner-page.module.css";

export default function ExperiencePage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].experience;

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">{c.backHome}</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ {c.eyebrow} ✦</p>
        <h1>{c.heading}<span>♡</span></h1>
        <p>{c.intro}</p>
      </div>
      <div className={styles.grid}>
        {c.items.map((item) => (
          <section className={styles.card} key={item.org}>
            <span className={styles.cardIcon} aria-hidden="true">✿</span>
            <p className={styles.eyebrow}>{item.meta}</p>
            <h2>{item.org}</h2>
            <p>{item.role}</p>
            <p style={{ marginTop: 6, fontSize: 13, opacity: 0.78 }}>{item.subtext}</p>
            <Link className={styles.cardLink} href={item.linkHref}>{item.linkLabel}</Link>
          </section>
        ))}
      </div>
    </main>
  );
}
