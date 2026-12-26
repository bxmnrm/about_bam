"use client";

import Link from "next/link";
import { useLanguage } from "../../../../components/language-provider";
import { caseStudyContent } from "../../../../lib/project-content";
import { useProjects } from "../../../../lib/use-projects";
import styles from "../inner-page.module.css";

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const l = caseStudyContent[lang].listing;
  const projects = useProjects();

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">{l.back}</Link>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>✦ {l.eyebrow} ✦</p>
        <h1>{l.pastelHeading}<span>♡</span></h1>
        <p>{l.intro}</p>
      </div>
      <div className={styles.grid}>
        {projects.map((project) => (
          <Link className={`${styles.card} ${styles[project.accent]}`} href={`/projects/${project.slug}`} key={project.slug}>
            <span className={styles.cardIcon} aria-hidden="true">✿</span>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <span className={styles.cardLink}>{l.viewDetails} {"\u2197\uFE0E"}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
