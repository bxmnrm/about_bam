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
      <div className={styles.nextProject}>
        <span>My contributions</span>
        <span>Full-stack web development · API and database integration · Responsive interface development · Software testing · AI workflow integration</span>
      </div>
    </>
  );
}
