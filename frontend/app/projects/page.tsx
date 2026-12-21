import Link from "next/link";
import styles from "../inner-page.module.css";
import { projects } from "./projects";

export default function ProjectsPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">← Back to index</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>SELECTED WORK</p>
        <h1>ผลงานของฉัน</h1>
        <p>พื้นที่รวมโปรเจกต์ที่อยากเล่าให้ฟัง</p>
      </div>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <Link
            className={`${styles.card} ${styles[project.accent]}`}
            href={`/projects/${project.slug}`}
            key={project.slug}
          >
            <span className={styles.cardIcon} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <span className={styles.cardLink}>View case study ↗</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
