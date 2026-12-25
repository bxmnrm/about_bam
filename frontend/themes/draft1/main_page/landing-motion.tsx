"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LandingMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href^='#'], a[href^='/#']") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      const id = href?.replace(/^\/?#/, "");
      if (!id) return;

      const section = document.getElementById(id);
      if (!section) return;

      event.preventDefault();
      lenis.scrollTo(section, { offset: -72, duration: 1.2 });
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (progressRef.current) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: rootRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.2,
              },
            },
          );
        }

        const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero]");
        if (heroItems.length > 0) {
          gsap.from(heroItems, {
            y: 64,
            opacity: 0,
            scale: 0.96,
            skewY: 2.5,
            duration: 1.05,
            ease: "power4.out",
            stagger: 0.1,
            clearProps: "transform,opacity",
          });

          const heroSection = document.getElementById("home");
          if (heroSection) {
            gsap.to(heroSection.querySelector("div"), {
              y: -70,
              opacity: 0.3,
              ease: "none",
              scrollTrigger: {
                trigger: heroSection,
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
              },
            });
          }
        }

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          const isProject = element.tagName === "ARTICLE";

          if (isProject) {
            const visual = element.querySelector("div");
            if (visual) {
              gsap.fromTo(
                visual,
                { clipPath: "inset(18% 0% 0% 0% round 16px)", scale: 0.94, opacity: 0.4 },
                {
                  clipPath: "inset(0% 0% 0% 0% round 16px)",
                  scale: 1,
                  opacity: 1,
                  duration: 1.1,
                  ease: "power4.out",
                  clearProps: "transform,opacity,clipPath",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 86%",
                    once: true,
                  },
                },
              );
            }
          }

          gsap.from(element, {
            y: 58,
            opacity: 0,
            scale: 0.97,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });

          const nestedCards = element.querySelectorAll(":scope > div > div");
          if (nestedCards.length >= 2) {
            gsap.from(nestedCards, {
              y: 36,
              opacity: 0,
              duration: 0.75,
              ease: "power3.out",
              stagger: 0.09,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: element,
                start: "top 84%",
                once: true,
              },
            });
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.fromTo(
            element,
            { yPercent: -10, scale: 1.08 },
            {
              yPercent: 10,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement ?? element,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "var(--accent)",
          transformOrigin: "0% 50%",
          transform: "scaleX(0)",
          zIndex: 50,
          pointerEvents: "none",
        }}
      />
      {children}
    </div>
  );
}
