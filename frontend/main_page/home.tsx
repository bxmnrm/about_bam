"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import ContactForm from "../app/contact/contact-form";
import { projects } from "../app/projects/projects";
import WalkingGirl, { type StoryStation } from "../components/walking-girl";
import styles from "./home.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STATIONS: StoryStation[] = [
  { id: "intro", label: "01 Introduction", short: "Intro" },
  { id: "about", label: "02 About Me", short: "About" },
  { id: "skills", label: "03 Skills", short: "Skills" },
  { id: "experience", label: "04 Experience", short: "Exp" },
  { id: "projects", label: "05 Projects", short: "Work" },
  { id: "contact", label: "06 Contact", short: "Contact" },
];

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
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [progress, setProgress] = useState(0);

  const activeIndex = Math.min(
    STATIONS.length - 1,
    Math.round(progress * (STATIONS.length - 1)),
  );

  function jumpToStation(index: number) {
    const clamped = Math.max(0, Math.min(STATIONS.length - 1, index));
    const st = triggerRef.current;

    if (st) {
      const targetY = st.start + (clamped / (STATIONS.length - 1)) * (st.end - st.start);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.05 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
      return;
    }

    const section = document.getElementById(STATIONS[clamped].id);
    if (section) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(section, { duration: 1.0 });
      } else {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  useEffect(() => {
    const onStoryJump = (event: Event) => {
      const custom = event as CustomEvent<number>;
      if (typeof custom.detail === "number") {
        jumpToStation(custom.detail);
      }
    };

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      window.addEventListener("story-jump", onStoryJump);
      return () => window.removeEventListener("story-jump", onStoryJump);
    }

    const lenis = new Lenis({
      duration: 0.65,
      smoothWheel: true,
      wheelMultiplier: 1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("story-jump", onStoryJump);
    return () => {
      window.removeEventListener("story-jump", onStoryJump);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Initial hero entrance
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]");
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.09,
            clearProps: "transform,opacity",
          });
        }
      });

      // All viewports: iOS-style layered horizontal Parallax Slide
      mm.add("all", () => {
        const wrapper = wrapperRef.current;
        const track = trackRef.current;
        if (!wrapper || !track) return;

        const panels = gsap.utils.toArray<HTMLElement>("[data-slide-panel]");
        if (panels.length < 2) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        // Place panel 0 at rest, all following panels off-screen right
        panels.forEach((panel, index) => {
          gsap.set(panel, {
            xPercent: index === 0 ? 0 : 100,
            zIndex: index + 1,
          });
          const scrim = panel.querySelector("[data-scrim]");
          if (scrim) gsap.set(scrim, { opacity: 0 });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => `+=${(panels.length - 1) * Math.min(Math.max(window.innerHeight, 560), 960) * 0.95}`,
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => setProgress(self.progress),
          },
        });

        for (let i = 0; i < panels.length - 1; i++) {
          const current = panels[i];
          const next = panels[i + 1];
          const scrim = current.querySelector("[data-scrim]");
          const currentInner = current.querySelector("[data-panel-inner]");

          tl.to(
            next,
            {
              xPercent: 0,
              ease: "power1.inOut",
              duration: 1,
              force3D: true,
            },
            i,
          );

          tl.to(
            current,
            {
              xPercent: reduceMotion ? -14 : -18,
              scale: reduceMotion ? 1 : 0.965,
              ease: "power1.inOut",
              duration: 1,
              force3D: true,
            },
            i,
          );

          if (currentInner) {
            tl.to(
              currentInner,
              {
                opacity: 0,
                ease: "power1.inOut",
                duration: 0.9,
              },
              i,
            );
          }

          if (scrim) {
            tl.to(
              scrim,
              {
                opacity: 1,
                ease: "power1.inOut",
                duration: 1,
                force3D: true,
              },
              i,
            );
          }
        }

        triggerRef.current = tl.scrollTrigger ?? null;

        return () => {
          triggerRef.current = null;
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: wrapperRef },
  );

  return (
    <main className={styles.page}>
      <div ref={wrapperRef} className={styles.storyViewport}>
        <div ref={trackRef} className={styles.track}>
          {/* 01 INTRO */}
          <section className={`${styles.panel} ${styles.panelIntro}`} id="intro" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <span className={styles.badge} data-hero>01 / INTRODUCTION</span>
              <h1 className={styles.heroTitle} data-hero>
                Hi, I&apos;m <em>Narumon.</em>
              </h1>
              <p className={styles.lead} data-hero>
                I build web applications with a focus on clear user experiences and reliable software. I&apos;m especially interested in web development, business analysis, testing, and practical uses of AI.
              </p>
              <p className={styles.muted} data-hero>Computer Engineering · Suranaree University of Technology&nbsp;(SUT)</p>
              <div className={styles.heroActions} data-hero>
                <button type="button" className={styles.primaryBtn} onClick={() => jumpToStation(4)}>
                  Explore projects →
                </button>
                <span className={styles.scrollHint}>Scroll down to slide →</span>
              </div>
            </div>
          </section>

          {/* 02 ABOUT */}
          <section className={`${styles.panel} ${styles.panelAbout}`} id="about" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div className={styles.twoCol}>
                <div>
                  <span className={styles.badge}>02 / ABOUT ME</span>
                  <h2 className={styles.heading}>Building things<br />that matter.</h2>
                </div>
                <div className={styles.cardGrid}>
                  <div className={styles.softCard}>
                    <h3>My Background</h3>
                    <p>I learn by turning ideas into working applications. Across my projects, I&apos;ve explored interface design, frontend development, and testing to make software useful and dependable.</p>
                  </div>
                  <div className={styles.softCard}>
                    <h3>Education</h3>
                    <p>Computer Engineering · Suranaree University of Technology (SUT)</p>
                    <p className={styles.subtext}>2023 – Present (Expected Graduation: 2027) · GPAX: 3.26</p>
                    <Link className={styles.inlineLink} href="/projects/production-line-management">
                      Capstone: Production Line &amp; Maintenance System ↗
                    </Link>
                  </div>
                  <div className={styles.softCard}>
                    <h3>How I Work</h3>
                    <p>I start by understanding the problem, build an interface people can use, then test and refine it based on what I find.</p>
                  </div>
                  <div className={styles.softCard}>
                    <h3>What&apos;s Next</h3>
                    <p>I&apos;m looking to grow as a developer and contribute to useful web and AI-powered applications.</p>
                    <button type="button" className={styles.inlineBtn} onClick={() => jumpToStation(5)}>
                      Get in touch →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 03 SKILLS */}
          <section className={`${styles.panel} ${styles.panelSkills}`} id="skills" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div>
                <span className={styles.badge}>03 / SKILLS</span>
                <h2 className={styles.heading}>Tools I work with.</h2>
              </div>
              <div className={styles.skillColumns}>
                {skillGroups.map((group) => (
                  <div className={styles.skillBox} key={group.id}>
                    <span className={styles.groupLabel}>{group.label}</span>
                    <div className={styles.skillList}>
                      {group.items.map((item) => (
                        <div className={styles.skillItem} key={item.title}>
                          <h3>{item.title}</h3>
                          <p>{item.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 04 EXPERIENCE */}
          <section className={`${styles.panel} ${styles.panelExp}`} id="experience" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div className={styles.twoCol}>
                <div>
                  <span className={styles.badge}>04 / EXPERIENCE</span>
                  <h2 className={styles.heading}>Learning<br />by doing.</h2>
                </div>
                <div className={styles.expCard}>
                  <span className={styles.expMeta}>INTERNSHIP / CO-OP · OCT 2026 – JAN 2027</span>
                  <h3>Provincial Electricity Authority, Region 3 (Northeastern) — PEA NE3</h3>
                  <p>Cooperative Education Student · Computer &amp; Network Department</p>
                  <p className={styles.subtext}>การไฟฟ้าส่วนภูมิภาค เขต 3 (ภาคตะวันออกเฉียงเหนือ) จังหวัดนครราชสีมา · 05/10/2026 – 22/01/2027</p>
                  <Link className={styles.primaryBtn} href="/projects/ai-dashcam-patrol">
                    View AI Dashcam Patrol case study ↗
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 05 PROJECTS */}
          <section className={`${styles.panel} ${styles.panelProjects}`} id="projects" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div className={styles.sectionHeader}>
                <span className={styles.badge}>05 / SELECTED PROJECTS</span>
                <h2 className={styles.heading}>Proof in the work.</h2>
              </div>
              <div className={styles.projectGrid}>
                {projects.map((project, index) => (
                  <article className={styles.projectCard} key={project.slug}>
                    <div className={`${styles.visual} ${index === 0 ? styles.visualBlue : styles.visualYellow}`}>
                      <img src={project.coverImage} alt={project.coverAlt} />
                    </div>
                    <div className={styles.projectBody}>
                      <span className={styles.expMeta}>{project.category.toUpperCase()}</span>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                      <p className={styles.techLine}>{project.techStack}</p>
                      <Link className={styles.inlineLink} href={`/projects/${project.slug}`}>
                        View project details ↗
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 06 CONTACT */}
          <section className={`${styles.panel} ${styles.panelContact}`} id="contact" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div className={styles.contactLayout}>
                <div>
                  <span className={styles.badge}>06 / CONTACT</span>
                  <h2 className={styles.heading}>Let&apos;s build<br /><em>something together.</em></h2>
                  <p className={styles.muted}>Open to Web Development, Business Analyst, and QA roles — as well as collaborations and conversations about technology.</p>
                  <a className={styles.inlineLink} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                </div>
                <div className={styles.formCard}>
                  <ContactForm />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <WalkingGirl
        progress={progress}
        activeIndex={activeIndex}
        stations={STATIONS}
        onSelectStation={jumpToStation}
      />
    </main>
  );
}
