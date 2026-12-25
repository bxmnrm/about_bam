import Link from "next/link";
import ContactForm from "../app/contact/contact-form";
import { projects } from "../app/projects/projects";
import LandingMotion from "./landing-motion";
import styles from "./home.module.css";

const skillGroups = [
  {
    id: "technical",
    label: "Technical Skills",
    items: [
      { title: "Frontend", detail: "React · Next.js · TypeScript · JavaScript · Tailwind CSS · CSS · GSAP · Three.js" },
      { title: "Backend", detail: "Go · REST API · Python" },
      { title: "Database", detail: "SQL · PostgreSQL · SQLite" },
      { title: "Software Testing", detail: "Playwright · Vitest · Postman" },
      { title: "DevOps & Tools", detail: "Docker · Git · GitHub · Nginx · Vercel" },
      { title: "AI & Computer Vision", detail: "PyTorch · OpenCV · Roboflow" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: [
      { title: "Thai", detail: "Native" },
      { title: "English", detail: "Level to be added" },
    ],
  },
  {
    id: "soft",
    label: "Soft Skills",
    items: [
      { title: "Problem Solving", detail: "Break down problems and build practical solutions through projects." },
      { title: "Attention to Detail", detail: "Test important workflows and refine what needs improvement." },
      { title: "Adaptability", detail: "Learn unfamiliar tools by using them in real work." },
    ],
  },
];

export default function Home() {
  return (
    <LandingMotion>
    <main className={styles.page}>
      <section className={`${styles.section} ${styles.hero}`} id="home">
        <span className={styles.label} data-hero>01 / INTRODUCTION</span>
        <div>
          <p className={styles.label} data-hero>SOFTWARE DEVELOPER PORTFOLIO</p>
          <h1 data-hero>Hi, I&apos;m <em>Narumon.</em></h1>
          <p className={styles.lead} data-hero>
            I build web applications with a focus on clear user experiences and reliable software. I&apos;m especially interested in web development, business analysis, testing, and practical uses of AI.
          </p>
          <p className={styles.muted} data-hero>Computer Engineering · Suranaree University of Technology (SUT)</p>
          <a className={styles.link} href="#projects" data-hero>Explore my work ↗</a>
        </div>
      </section>

      <section className={styles.section} id="about">
        <div data-reveal>
          <span className={styles.label}>02 / ABOUT ME</span>
          <h2>Building things<br />that matter.</h2>
        </div>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutItem} data-reveal>
            <h3>My Background</h3>
            <p>I learn by turning ideas into working applications. Across my projects, I&apos;ve explored interface design, frontend development, and testing to make software useful and dependable.</p>
          </div>
          <div className={styles.aboutItem} data-reveal>
            <h3>Education</h3>
            <p>Computer Engineering · Suranaree University of Technology (SUT)</p>
            <p className={styles.subtext}>2023 – Present (Expected Graduation: 2027) · GPAX: 3.26</p>
            <Link className={styles.inlineLink} href="/projects/production-line-management">
              Capstone: Production Line &amp; Maintenance System ↗
            </Link>
          </div>
          <div className={styles.aboutItem} data-reveal>
            <h3>How I Work</h3>
            <p>I start by understanding the problem, build an interface people can use, then test and refine it based on what I find.</p>
          </div>
          <div className={styles.aboutItem} data-reveal>
            <h3>What&apos;s Next</h3>
            <p>I&apos;m looking to grow as a developer and contribute to useful web and AI-powered applications.</p>
            <a className={styles.inlineLink} href="#contact">Get in touch ↗</a>
          </div>
        </div>
      </section>

      <section className={styles.section} id="skills">
        <div data-reveal>
          <span className={styles.label}>03 / SKILLS</span>
          <h2>Tools I work with.</h2>
          <p className={styles.sectionIntro}>Technologies I use, languages I speak, and the way I approach my work.</p>
        </div>
        <div className={styles.skillGroups}>
          {skillGroups.map((group) => (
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
          <span className={styles.label}>04 / EXPERIENCE</span>
          <h2>Learning by doing.</h2>
        </div>
        <div className={styles.experienceCard} data-reveal>
          <span className={styles.label}>INTERNSHIP / CO-OP · OCT 2026 – JAN 2027</span>
          <h3>Provincial Electricity Authority, Region 3 (Northeastern) — PEA NE3</h3>
          <p>Cooperative Education Student · Computer &amp; Network Department</p>
          <p className={styles.subtext}>การไฟฟ้าส่วนภูมิภาค เขต 3 (ภาคตะวันออกเฉียงเหนือ) จังหวัดนครราชสีมา · 05/10/2026 – 22/01/2027</p>
          <Link className={styles.inlineLink} href="/projects/ai-dashcam-patrol">
            View AI Dashcam Patrol case study ↗
          </Link>
        </div>
      </section>

      <section className={`${styles.section} ${styles.projects}`} id="projects">
        <div data-reveal>
          <span className={styles.label}>05 / SELECTED PROJECTS</span>
          <h2>Proof in the work.</h2>
        </div>
        <div className={styles.projectList}>
          {projects.map((project, index) => (
            <article className={styles.project} key={project.slug} data-reveal>
              <div className={`${styles.visual} ${styles[project.accent]}`}>
                <span>FEATURED PROJECT / {String(index + 1).padStart(3, "0")}</span>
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
                  <div><dt>Role</dt><dd>{project.role}</dd></div>
                  <div><dt>Tech Stack</dt><dd>{project.techStack ?? "—"}</dd></div>
                  <div><dt>Year</dt><dd>{project.year ?? "—"}</dd></div>
                  <div><dt>Industry</dt><dd>{project.industry}</dd></div>
                </dl>
                <Link className={styles.link} href={`/projects/${project.slug}`}>
                  View project details ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.contact}`} id="contact">
        <div data-reveal>
          <span className={styles.label}>06 / CONTACT</span>
          <h2>Let&apos;s build<br /><em>something together.</em></h2>
          <p>Open to Web Development, Business Analyst, and QA roles — as well as collaborations and conversations about technology.</p>
        </div>
        <div className={styles.contactGrid} data-reveal>
          <ContactForm />
          <div className={styles.contactAside}>
            <span className={styles.label}>ELSEWHERE</span>
            <a className={styles.inlineLink} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
              GitHub ↗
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
