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
  const [previewActive, setPreviewActive] = useState(false);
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
      <header className={styles.topBar}>
        <Link className={styles.brand} href="/">Bam<span>®</span></Link>
        <Link className={styles.desktopLink} href="/contact">Email ↗</Link>
        <Link className={styles.desktopLink} href="/skills">Explorations</Link>
        <Link href="/about">Information</Link>
      </header>

      <section
        className={styles.index}
        aria-label="Selected projects"
        onMouseLeave={() => setPreviewActive(false)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setPreviewActive(false);
          }
        }}
      >
        <div className={styles.indexHead}>
          <span>Name</span><span>Studio</span><span>Role</span><span>Industry</span>
        </div>
        {slides.map((item, index) => (
          <Link
            className={styles.indexRow}
            href={item.href}
            key={item.number}
            onMouseEnter={() => {
              setActive(index);
              setPreviewActive(true);
            }}
            onFocus={() => {
              setActive(index);
              setPreviewActive(true);
            }}
          >
            <span>{item.title}</span>
            <span>Independent</span>
            <span>{item.role}</span>
            <span>{item.industry}</span>
          </Link>
        ))}
        <div className={`${styles.indexPreview} ${styles[slide.accent]}`} aria-hidden="true">
          {previewActive && <FolderScene active={active} className={styles.threeScene} />}
          <strong>{slide.title}</strong>
        </div>
      </section>

      <div className={styles.content}>
        <div className={styles.metaRow}>
          <span>Selected Work</span>
          <span>{slide.number}/{String(slides.length).padStart(2, "0")}</span>
        </div>

        <div className={styles.posterStack}>
          <div className={styles.stackBack} aria-hidden="true" />
          <div className={styles.stackMiddle} aria-hidden="true" />
          <div className={`${styles.poster} ${styles[slide.accent]}`} key={slide.number}>
            <span className={styles.posterTop}>BAM — SELECTED WORK</span>
            <div className={styles.posterArtwork} aria-hidden="true">
              <FolderScene active={active} className={styles.threeScene} />
            </div>
            <strong>{slide.title}</strong>
            <span className={styles.posterBottom}>A STORY IN MONOCHROME · {slide.number}</span>
          </div>
        </div>

        <div className={styles.caption}>
          <div>
            <h1>{slide.title}</h1>
            <span>{slide.category}</span>
          </div>
          <Link href={slide.href}>View project ↗</Link>
        </div>
      </div>

      <div className={styles.controls} aria-label="Project navigation">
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
      </div>

      <nav className={styles.dock} aria-label="Portfolio navigation">
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/experience">Experience</Link>
      </nav>
      <div className={styles.bottomLinks}>
        <Link href="/projects">Projects ↗</Link>
        <Link href="/contact">Contact ↗</Link>
        <Link href="/experience">Experience ↗</Link>
      </div>
    </main>
  );
}
