"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { useLanguage } from "../../../../../components/language-provider";
import { caseStudyContent } from "../../../../../lib/project-content";
import { useProjects, type Project } from "../../../../../lib/use-projects";
import ProjectMotion from "../../../main_page/project-motion";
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
  const projects = useProjects();
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[currentIndex];
  const ProjectContent = projectComponents[slug];
  if (!project || !ProjectContent) notFound();

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <ProjectMotion>
      <main className={styles.casePage} data-case-study>
        <div className={styles.container}>
          <div className={styles.topBar}>
            <Link className={styles.backLink} href="/">
              {c.page.backToStory}
            </Link>
            <span className={styles.indexLabel}>
              {c.page.projectLabel} {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <article key={slug}>
            <ProjectContent project={project} />
          </article>

          {nextProject && nextProject.slug !== slug && (
            <section className={styles.nextSection} aria-label={c.page.nextStop}>
              <span className={styles.kicker}>{c.page.nextStop}</span>
              <Link className={`${styles.nextCard} ${styles[nextProject.accent]}`} href={`/projects/${nextProject.slug}`}>
                <div>
                  <span className={styles.nextCategory}>{nextProject.category.toUpperCase()}</span>
                  <h2>{nextProject.title}</h2>
                </div>
                <span className={styles.nextArrow}>{c.page.viewCaseStudy}</span>
              </Link>
            </section>
          )}
        </div>
      </main>
    </ProjectMotion>
  );
}
