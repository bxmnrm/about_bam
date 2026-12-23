"use client";

import styles from "./site-layout.module.css";
import Link from "next/link";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <header className={styles.header}>
        <Link className={styles.logo} href="/" aria-label="Narumon, home">
          Bam
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/#about">About</Link>
          <Link href="/#skills">Skills</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>
      {children}
    </>
  );
}
