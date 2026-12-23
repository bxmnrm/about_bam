import type { Project } from "../projects";
import styles from "./project.module.css";

export default function AiDashcamPatrol({ project }: { project: Project }) {
  return (
    <>
      <div className={`${styles.cover} ${styles[project.accent]}`}>
        <span>SELECTED WORK / {project.category.toUpperCase()}</span>
        <strong>{project.title}</strong>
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
    </>
  );
}
