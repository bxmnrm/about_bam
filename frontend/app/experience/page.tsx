import styles from "../inner-page.module.css";

export default function ExperiencePage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Experience.</h1>
        <p>Building web applications and exploring AI-powered tools through projects.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}><h2>Project-based Development Experience</h2><p>Developed full-stack web applications and responsive interfaces.</p></section>
        <section className={styles.card}><h2>APIs &amp; Data</h2><p>Designed and integrated REST APIs and worked with relational databases.</p></section>
        <section className={styles.card}><h2>Software Quality</h2><p>Implemented integration and end-to-end testing.</p></section>
        <section className={styles.card}><h2>AI &amp; Environments</h2><p>Explored AI integration and computer vision, and managed application environments with Docker.</p></section>
      </div>
    </main>
  );
}
