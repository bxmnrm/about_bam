"use client";

import { useState } from "react";
import styles from "../inner-page.module.css";
import skillStyles from "./skills.module.css";

const sections = [
  {
    id: "technical",
    label: "Technical Skills",
    intro: "Technologies and tools I use to build and test applications.",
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
    intro: "Languages I use to communicate.",
    items: [
      // { title: "Thai", detail: "Native" },
      { title: "English", detail: "Intermediate"},
    ],
  },
  {
    id: "soft",
    label: "Soft Skills",
    intro: "How I approach problems and improve my work.",
    items: [
      { title: "Problem Solving", detail: "Break down problems and build practical solutions through projects." },
      { title: "Attention to Detail", detail: "Test important workflows and refine what needs improvement." },
      { title: "Adaptability", detail: "Learn unfamiliar tools by using them in real work." },
    ],
  },
] as const;

export default function SkillsPage() {
  const [active, setActive] = useState(0);
  const section = sections[active];

  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>Skills.</h1>
        <p>Technologies I use, languages I speak, and the way I approach my work.</p>
      </div>
      <div className={skillStyles.layout}>
        <nav className={skillStyles.selector} aria-label="Skill categories">
          {sections.map((item, index) => (
            <button
              className={skillStyles.selectButton}
              type="button"
              key={item.id}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
            >
              <span>{item.label}</span>
              <span className={skillStyles.buttonIndex}>0{index + 1}</span>
            </button>
          ))}
        </nav>
        <section className={skillStyles.panel} aria-labelledby="active-skill-heading">
          <div className={skillStyles.panelHeading}>
            <div>
              <p className={skillStyles.eyebrow}>0{active + 1} / 0{sections.length}</p>
              <h2 id="active-skill-heading">{section.label}</h2>
            </div>
            <p>{section.intro}</p>
          </div>
          <div className={styles.grid}>
            {section.items.map((item) => (
              <div className={styles.card} key={item.title}>
                <h3 className={skillStyles.itemTitle}>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
