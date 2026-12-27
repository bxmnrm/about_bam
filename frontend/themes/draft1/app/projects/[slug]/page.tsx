"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudy from "../../../../../components/case-study";
import { useLanguage } from "../../../../../components/language-provider";
import { caseStudyContent } from "../../../../../lib/project-content";
import { useProjects } from "../../../../../lib/use-projects";
import LandingMotion from "../../../main_page/landing-motion";
import styles from "./project.module.css";

export default function ProjectPage({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const c = caseStudyContent[lang];
  const projects = useProjects();
  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[currentIndex];
  if (!project) notFound();

  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <LandingMotion>
      <main className={styles.casePage} data-case-study>
        <div className={styles.container}>
          <div className={styles.topBar} data-hero>
            <Link className={styles.backLink} href="/#projects">
              {c.page.backToSelected}
            </Link>
            <span className={styles.indexLabel}>
              {c.labels.caseStudy} / {String(currentIndex + 1).padStart(2, "0")} — {String(projects.length).padStart(2, "0")}
            </span>
          </div>

          <article className={styles.caseArticle} key={slug}>
            <CaseStudy project={project} styles={styles} />
          </article>

          {nextProject && nextProject.slug !== slug && (
            <section className={styles.nextSection} data-reveal aria-label={c.page.nextProject}>
              <span className={styles.kicker}>{c.page.nextProject}</span>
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
    </LandingMotion>
  );
}
