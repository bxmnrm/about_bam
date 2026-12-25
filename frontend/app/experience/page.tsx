import Link from "next/link";
import styles from "../inner-page.module.css";

export default function ExperiencePage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Experience.</h1>
        <p>Cooperative education internship experience in web development, UX/UI, and automated testing.</p>
      </div>
      <div className={styles.grid}>
        <section className={styles.card}>
          <div>
            <p className={styles.meta}>INTERNSHIP / CO-OP · OCT 2026 – JAN 2027</p>
            <h2>Provincial Electricity Authority, Region 3 (Northeastern) — PEA NE3</h2>
          </div>
          <div>
            <p>Cooperative Education Student · Computer &amp; Network Department</p>
            <p className={styles.subtext}>การไฟฟ้าส่วนภูมิภาค เขต 3 (ภาคตะวันออกเฉียงเหนือ) จังหวัดนครราชสีมา · 05/10/2026 – 22/01/2027</p>
            <Link className={styles.link} href="/projects/ai-dashcam-patrol">
              View AI Dashcam Patrol case study ↗
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
