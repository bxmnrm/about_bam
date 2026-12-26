"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { useLanguage } from "../../../../../components/language-provider";
import { siteContent } from "../../../../../lib/content";
import { caseStudyContent } from "../../../../../lib/project-content";
import { useProjects, type Project } from "../../../../../lib/use-projects";
import AiDashcamPatrol from "./ai-dashcam-patrol";
import ProductionLineManagement from "./production-line-management";
import ScholarshipManagement from "./scholarship-management";
import styles from "./project.module.css";

const projectComponents: Record<string, ComponentType<{ project: Project }>> = {
  "ai-dashcam-patrol": AiDashcamPatrol,
  "production-line-management": ProductionLineManagement,
  "scholarship-management": ScholarshipManagement,
};

export default function ProjectPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const c = caseStudyContent[lang];
  const h = siteContent[lang].home;
  const projects = useProjects();
  const project = projects.find((item) => item.slug === slug);
  const ProjectContent = projectComponents[slug];
  if (!project || !ProjectContent) notFound();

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
          <ProjectContent project={project} />
        </article>
      </div>
    </main>
  );
}
