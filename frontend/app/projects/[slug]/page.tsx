import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import ProjectMotion from "../../../main_page/project-motion";
import { projects } from "../projects";
import type { Project } from "../projects";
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
              ← Back to story
            </Link>
            <span className={styles.indexLabel}>
              PROJECT {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <article key={slug}>
            <ProjectContent project={project} />
          </article>

          {nextProject && nextProject.slug !== slug && (
            <section className={styles.nextSection} aria-label="Next project">
              <span className={styles.kicker}>NEXT STOP</span>
              <Link className={`${styles.nextCard} ${styles[nextProject.accent]}`} href={`/projects/${nextProject.slug}`}>
                <div>
                  <span className={styles.nextCategory}>{nextProject.category.toUpperCase()}</span>
                  <h2>{nextProject.title}</h2>
                </div>
                <span className={styles.nextArrow}>View case study ↗</span>
              </Link>
            </section>
          )}
        </div>
      </main>
    </ProjectMotion>
  );
}
