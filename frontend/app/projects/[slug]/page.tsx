import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../projects";
import styles from "./project.module.css";

export const instant = false;

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className={styles.casePage} data-case-study>
      <header className={styles.topBar}>
        <Link href="/">Bam</Link>
        <Link href="/contact">Email ↗</Link>
        <Link href="/skills">Explorations</Link>
        <Link href="/about">Information</Link>
      </header>

      <div className={styles.caseLayout}>
        <aside className={styles.projectIndex} aria-label="Selected work">
          <div className={styles.indexHead}>
            <span>Name</span><span>Studio</span><span>Role</span><span>Industry</span>
          </div>
          {projects.map((item) => (
            <Link
              className={`${styles.indexRow} ${item.slug === slug ? styles.selected : ""}`}
              href={`/projects/${item.slug}`}
              key={item.slug}
              aria-current={item.slug === slug ? "page" : undefined}
            >
              <span>{item.title}</span>
              <span>Independent</span>
              <span>{item.role}</span>
              <span>{item.industry}</span>
            </Link>
          ))}
          <Link className={styles.backLink} href="/">← Back to index</Link>
        </aside>

        <article className={styles.casePanel} key={slug}>
          <div className={styles.panelHeader}>
            <span>{project.title}</span>
            <Link href="/" aria-label="Close project">Close ×</Link>
          </div>
          <div className={`${styles.cover} ${styles[project.accent]}`}>
            <span>SELECTED WORK / {project.category.toUpperCase()}</span>
            <strong>{project.title}</strong>
            <span>BAM — PORTFOLIO</span>
          </div>
          <div className={styles.story}>
            <div>
              <p className={styles.kicker}>CASE STUDY</p>
              <h1>{project.title}</h1>
            </div>
            <div>
              <p>{project.summary}</p>
              <p>This page is ready for the project brief, process, and results.</p>
            </div>
          </div>
          <dl className={styles.facts}>
            <div><dt>Studio</dt><dd>Independent</dd></div>
            <div><dt>Role</dt><dd>{project.role}</dd></div>
            <div><dt>Industry</dt><dd>{project.industry}</dd></div>
          </dl>
          <div className={styles.nextProject}>
            <span>Next project</span>
            <Link href={`/projects/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>
              {projects[(projects.indexOf(project) + 1) % projects.length].title} ↗
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
