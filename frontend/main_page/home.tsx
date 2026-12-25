import Link from "next/link";
import { projects } from "../app/projects/projects";
import styles from "./home.module.css";

const slides = projects.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
  href: `/projects/${project.slug}`,
}));

export default function Home() {
  return (
    <main className={styles.gallery} data-gallery>
      <section className={styles.index} aria-label="Selected projects">
        <div className={styles.indexHead}>
          <span>Project</span><span>Role</span><span>Tech Stack</span><span>Year</span>
        </div>
        {slides.map((item) => (
          <Link
            className={styles.indexRow}
            href={item.href}
            key={item.number}
          >
            <span className={styles.indexTitle}>{item.title}</span>
            <span className={styles.indexRole}>{item.role}</span>
            <span className={styles.indexStack}>{item.techStack ?? "—"}</span>
            <span className={styles.indexYear}>{item.year ?? "—"}</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
