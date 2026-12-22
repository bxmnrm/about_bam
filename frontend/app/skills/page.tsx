import styles from "../inner-page.module.css";

export default function SkillsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Skills.</h1>
        <p>Technologies and tools I work with.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2>Frontend</h2>
          <p>React, Next.js, CSS</p>
        </section>
        <section className={styles.card}>
          <h2>Backend &amp; Database</h2>
          <p>Go, PostgreSQL</p>
        </section>
        <section className={styles.card}>
          <h2>Programming &amp; Testing</h2>
          <p>Python, software testing</p>
        </section>
      </div>
    </main>
  );
}
