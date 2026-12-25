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
      <div className={styles.heading}>
        <h1>{c.heading}</h1>
        <p>{c.intro}</p>
      </div>
      <div className={styles.grid}>
        {c.items.map((item) => (
          <section className={styles.card} key={item.org}>
            <div>
              <p className={styles.meta}>{item.meta}</p>
              <h2>{item.org}</h2>
            </div>
            <div>
              <p>{item.role}</p>
              <p className={styles.subtext}>{item.subtext}</p>
              <Link className={styles.link} href={item.linkHref}>
                {item.linkLabel}
              </Link>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
