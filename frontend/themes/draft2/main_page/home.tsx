"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useLanguage } from "../../../components/language-provider";
import { siteContent } from "../../../lib/content";
import ContactForm from "../../draft3/app/contact/contact-form";
import { useProjects } from "../../../lib/use-projects";
import WalkingGirl, { type StoryStation } from "../components/walking-girl";
import styles from "./home.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PROJECTS_PER_SLIDE = 3;

export default function Home() {
  const { lang } = useLanguage();
  const c = siteContent[lang];
  const h = c.home;
  const projects = useProjects();

  const projectSlides: (typeof projects)[] = [];
  for (let i = 0; i < projects.length; i += PROJECTS_PER_SLIDE) {
    projectSlides.push(projects.slice(i, i + PROJECTS_PER_SLIDE));
  }
  if (projectSlides.length === 0) projectSlides.push([]);

  const STATIONS: StoryStation[] = h.stations.flatMap((s) => {
    if (s.id !== "projects" || projectSlides.length <= 1) return [{ ...s }];
    return projectSlides.map((_, slideIdx) => ({
      id: slideIdx === 0 ? "projects" : `projects-${slideIdx + 1}`,
      label: `${s.label} (${slideIdx + 1}/${projectSlides.length})`,
      short: `${s.short} ${slideIdx + 1}`,
    }));
  });

  const skillGroups = c.skills.sections;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [progress, setProgress] = useState(0);
  const currentIndexRef = useRef(0);
  const lockedRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);

  const activeIndex = Math.min(
    STATIONS.length - 1,
    Math.round(progress * (STATIONS.length - 1)),
  );

  useEffect(() => {
    currentIndexRef.current = activeIndex;
  }, [activeIndex]);

  function jumpToStation(index: number) {
    const clamped = Math.max(0, Math.min(STATIONS.length - 1, index));
    currentIndexRef.current = clamped;
    const st = triggerRef.current;

    if (st) {
      const targetY = st.start + (clamped / (STATIONS.length - 1)) * (st.end - st.start);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.72 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
      return;
    }

    const section = document.getElementById(STATIONS[clamped].id);
    if (section) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(section, { duration: 0.72 });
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

    // Strict 1-slide-per-gesture handler for desktop wheel & mobile touch swipe
    const stepSlide = (dir: 1 | -1) => {
      if (lockedRef.current) return;
      const next = Math.max(0, Math.min(STATIONS.length - 1, currentIndexRef.current + dir));
      if (next === currentIndexRef.current) return;
      lockedRef.current = true;
      jumpToStation(next);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => {
        lockedRef.current = false;
      }, 760);
    };

    const canInnerScroll = (target: EventTarget | null, dir: 1 | -1): boolean => {
      let el = target instanceof HTMLElement ? target : null;
      while (el && el !== document.body) {
        const style = window.getComputedStyle(el);
        const scrollable =
          (style.overflowY === "auto" || style.overflowY === "scroll") &&
          el.scrollHeight > el.clientHeight + 2;
        if (scrollable) {
          if (dir === 1 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) return true;
          if (dir === -1 && el.scrollTop > 2) return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 12) return;
      const dir: 1 | -1 = e.deltaY > 0 ? 1 : -1;
      if (canInnerScroll(e.target, dir)) return;
      e.preventDefault();
      stepSlide(dir);
    };

    let touchStartY = 0;
    let touchTarget: EventTarget | null = null;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
      touchTarget = e.target;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0]?.clientY ?? touchStartY;
      const diff = touchStartY - endY;
      if (Math.abs(diff) < 38) return;
      const dir: 1 | -1 = diff > 0 ? 1 : -1;
      if (canInnerScroll(touchTarget, dir)) return;
      stepSlide(dir);
    };

    const onTouchMove = (e: TouchEvent) => {
      const curY = e.touches[0]?.clientY ?? touchStartY;
      const diff = touchStartY - curY;
      if (Math.abs(diff) < 8) return;
      const dir: 1 | -1 = diff > 0 ? 1 : -1;
      if (!canInnerScroll(touchTarget, dir)) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("story-jump", onStoryJump);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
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
            <div
              className={`${styles.panelInner} ${styles.heroLayout}`}
              data-panel-inner
            >
              <div className={styles.heroText}>
                <span className={styles.badge} data-hero>{h.introBadge}</span>
                <h1 className={styles.heroTitle} data-hero>
                  {h.heroGreeting} <em>{h.heroName}</em>
                </h1>
                <p className={styles.lead} data-hero>{h.heroLead}</p>
                <p className={styles.muted} data-hero>{h.heroEdu}</p>
                <div className={styles.heroActions} data-hero>
                  <button type="button" className={styles.primaryBtn} onClick={() => jumpToStation(4)}>
                    {h.heroCtaSlide}
                  </button>
                  <span className={styles.scrollHint}>{h.scrollHint}</span>
                </div>
              </div>
              <div className={styles.heroCutout} data-hero>
                <img src="/profile/me-cutout.png" alt={h.heroName} />
              </div>
            </div>
          </section>

          {/* 02 ABOUT */}
          <section className={`${styles.panel} ${styles.panelAbout}`} id="about" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div className={styles.twoCol}>
                <div>
                  <span className={styles.badge}>{h.aboutBadge}</span>
                  <h2 className={styles.heading}>{h.aboutHeading1}<br />{h.aboutHeading2}</h2>
                </div>
                <div className={styles.cardGrid}>
                  <div className={styles.softCard}>
                    <h3>{c.about.cards.background.title}</h3>
                    <p>{c.about.cards.background.body}</p>
                  </div>
                  <div className={styles.softCard}>
                    <h3>{c.about.cards.education.title}</h3>
                    <p>{c.about.cards.education.body}</p>
                    <p className={styles.subtext}>{c.about.cards.education.subtext}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
                      <Link className={styles.inlineLink} href="/projects/production-line-management">
                        {c.about.cards.education.link} {"\u2197\uFE0E"}
                      </Link>
                      <a
                        className={styles.inlineLink}
                        href="/graduation-certificate.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {c.about.cards.education.certificateLink} {"\u2197\uFE0E"}
                      </a>
                    </div>
                  </div>
                  <div className={styles.softCard}>
                    <h3>{c.about.cards.process.title}</h3>
                    <p>{c.about.cards.process.body}</p>
                  </div>
                  <div className={styles.softCard}>
                    <h3>{c.about.cards.goal.title}</h3>
                    <p>{c.about.cards.goal.body}</p>
                    <button type="button" className={styles.inlineBtn} onClick={() => jumpToStation(5)}>
                      {c.about.cards.goal.link} →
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
                <span className={styles.badge}>{h.skillsBadge}</span>
                <h2 className={styles.heading}>{h.skillsHeading}</h2>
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
                  <span className={styles.badge}>{h.expBadge}</span>
                  <p className={styles.muted}>{c.experience.intro}</p>
                </div>
                {c.experience.items.map((exp) => (
                  <div className={styles.expCard} key={exp.org}>
                    <span className={styles.expMeta}>{exp.meta}</span>
                    <h3>{exp.org}</h3>
                    <p>{exp.role}</p>
                    <p className={styles.subtext}>{exp.subtext}</p>
                    <Link className={styles.primaryBtn} href={exp.linkHref}>
                      {exp.linkLabel}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 05 PROJECTS (auto-paginated) */}
          {projectSlides.map((slideProjects, slideIdx) => {
            const slideId = slideIdx === 0 ? "projects" : `projects-${slideIdx + 1}`;
            const badgeText =
              projectSlides.length > 1
                ? `${h.projectsBadge} (${slideIdx + 1}/${projectSlides.length})`
                : h.projectsBadge;
            const visualClasses = [styles.visualBlue, styles.visualYellow, styles.visualPink];

            return (
              <section className={`${styles.panel} ${styles.panelProjects}`} id={slideId} key={slideId} data-slide-panel>
                <div className={styles.scrim} data-scrim aria-hidden="true" />
                <div className={styles.panelInner} data-panel-inner>
                  <div className={styles.sectionHeader}>
                    <span className={styles.badge}>{badgeText}</span>
                    <h2 className={styles.heading}>{h.projectsHeading}</h2>
                  </div>
                  <div className={styles.projectGrid}>
                    {slideProjects.map((project, index) => {
                      const globalIndex = slideIdx * PROJECTS_PER_SLIDE + index;
                      return (
                        <article className={styles.projectCard} key={project.slug}>
                          <div className={`${styles.visual} ${visualClasses[globalIndex % visualClasses.length]}`}>
                            <img src={project.coverImage} alt={project.coverAlt} />
                          </div>
                          <div className={styles.projectBody}>
                            <span className={styles.expMeta}>{project.category.toUpperCase()}</span>
                            <h3>{project.title}</h3>
                            <p>{project.summary}</p>
                            <p className={styles.techLine}>{project.techStack}</p>
                            <Link className={styles.inlineLink} href={`/projects/${project.slug}`}>
                              {h.viewProject}
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}

          {/* 06 CONTACT */}
          <section className={`${styles.panel} ${styles.panelContact}`} id="contact" data-slide-panel>
            <div className={styles.scrim} data-scrim aria-hidden="true" />
            <div className={styles.panelInner} data-panel-inner>
              <div className={styles.contactLayout}>
                <div>
                  <span className={styles.badge}>{h.contactBadge}</span>
                  <h2 className={styles.heading}>{c.contact.headingLine1}<br /><em>{c.contact.headingLine2}</em></h2>
                  <p className={styles.muted}>{c.contact.intro}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center" }}>
                    <a className={styles.inlineLink} href="https://github.com/bxmnrm" target="_blank" rel="noopener noreferrer">
                      GitHub {"\u2197\uFE0E"}
                    </a>
                    <a className={styles.inlineLink} href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                      {c.nav.resume} {"\u2197\uFE0E"}
                    </a>
                  </div>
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
