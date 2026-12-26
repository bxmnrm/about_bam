"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "../inner-page.module.css";
import icons from "./about.module.css";

export default function AboutPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].about;

  return (
    <main className={styles.page}>
      <div
        className={styles.heading}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "clamp(28px, 4vw, 64px)",
          maxWidth: "1100px",
        }}
      >
        <div style={{ flex: "1 1 360px", minWidth: 0 }}>
          <h1>{c.heading}</h1>
          <p>{c.intro}</p>
        </div>
        <div
          style={{
            flex: "0 0 clamp(160px, 18vw, 220px)",
            margin: "0 auto",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
          }}
        >
          <img
            src="/profile/me-cutout.png"
            alt={c.heading}
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "300px",
              objectFit: "contain",
              display: "block",
              filter: "drop-shadow(0 0 24px rgba(255, 255, 255, 0.14)) drop-shadow(0 14px 28px rgba(0, 0, 0, 0.45))",
              pointerEvents: "none",
              userSelect: "none",
            }}
          />
        </div>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.background}`} aria-hidden="true" />{c.cards.background.title}</h2>
          <p>{c.cards.background.body}</p>
        </section>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.education}`} aria-hidden="true" />{c.cards.education.title}</h2>
          <div>
            <p>{c.cards.education.body}</p>
            <p className={styles.subtext}>{c.cards.education.subtext}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px" }}>
              <Link className={`${styles.link} ${icons.actionLink}`} href="/projects/production-line-management">
                {c.cards.education.link}
                <span className={`${icons.icon} ${icons.arrow}`} aria-hidden="true" />
              </Link>
              <a
                className={`${styles.link} ${icons.actionLink}`}
                href="/graduation-certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.cards.education.certificateLink}
                <span className={`${icons.icon} ${icons.arrow}`} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.process}`} aria-hidden="true" />{c.cards.process.title}</h2>
          <p>{c.cards.process.body}</p>
        </section>
        <section className={styles.card}>
          <h2 className={icons.sectionHeading}><span className={`${icons.icon} ${icons.goal}`} aria-hidden="true" />{c.cards.goal.title}</h2>
          <div>
            <p>{c.cards.goal.body}</p>
            <Link className={`${styles.link} ${icons.actionLink}`} href="/contact">
              {c.cards.goal.link}
              <span className={`${icons.icon} ${icons.arrow}`} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
