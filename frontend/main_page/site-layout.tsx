"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./site-layout.module.css";

const NAV_ITEMS = [
  { label: "Intro", index: 0, href: "/" },
  { label: "About", index: 1, href: "/#about" },
  { label: "Skills", index: 2, href: "/#skills" },
  { label: "Exp", index: 3, href: "/#experience" },
  { label: "Projects", index: 4, href: "/#projects" },
  { label: "Contact", index: 5, href: "/#contact", cta: true },
];

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();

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
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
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
