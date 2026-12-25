"use client";

import styles from "./site-layout.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../../../components/language-provider";
import { siteContent } from "../../../lib/content";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const n = siteContent[lang].nav;

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link className={styles.logo} href="/" aria-label="Home, selected work" aria-current={pathname === "/" ? "page" : undefined}>
          {n.home}
        </Link>
        <nav className={styles.nav} aria-label="Main navigation">
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>{n.about}</Link>
          <Link href="/skills" aria-current={pathname === "/skills" ? "page" : undefined}>{n.skills}</Link>
          <Link href="/experience" aria-current={pathname === "/experience" ? "page" : undefined}>{n.experience}</Link>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>{n.contact}</Link>
        </nav>
      </header>
      {children}
      <footer className={styles.footer} aria-label="Contact channels">
        <span>© Narumon · Built with Next.js · TypeScript · Tailwind CSS · GSAP · Three.js</span>
        <div>
          <Link href="/contact">{n.email}</Link>
          <a href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">{n.github}</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">{n.resume}</a>
        </div>
      </footer>
    </div>
  );
}
