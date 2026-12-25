import type { Project } from "../projects";
import styles from "./project.module.css";

export default function ProductionLineManagement({ project }: { project: Project }) {
  return (
    <>
      <div className={`${styles.cover} ${styles[project.accent]}`}>
        <span>SELECTED WORK / {project.category.toUpperCase()}</span>
        <img
          className={styles.coverImage}
          src="/projects/production-line-management/Macbook-Air-localhost.png"
          alt="Production Line & Maintenance System desktop dashboard preview"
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
              src="/projects/production-line-management/iPad-PRO-11-localhost.png"
              alt="Production Line & Maintenance System tablet view"
            />
            <figcaption>Tablet view</figcaption>
          </figure>
          <figure className={styles.previewMobile}>
            <img
              src="/projects/production-line-management/iPhone-15-PRO-MAX-localhost.png"
              alt="Production Line & Maintenance System mobile view"
            />
            <figcaption>Mobile view</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.work} aria-labelledby="contributions-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>MY CONTRIBUTIONS</p>
          <h2 id="contributions-heading">What I designed and built</h2>
        </div>
        <div className={styles.workList}>
          <div><h3>Workflow &amp; UX/UI</h3><p>Mapped out user workflows and designed clear, structured interfaces across multiple operational roles from station operators to commanders.</p></div>
          <div><h3>Frontend UI</h3><p>Implemented the user interface screens using Next.js, React, TypeScript, and Tailwind CSS for production logging, dashboards, and maintenance tracking.</p></div>
        </div>
      </section>
      <section className={styles.work} aria-labelledby="problem-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>SYSTEM OVERVIEW</p>
          <h2 id="problem-heading">Why it was built</h2>
        </div>
        <div className={styles.workList}>
          <div><h3>Paper-based bottleneck</h3><p>Station production records and machine downtime history relied on manual paper logs, causing delays, data entry errors, and limited real-time visibility.</p></div>
          <div><h3>Data consistency</h3><p>Applies a 5% acceptable variance check at weight-based stations to catch recording discrepancies and reduce cumulative error.</p></div>
          <div><h3>Traceability</h3><p>Supports historical lookup by date, time, and station so teams can review output, scrap, and machine breakdown records accurately.</p></div>
          <div><h3>Role-based dashboards</h3><p>Provides multi-level access for operators, supervisors, planning staff, admins, and commanders with overview dashboards for decision-making.</p></div>
        </div>
      </section>
    </>
  );
}
