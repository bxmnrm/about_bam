"use client";

import { useState } from "react";
import { useLanguage } from "../../../../components/language-provider";
import { siteContent } from "../../../../lib/content";
import styles from "../inner-page.module.css";
import skillStyles from "./skills.module.css";

export default function SkillsPage() {
  const { lang } = useLanguage();
  const c = siteContent[lang].skills;
  const [active, setActive] = useState(0);
  const section = c.sections[active] ?? c.sections[0];

  return (
    <main className={styles.page}>
      <div className={styles.heading}>
        <h1>{c.heading}</h1>
        <p>{c.intro}</p>
      </div>
      <div className={skillStyles.layout}>
        <nav className={skillStyles.selector} aria-label="Skill categories">
          {c.sections.map((item, index) => (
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
              <p className={skillStyles.eyebrow}>0{active + 1} / 0{c.sections.length}</p>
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
