"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { projects } from "../app/projects/projects";
import FolderScene from "./folder-scene";
import styles from "./home.module.css";

const slides = projects.map((project, index) => ({
  ...project,
  number: String(index + 1).padStart(2, "0"),
  href: `/projects/${project.slug}`,
}));

export default function Home() {
  const [active, setActive] = useState(0);
  const slide = slides[active];

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        setActive((current) => (current + 1) % slides.length);
      }
      if (event.key === "ArrowLeft") {
        setActive((current) => (current - 1 + slides.length) % slides.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className={styles.gallery} data-gallery>
      <section className={styles.intro} aria-label="Introduction">
        <span>01 / INTRODUCTION</span>
        <h1>Hi, I&apos;m Narumon.</h1>
        <p>A developer interested in web development, software testing, and AI-powered applications.</p>
        <p>Always learning, building, and exploring new technologies.</p>
      </section>
      <section className={styles.index} aria-label="Selected projects">
        <div className={styles.indexHead}>
          <span>Project</span><span>Role</span><span>Tech Stack</span><span>Year</span>
        </div>
        {slides.map((item, index) => (
          <Link
            className={styles.indexRow}
            href={item.href}
            key={item.number}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
          >
            <span>{item.title}</span>
            <span>{item.role}</span>
            <span>{item.techStack ?? "—"}</span>
            <span>{item.year ?? "—"}</span>
          </Link>
        ))}
      </section>

      <div className={styles.content}>
        <div className={styles.metaRow}>
          <span>02 / Selected Work</span>
          <span>{slide.number}/{String(slides.length).padStart(2, "0")}</span>
        </div>

        <div className={styles.posterStack}>
          <div className={styles.stackBack} aria-hidden="true" />
          <div className={styles.stackMiddle} aria-hidden="true" />
          <div className={`${styles.poster} ${styles[slide.accent]}`} key={slide.number}>
            <span className={styles.posterTop}>NARUMON — SELECTED WORK</span>
            <div className={styles.posterArtwork} aria-hidden="true">
              <FolderScene active={active} className={styles.threeScene} />
            </div>
            <strong>{slide.title}</strong>
            <span className={styles.posterBottom}>AI-POWERED WEB APPLICATION · {slide.number}</span>
          </div>
        </div>

        <div className={styles.caption}>
          <div>
            <h2>{slide.title}</h2>
            <span>{slide.category}</span>
          </div>
          <Link href={slide.href}>View project ↗</Link>
        </div>
      </div>

      {slides.length > 1 && <div className={styles.controls} aria-label="Project navigation">
        <button
          type="button"
          onClick={() => setActive((active - 1 + slides.length) % slides.length)}
          aria-label="Previous project"
        >
          ←
        </button>
        <div className={styles.dots}>
          {slides.map((item, index) => (
            <button
              key={item.number}
              type="button"
              className={index === active ? styles.activeDot : ""}
              onClick={() => setActive(index)}
              aria-label={`Show project ${index + 1}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setActive((active + 1) % slides.length)}
          aria-label="Next project"
        >
          →
        </button>
      </div>}

    </main>
  );
}
