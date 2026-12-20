import styles from "./site-layout.module.css";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <header className={styles.header}>
        <a className={styles.logo} href="#top" aria-label="Bam, back to top">
          bam<span>♡</span>
        </a>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/projects">my work</a>
          <a href="/about">about me</a>
          <a className={styles.navContact} href="/contact">
            say hello <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>
      {children}
      <footer className={styles.footer}>
        <span>© 2026 bam ♡ made with care</span>
        <a href="#top">back to top ↑</a>
      </footer>
    </>
  );
}
