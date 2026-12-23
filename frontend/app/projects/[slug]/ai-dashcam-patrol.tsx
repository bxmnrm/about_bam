import type { Project } from "../projects";
import styles from "./project.module.css";

export default function AiDashcamPatrol({ project }: { project: Project }) {
  return (
    <>
      <div className={`${styles.cover} ${styles[project.accent]}`}>
        <span>SELECTED WORK / {project.category.toUpperCase()}</span>
        <img
          className={styles.coverImage}
          src="/projects/ai-dashcam-patrol/Macbook-Air-172.27.80.1.png"
          alt="AI Dashcam Patrol desktop dashboard preview"
        />
        <span>NARUMON — PORTFOLIO</span>
      </div>
      <div className={styles.story}>
        <div>
          <p className={styles.kicker}>CASE STUDY</p>
          <h1>{project.title}</h1>
        </div>
        <div><p>{project.summary}</p></div>
      </div>
      <dl className={styles.facts}>
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Tech Stack</dt><dd>{project.techStack ?? "—"}</dd></div>
        <div><dt>Year</dt><dd>{project.year ?? "—"}</dd></div>
        <div><dt>Industry</dt><dd>{project.industry}</dd></div>
      </dl>
      <section className={styles.work} aria-labelledby="preview-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>RESPONSIVE INTERFACE</p>
          <h2 id="preview-heading">Tablet &amp; mobile views</h2>
        </div>
        <div className={styles.previewGrid}>
          <figure className={styles.previewTablet}>
            <img
              src="/projects/ai-dashcam-patrol/iPad-PRO-11-172.27.80.1.png"
              alt="AI Dashcam Patrol tablet view showing search, risk summary cards, map, and bottom navigation"
            />
            <figcaption>Tablet view</figcaption>
          </figure>
          <figure className={styles.previewMobile}>
            <img
              src="/projects/ai-dashcam-patrol/iPhone-15-PRO-MAX-172.27.80.1.png"
              alt="AI Dashcam Patrol mobile view showing search, risk summary cards, map, and bottom navigation"
            />
            <figcaption>Mobile view</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.work} aria-labelledby="contributions-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>MY CONTRIBUTIONS</p>
          <h2 id="contributions-heading">What I built and tested</h2>
        </div>
        <div className={styles.workList}>
          <div><h3>Workflow &amp; UX/UI</h3><p>Planned the user journeys and interface experience for the application.</p></div>
          <div><h3>Frontend development</h3><p>Built and refined responsive screens, interactions, and visual states across the application.</p></div>
          <div><h3>Automated testing</h3><p>Added Vitest unit tests, Go unit and PostgreSQL-backed integration tests, and Playwright end-to-end tests for key user journeys and responsive views.</p></div>
          <div><h3>Test reliability</h3><p>Set up isolated test data and cleanup so end-to-end and integration runs do not use the development database.</p></div>
        </div>
      </section>
      <section className={styles.work} aria-labelledby="workflows-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>SYSTEM WORKFLOWS</p>
          <h2 id="workflows-heading">Core user journeys</h2>
        </div>
        <div className={styles.workList}>
          <div><h3>Overview &amp; Risk List</h3><p>View risk summaries, search by case or pole ID, and filter by risk level with synchronized map results.</p></div>
          <div><h3>Live Map</h3><p>Inspect risk locations on a map and open driving directions via Google Maps.</p></div>
          <div><h3>Video Upload &amp; Tracking</h3><p>Upload dashcam footage and track processing status from pending onward.</p></div>
          <div><h3>Role-Based Access</h3><p>Separate views and permissions for User, Admin, and Superadmin roles.</p></div>
        </div>
      </section>
    </>
  );
}
