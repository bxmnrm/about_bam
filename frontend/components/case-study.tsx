"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useLanguage } from "./language-provider";
import { caseStudyContent } from "../lib/project-content";
import type { Project } from "../lib/use-projects";

type Styles = { readonly [key: string]: string };
type LightboxItem = { src: string; alt: string; caption?: string };

const IMAGE_FILES: Record<string, { desktop: string; tablet?: string; mobile?: string }> = {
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
  "scholarship-management": {
    desktop: "/projects/scholarship-management/home-before-login.png",
  },
};

export default function CaseStudy({ project, styles }: { project: Project; styles: Styles }) {
  const { lang } = useLanguage();
  const c = caseStudyContent[lang];
  const slugContent = c.slugs[project.slug];
  const images = IMAGE_FILES[project.slug];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const videoItems = useMemo(
    () => (slugContent?.gallery ?? []).filter((item) => item.type === "video"),
    [slugContent]
  );

  const imageGalleryItems = useMemo(
    () => (slugContent?.gallery ?? []).filter((item) => item.type !== "video"),
    [slugContent]
  );

  const lightboxItems = useMemo<LightboxItem[]>(() => {
    if (!slugContent || !images) return [];
    const list: LightboxItem[] = [
      { src: images.desktop, alt: slugContent.alt.desktop, caption: project.title },
    ];
    if (slugContent.gallery) {
      for (const item of slugContent.gallery) {
        if (item.type !== "video") {
          list.push({ src: item.src, alt: item.alt, caption: item.caption });
        }
      }
    }
    return list;
  }, [images, project.title, slugContent]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % lightboxItems.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + lightboxItems.length) % lightboxItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, lightboxItems.length]);

  if (!slugContent || !images) return null;

  const openImage = (src: string) => {
    const idx = lightboxItems.findIndex((item) => item.src === src);
    if (idx !== -1) setActiveIndex(idx);
  };

  const activeItem = activeIndex !== null ? lightboxItems[activeIndex] : null;

  return (
    <>
      <div className={`${styles.cover} ${styles[project.accent]}`}>
        <span>{c.labels.selectedWork} / {project.category.toUpperCase()}</span>
        <img
          className={styles.coverImage}
          src={images.desktop}
          alt={slugContent.alt.desktop}
          onClick={() => openImage(images.desktop)}
          style={{ cursor: "zoom-in" }}
        />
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
      {images.tablet && images.mobile && (
        <section className={styles.work} aria-labelledby="preview-heading">
          <div className={styles.workHeading}>
            <p className={styles.kicker}>{c.labels.responsiveKicker}</p>
            <h2 id="preview-heading">{c.labels.responsiveTitle}</h2>
          </div>
          <div className={styles.previewGrid}>
            <figure className={styles.previewTablet}>
              <img src={images.tablet} alt={slugContent.alt.tablet ?? slugContent.alt.desktop} />
              <figcaption>{c.labels.tabletView}</figcaption>
            </figure>
            <figure className={styles.previewMobile}>
              <img src={images.mobile} alt={slugContent.alt.mobile ?? slugContent.alt.desktop} />
              <figcaption>{c.labels.mobileView}</figcaption>
            </figure>
          </div>
        </section>
      )}
      {slugContent.gallery && slugContent.gallery.length > 0 && (
        <section className={styles.work} aria-labelledby="gallery-heading">
          <div className={styles.workHeading}>
            <p className={styles.kicker}>{slugContent.galleryKicker ?? c.labels.selectedWork}</p>
            <h2 id="gallery-heading">{slugContent.galleryTitle ?? project.title}</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px", width: "100%" }}>
            {videoItems.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "20px",
                  width: "100%",
                }}
              >
                {videoItems.map((item) => (
                  <figure key={item.src} style={{ margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                    <video
                      autoPlay={!reduceMotion}
                      loop
                      controls
                      playsInline
                      muted
                      preload="auto"
                      aria-label={item.alt}
                      style={{
                        width: "100%",
                        aspectRatio: "16 / 9",
                        borderRadius: "12px",
                        display: "block",
                        background: "#111",
                        boxShadow: "0 12px 32px rgba(0, 0, 0, 0.14)",
                        position: "relative",
                        zIndex: 1,
                        pointerEvents: "auto",
                      }}
                    >
                      <source src={item.src} type="video/webm" />
                    </video>
                    <figcaption style={{ fontSize: "0.95rem", fontWeight: 500, opacity: 0.85, lineHeight: 1.45 }}>
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
            {imageGalleryItems.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "20px",
                  width: "100%",
                }}
              >
                {imageGalleryItems.map((item) => (
                  <figure key={item.src} style={{ margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      onClick={() => openImage(item.src)}
                      style={{ width: "100%", height: "auto", borderRadius: "10px", display: "block", cursor: "zoom-in" }}
                    />
                    <figcaption style={{ fontSize: "0.875rem", opacity: 0.78, lineHeight: 1.45 }}>
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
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
      {slugContent.designLink && (
        <section className={styles.work} aria-labelledby="design-link-heading">
          <div className={styles.workHeading}>
            <p className={styles.kicker}>{slugContent.designLink.kicker}</p>
            <h2 id="design-link-heading">{slugContent.designLink.title}</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {slugContent.designLink.href && slugContent.designLink.label && (
              <a
                href={slugContent.designLink.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  width: "fit-content",
                  fontWeight: 600,
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                {slugContent.designLink.label}
              </a>
            )}
            {slugContent.designLink.note && (
              <p style={{ margin: 0, fontSize: "0.95rem", opacity: 0.78, lineHeight: 1.5 }}>
                {slugContent.designLink.note}
              </p>
            )}
          </div>
        </section>
      )}
      {activeItem &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.alt}
            onClick={() => setActiveIndex(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              background: "rgba(0, 0, 0, 0.86)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
              gap: "12px",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(null);
              }}
              aria-label={lang === "th" ? "ปิดรูปภาพ" : "Close image"}
              style={{
                position: "fixed",
                top: "20px",
                right: "20px",
                width: "42px",
                height: "42px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(18,18,18,0.68)",
                backdropFilter: "blur(8px)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
            {lightboxItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((idx) =>
                      idx === null ? null : (idx - 1 + lightboxItems.length) % lightboxItems.length
                    );
                  }}
                  aria-label={lang === "th" ? "รูปก่อนหน้า" : "Previous image"}
                  style={{
                    position: "fixed",
                    left: "20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "rgba(18,18,18,0.68)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % lightboxItems.length));
                  }}
                  aria-label={lang === "th" ? "รูปถัดไป" : "Next image"}
                  style={{
                    position: "fixed",
                    right: "20px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "rgba(18,18,18,0.68)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            )}
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: "min(1200px, 90vw)",
                maxHeight: "82vh",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                borderRadius: "10px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.45)",
              }}
            />
            {activeItem.caption && (
              <p
                onClick={(e) => e.stopPropagation()}
                style={{
                  color: "rgba(255,255,255,0.88)",
                  fontSize: "0.95rem",
                  margin: 0,
                  textAlign: "center",
                  maxWidth: "80ch",
                }}
              >
                {activeItem.caption}
                {lightboxItems.length > 1 && activeIndex !== null
                  ? ` (${activeIndex + 1}/${lightboxItems.length})`
                  : ""}
              </p>
            )}
          </div>,
          document.body
        )}
    </>
  );
}
