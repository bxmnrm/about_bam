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
          <p>React · Next.js · JavaScript · CSS</p>
        </section>
        <section className={styles.card}>
          <h2>Backend</h2>
          <p>Go · REST API · Python</p>
        </section>
        <section className={styles.card}>
          <h2>Database</h2>
          <p>PostgreSQL</p>
        </section>
        <section className={styles.card}>
          <h2>Software Testing</h2>
          <p>Playwright · Vitest · Postman</p>
        </section>
        <section className={styles.card}>
          <h2>DevOps &amp; Tools</h2>
          <p>Docker · Git · GitHub · Nginx</p>
        </section>
        <section className={styles.card}>
          <h2>AI &amp; Computer Vision</h2>
          <p>PyTorch · OpenCV · Roboflow</p>
        </section>
      </div>
    </main>
  );
}
