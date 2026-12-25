"use client";

import Link from "next/link";
import { useLanguage } from "../../../components/language-provider";
import { siteContent } from "../../../lib/content";
import styles from "./site-layout.module.css";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { lang } = useLanguage();
  const n = siteContent[lang].nav;

  return (
    <>
      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <nav className={styles.nav} aria-label="Main navigation">
            <Link href="/">{n.home}</Link>
            <Link href="/#about">{n.about}</Link>
            <Link href="/#skills">{n.skills}</Link>
            <Link href="/#experience">{n.experience}</Link>
            <Link href="/#projects">{n.projects}</Link>
            <Link className={styles.cta} href="/#contact">{n.contact}</Link>
          </nav>
        </header>
      </div>
      {children}
    </>
  );
}
