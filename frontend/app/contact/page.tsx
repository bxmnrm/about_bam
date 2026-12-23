import styles from "../inner-page.module.css";

export default function ContactPage() {
  return (
    <main className={styles.page} id="contact">
      <div className={styles.heading}>
        <h1>Let&apos;s build something together.</h1>
        <p>Open to new opportunities, collaborations, and conversations about technology.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <h2>WHO I AM</h2>
          <p>A developer interested in web development, software testing, and AI-powered applications.</p>
        </section>

        <section className={styles.card}>
          <h2>WHAT I DO</h2>
          <p>I build web applications and explore AI-assisted workflows through hands-on projects.</p>
        </section>

        <section className={styles.card}>
          <h2>HOW TO REACH ME</h2>
          <p>Email, GitHub, and LinkedIn links will be added when available.</p>
        </section>

        <section className={styles.card}>
          <h2>WHERE TO FIND ME</h2>
          <p>A downloadable resume will be added when available.</p>
        </section>
        
      </div>
    </main>
  );
}
