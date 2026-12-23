import styles from "../inner-page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Hi, I&apos;m Narumon.</h1>
        <p>A developer interested in web development, software testing, and AI-powered applications. Always learning, building, and exploring new technologies.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2>Background</h2>
          <p>I build web applications through hands-on projects and continue developing my skills with new technologies.</p>
        </section>
        <section className={styles.card}>
          <h2>Interests</h2>
          <p>I enjoy frontend and backend development, software quality, artificial intelligence, and solving real-world problems.</p>
        </section>
        <section className={styles.card}>
          <h2>How I Work</h2>
          <p>I learn by building, testing, and improving practical applications.</p>
        </section>
        <section className={styles.card}>
          <h2>What&apos;s Next</h2>
          <p>I want to grow as a developer building useful, reliable web and AI-powered applications.</p>
        </section>
      </div>
    </main>
  );
}
