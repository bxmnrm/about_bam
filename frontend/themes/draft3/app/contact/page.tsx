"use client";

import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import ContactForm from "./contact-form";
import styles from "./contact.module.css";

export default function ContactPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].contact;

  return (
    <main className={styles.page} id="contact">
      <div className={styles.intro}>
        <h1>{c.headingLine1}<br /><span>{c.headingLine2}</span></h1>
        <p>{c.intro}</p>
      </div>
      <div className={styles.content}>
        <ContactForm />
        <div className={styles.links}>
          <span className={styles.eyebrow}>{c.elsewhere}</span>
          <a className={styles.link} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
            GitHub {"\u2197\uFE0E"}
          </a>
          <a className={styles.link} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            {siteContent[lang].nav.resume} {"\u2197\uFE0E"}
          </a>
        </div>
      </div>
    </main>
  );
}
