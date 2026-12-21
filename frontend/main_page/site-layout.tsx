"use client";

import styles from "./site-layout.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();

  if (pathname === "/" || pathname.startsWith("/projects/")) {
    return <>{children}</>;
  }

  return (
    <>
      <header className={styles.header}>
        <Link className={styles.logo} href="/" aria-label="Bam, back to top">
          Bam
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/projects">Work</Link>
          <Link href="/about">Information</Link>
          <Link href="/skills">Skills</Link>
          <Link className={styles.navContact} href="/contact">
            Email <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </header>
      {children}
      <footer className={styles.footer}>
        <span>© 2026 Bam</span>
        <Link href="/">Back to index ↑</Link>
      </footer>
    </>
  );
}
