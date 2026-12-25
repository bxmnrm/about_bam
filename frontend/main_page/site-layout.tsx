"use client";

import styles from "./site-layout.module.css";
import Link from "next/link";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <nav className={styles.nav} aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/#skills">Skills</Link>
            <Link href="/#experience">Experience</Link>
            <Link href="/#projects">Projects</Link>
            <Link className={styles.cta} href="/#contact">Contact</Link>
          </nav>
        </header>
      </div>
      {children}
    </>
  );
}
