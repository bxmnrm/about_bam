"use client";

import styles from "./site-layout.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link className={styles.logo} href="/" aria-label="Home, selected work" aria-current={pathname === "/" ? "page" : undefined}>
          Home
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>About</Link>
          <Link href="/skills" aria-current={pathname === "/skills" ? "page" : undefined}>Skills</Link>
          <Link href="/experience" aria-current={pathname === "/experience" ? "page" : undefined}>Experience</Link>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>Contact</Link>
        </nav>
      </header>
      {children}
      <footer className={styles.footer} aria-label="Contact channels">
        <span>© Narumon · Built with Next.js · TypeScript · Tailwind CSS · GSAP · Three.js</span>
        <div><Link href="/contact">Email</Link><a href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">GitHub</a><span>LinkedIn</span><span>Resume</span></div>
      </footer>
    </div>
  );
}
