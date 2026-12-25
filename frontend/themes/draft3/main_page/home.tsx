"use client";

import Link from "next/link";
import { useLanguage } from "../../../components/language-provider";
import { siteContent } from "../../../lib/content";
import { useProjects } from "../../../lib/use-projects";
import styles from "./home.module.css";

export default function Home() {
  const { lang } = useLanguage();
  const h = siteContent[lang].home;
  const projects = useProjects();
  const slides = projects.map((project, index) => ({
    ...project,
    number: String(index + 1).padStart(2, "0"),
    href: `/projects/${project.slug}`,
  }));

  return (
    <main className={styles.gallery} data-gallery>
      <section className={styles.index} aria-label={h.projectsBadge}>
        <div className={styles.indexHead}>
          <span>{h.project}</span><span>{h.role}</span><span>{h.techStack}</span><span>{h.year}</span>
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
