import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";
import type { Project } from "../projects";
import type { ComponentType } from "react";
import AiDashcamPatrol from "./ai-dashcam-patrol";
import ProductionLineManagement from "./production-line-management";
import styles from "./project.module.css";

export const instant = false;

const projectComponents: Record<string, ComponentType<{ project: Project }>> = {
  "ai-dashcam-patrol": AiDashcamPatrol,
  "production-line-management": ProductionLineManagement,
};

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const ProjectContent = projectComponents[slug];
  if (!project || !ProjectContent) notFound();

  return (
    <main className={styles.casePage} data-case-study>
      <div className={styles.caseLayout}>
        <aside className={styles.projectIndex} aria-label="Selected work">
          <div className={styles.indexHead}>
            <span>Project</span><span>Role</span><span>Tech Stack</span><span>Year</span>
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
            <Link href="/" aria-label="Close project">Close ×</Link>
          </div>
          <ProjectContent project={project} />
        </article>
      </div>
    </main>
  );
}
