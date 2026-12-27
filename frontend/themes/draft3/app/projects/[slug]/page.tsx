"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudy from "../../../../../components/case-study";
import { useLanguage } from "../../../../../components/language-provider";
import { siteContent } from "../../../../../lib/content";
import { caseStudyContent } from "../../../../../lib/project-content";
import { useProjects } from "../../../../../lib/use-projects";
import styles from "./project.module.css";

export default function ProjectPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const c = caseStudyContent[lang];
  const h = siteContent[lang].home;
  const projects = useProjects();
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className={styles.casePage} data-case-study>
      <div className={styles.caseLayout}>
        <aside className={styles.projectIndex} aria-label={c.page.selectedWorkAria}>
          <div className={styles.indexHead}>
            <span>{h.project}</span><span>{h.role}</span><span>{h.techStack}</span><span>{h.year}</span>
          </div>
          {projects.map((item) => (
            <Link
              className={`${styles.indexRow} ${item.slug === slug ? styles.selected : ""}`}
              href={`/projects/${item.slug}`}
              key={item.slug}
              aria-current={item.slug === slug ? "page" : undefined}
            >
              <span>{item.title}</span>
              <span>{item.role}</span>
              <span>{item.techStack ?? "—"}</span>
              <span>{item.year ?? "—"}</span>
            </Link>
          ))}
        </aside>

        <article className={styles.casePanel} key={slug}>
          <div className={styles.panelHeader}>
            <span>{project.title}</span>
            <Link href="/" aria-label={c.page.closeAria}>{c.page.close}</Link>
          </div>
          <CaseStudy project={project} styles={styles} />
        </article>
      </div>
    </main>
  );
}
