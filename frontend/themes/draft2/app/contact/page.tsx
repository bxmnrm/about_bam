"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import ContactForm from "../../../draft3/app/contact/contact-form";
import styles from "../inner-page.module.css";

export default function ContactPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].contact;

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">{c.backHome}</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ {c.eyebrow} ✦</p>
        <h1>{c.headingLine1} {c.headingLine2}<span>♡</span></h1>
        <p>{c.intro}</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card} style={{ gridColumn: "1 / -1" }}>
          <ContactForm />
        </section>
        <section className={styles.card}>
          <span className={styles.cardIcon} aria-hidden="true">♡</span>
          <h2>{c.elsewhere}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            <a className={styles.cardLink} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
              GitHub {"\u2197\uFE0E"}
            </a>
            <a className={styles.cardLink} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              {siteContent[lang].nav.resume} {"\u2197\uFE0E"}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
