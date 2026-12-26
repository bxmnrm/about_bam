"use client";

import Link from "next/link";
import { useLanguage } from "../../../components/language-provider";
import { siteContent } from "../../../lib/content";
import ContactForm from "../../draft3/app/contact/contact-form";
import { useProjects } from "../../../lib/use-projects";
import LandingMotion from "./landing-motion";
import styles from "./home.module.css";

export default function Home() {
  const { lang } = useLanguage();
  const c = siteContent[lang];
  const h = c.home;
  const projects = useProjects();

  return (
    <LandingMotion>
      <main className={styles.page}>
        <section className={`${styles.section} ${styles.hero}`} id="home">
          <span className={styles.label} data-hero>{h.introBadge}</span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "clamp(32px, 5vw, 72px)",
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
            }}
          >
            <div style={{ flex: "1 1 420px", minWidth: 0 }}>
              <p className={styles.label} data-hero>{h.portfolioRole}</p>
              <h1 data-hero>{h.heroGreeting} <em>{h.heroName}</em></h1>
              <p className={styles.lead} data-hero>{h.heroLead}</p>
              <p className={styles.muted} data-hero>{h.heroEdu}</p>
              <a className={styles.link} href="#projects" data-hero>{h.heroCta}</a>
            </div>
            <div
              data-hero
              style={{
                flex: "0 1 clamp(220px, 26vw, 340px)",
                margin: "0 auto",
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-end",
              }}
            >
              <img
                src="/profile/me-cutout.png"
                alt={h.heroName}
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "62svh",
                  objectFit: "contain",
                  display: "block",
                  filter: "drop-shadow(0 18px 34px rgba(15, 23, 42, 0.14))",
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              />
            </div>
          </div>
        </section>

        <section className={styles.section} id="about">
          <div data-reveal>
            <span className={styles.label}>{h.aboutBadge}</span>
            <h2>{h.aboutHeading1}<br />{h.aboutHeading2}</h2>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutItem} data-reveal>
              <h3>{c.about.cards.background.title}</h3>
              <p>{c.about.cards.background.body}</p>
            </div>
            <div className={styles.aboutItem} data-reveal>
              <h3>{c.about.cards.education.title}</h3>
              <p>{c.about.cards.education.body}</p>
              <p className={styles.subtext}>{c.about.cards.education.subtext}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
                <Link className={styles.inlineLink} href="/projects/production-line-management">
                  {c.about.cards.education.link} ↗
                </Link>
                <a
                  className={styles.inlineLink}
                  href="/graduation-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.about.cards.education.certificateLink} ↗
                </a>
              </div>
            </div>
            <div className={styles.aboutItem} data-reveal>
              <h3>{c.about.cards.process.title}</h3>
              <p>{c.about.cards.process.body}</p>
            </div>
            <div className={styles.aboutItem} data-reveal>
              <h3>{c.about.cards.goal.title}</h3>
              <p>{c.about.cards.goal.body}</p>
              <a className={styles.inlineLink} href="#contact">{c.about.cards.goal.link} ↗</a>
            </div>
          </div>
        </section>

        <section className={styles.section} id="skills">
          <div data-reveal>
            <span className={styles.label}>{h.skillsBadge}</span>
            <h2>{h.skillsHeading}</h2>
            <p className={styles.sectionIntro}>{c.skills.intro}</p>
          </div>
          <div className={styles.skillGroups}>
            {c.skills.sections.map((group) => (
              <div className={styles.skillGroup} key={group.id} data-reveal>
                <span className={styles.label}>{group.label.toUpperCase()}</span>
                <div className={styles.skills}>
                  {group.items.map((item) => (
                    <div className={styles.skill} key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section} id="experience">
          <div data-reveal>
            <span className={styles.label}>{h.expBadge}</span>
          </div>
          {c.experience.items.map((exp) => (
            <div className={styles.experienceCard} key={exp.org} data-reveal>
              <span className={styles.label}>{exp.meta}</span>
              <h3>{exp.org}</h3>
              <p>{exp.role}</p>
              <p className={styles.subtext}>{exp.subtext}</p>
              <Link className={styles.inlineLink} href={exp.linkHref}>
                {exp.linkLabel}
              </Link>
            </div>
          ))}
        </section>

        <section className={`${styles.section} ${styles.projects}`} id="projects">
          <div data-reveal>
            <span className={styles.label}>{h.projectsBadge}</span>
            <h2>{h.projectsHeading}</h2>
          </div>
          <div className={styles.projectList}>
            {projects.map((project, index) => (
              <article className={styles.project} key={project.slug} data-reveal>
                <div className={`${styles.visual} ${styles[project.accent]}`}>
                  <span>{h.featuredLabel} / {String(index + 1).padStart(3, "0")}</span>
                  <img
                    className={styles.visualImage}
                    src={project.coverImage}
                    alt={project.coverAlt}
                    data-parallax
                  />
                  <span>{project.category.toUpperCase()}</span>
                </div>
                <div className={styles.projectInfo}>
                  <span className={styles.label}>{project.category.toUpperCase()}</span>
                  <h3>{project.title}</h3>
                  <p className={styles.projectLead}>{project.summary}</p>
                  <dl className={styles.projectMeta}>
                    <div><dt>{h.role}</dt><dd>{project.role}</dd></div>
                    <div><dt>{h.techStack}</dt><dd>{project.techStack ?? "—"}</dd></div>
                    <div><dt>{h.year}</dt><dd>{project.year ?? "—"}</dd></div>
                    <div><dt>{h.industryLabel}</dt><dd>{project.industry}</dd></div>
                  </dl>
                  <Link className={styles.link} href={`/projects/${project.slug}`}>
                    {h.viewProject}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.contact}`} id="contact">
          <div data-reveal>
            <span className={styles.label}>{h.contactBadge}</span>
            <h2>{c.contact.headingLine1}<br /><em>{c.contact.headingLine2}</em></h2>
            <p>{c.contact.intro}</p>
          </div>
          <div className={styles.contactGrid} data-reveal>
            <ContactForm />
            <div className={styles.contactAside}>
              <span className={styles.label}>{c.contact.elsewhere}</span>
              <a className={styles.inlineLink} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a className={styles.inlineLink} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                {c.nav.resume} ↗
              </a>
              <p style={{ marginTop: "12px", fontSize: "12px", opacity: 0.65 }}>
                Built with Next.js · TypeScript · Tailwind CSS · GSAP · Three.js
              </p>
            </div>
          </div>
        </section>
      </main>
    </LandingMotion>
  );
}
