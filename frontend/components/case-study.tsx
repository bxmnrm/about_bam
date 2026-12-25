"use client";

import { useLanguage } from "./language-provider";
import { caseStudyContent } from "../lib/project-content";
import type { Project } from "../lib/use-projects";

type Styles = { readonly [key: string]: string };

const IMAGE_FILES: Record<string, { desktop: string; tablet: string; mobile: string }> = {
  "ai-dashcam-patrol": {
    desktop: "/projects/ai-dashcam-patrol/Macbook-Air-172.27.80.1.png",
    tablet: "/projects/ai-dashcam-patrol/iPad-PRO-11-172.27.80.1.png",
    mobile: "/projects/ai-dashcam-patrol/iPhone-15-PRO-MAX-172.27.80.1.png",
  },
  "production-line-management": {
    desktop: "/projects/production-line-management/Macbook-Air-localhost.png",
    tablet: "/projects/production-line-management/iPad-PRO-11-localhost.png",
    mobile: "/projects/production-line-management/iPhone-15-PRO-MAX-localhost.png",
  },
};

export default function CaseStudy({ project, styles }: { project: Project; styles: Styles }) {
  const { lang } = useLanguage();
  const c = caseStudyContent[lang];
  const slugContent = c.slugs[project.slug];
  const images = IMAGE_FILES[project.slug];
  if (!slugContent || !images) return null;

  return (
    <>
      <div className={`${styles.cover} ${styles[project.accent]}`}>
        <span>{c.labels.selectedWork} / {project.category.toUpperCase()}</span>
        <img className={styles.coverImage} src={images.desktop} alt={slugContent.alt.desktop} />
        <span>{c.labels.portfolioTag}</span>
      </div>
      <div className={styles.story}>
        <div>
          <p className={styles.kicker}>{c.labels.caseStudy}</p>
          <h1>{project.title}</h1>
        </div>
        <div><p>{project.summary}</p></div>
      </div>
      <dl className={styles.facts}>
        <div><dt>{c.labels.role}</dt><dd>{project.role}</dd></div>
        <div><dt>{c.labels.techStack}</dt><dd>{project.techStack ?? "—"}</dd></div>
        <div><dt>{c.labels.year}</dt><dd>{project.year ?? "—"}</dd></div>
        <div><dt>{c.labels.industry}</dt><dd>{project.industry}</dd></div>
      </dl>
      <section className={styles.work} aria-labelledby="preview-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>{c.labels.responsiveKicker}</p>
          <h2 id="preview-heading">{c.labels.responsiveTitle}</h2>
        </div>
        <div className={styles.previewGrid}>
          <figure className={styles.previewTablet}>
            <img src={images.tablet} alt={slugContent.alt.tablet} />
            <figcaption>{c.labels.tabletView}</figcaption>
          </figure>
          <figure className={styles.previewMobile}>
            <img src={images.mobile} alt={slugContent.alt.mobile} />
            <figcaption>{c.labels.mobileView}</figcaption>
          </figure>
        </div>
      </section>
      <section className={styles.work} aria-labelledby="contributions-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>{c.labels.contributionsKicker}</p>
          <h2 id="contributions-heading">{slugContent.contributionsTitle}</h2>
        </div>
        <div className={styles.workList}>
          {slugContent.contributions.map((item) => (
            <div key={item.t}><h3>{item.t}</h3><p>{item.d}</p></div>
          ))}
        </div>
      </section>
      <section className={styles.work} aria-labelledby="flows-heading">
        <div className={styles.workHeading}>
          <p className={styles.kicker}>{slugContent.flowKicker}</p>
          <h2 id="flows-heading">{slugContent.flowTitle}</h2>
        </div>
        <div className={styles.workList}>
          {slugContent.flows.map((item) => (
            <div key={item.t}><h3>{item.t}</h3><p>{item.d}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
