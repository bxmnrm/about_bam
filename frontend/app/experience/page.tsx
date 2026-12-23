import Link from "next/link";
import styles from "../inner-page.module.css";

export default function ExperiencePage() {
  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Experience.</h1>
        <p>Cooperative education internship and project-based experience in web development, UX/UI, and automated testing.</p>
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
          </div>
        </section>

        <section className={styles.card}>
          <div>
            <p className={styles.meta}>PROJECT EXPERIENCE · 2026</p>
            <h2>AI Dashcam Patrol</h2>
            <Link className={styles.link} href="/projects/ai-dashcam-patrol">
              View case study ↗
            </Link>
          </div>
          <ul className={styles.list}>
            <li><strong>Workflow &amp; UX/UI:</strong> Planned user journeys and interface experience for inspecting vegetation risks near power lines from dashcam footage.</li>
            <li><strong>Frontend Development:</strong> Built and refined responsive React screens, interactions, and visual states.</li>
            <li><strong>Automated Testing:</strong> Added Vitest unit tests, Go unit and PostgreSQL-backed integration tests, and Playwright end-to-end tests for key user journeys and responsive views.</li>
            <li><strong>Test Reliability:</strong> Set up isolated test data and cleanup so end-to-end and integration runs do not affect the development database.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
