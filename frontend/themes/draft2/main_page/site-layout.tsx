"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../../../components/language-provider";
import { siteContent } from "../../../lib/content";
import styles from "./site-layout.module.css";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const n = siteContent[lang].nav;

  const navItems = [
    { key: "intro", label: n.intro, index: 0, href: "/" },
    { key: "about", label: n.about, index: 1, href: "/#about" },
    { key: "skills", label: n.skills, index: 2, href: "/#skills" },
    { key: "exp", label: n.expShort, index: 3, href: "/#experience" },
    { key: "projects", label: n.projects, index: 4, href: "/#projects" },
    { key: "contact", label: n.contact, index: 5, href: "/#contact", cta: true },
  ];

  function handleNavClick(event: React.MouseEvent<HTMLAnchorElement>, index: number) {
    if (pathname !== "/") return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("story-jump", { detail: index }));
  }

  return (
    <>
      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <nav className={styles.nav} aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={item.cta ? styles.cta : undefined}
                onClick={(event) => handleNavClick(event, item.index)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
      </div>
      {children}
    </>
  );
}
