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
          <div><h3>Workflow &amp; UX/UI</h3><p>Planned the user workflow and interface experience for the application, including how users move through authentication, video upload, and review tasks.</p></div>
          <div><h3>Frontend flows</h3><p>Reworked the login and three-step password reset pages, added password visibility controls, improved video upload progress, and adjusted key dialogs for dark mode.</p></div>
          <div><h3>Automated testing</h3><p>Added Vitest unit tests for interface, authentication, and routing behavior; Go unit and PostgreSQL-backed integration tests; and Playwright end-to-end tests for login, video upload, AI results, risk cases, and mobile views.</p></div>
          <div><h3>Test reliability</h3><p>Set up isolated test data and cleanup so end-to-end and integration runs do not use the development database.</p></div>
        </div>
      </section>
      <section className={styles.results} aria-labelledby="results-heading">
        <div><p className={styles.kicker}>TEST COVERAGE SNAPSHOT · DEC 2026</p><h2 id="results-heading">Quality across the stack</h2></div>
        <div className={styles.metrics}>
          <div><strong>183</strong><span>frontend unit tests passing</span></div>
          <div><strong>29</strong><span>Go test functions written</span></div>
          <div><strong>18</strong><span>Playwright spec files</span></div>
        </div>
      </section>
    </>
  );
}
