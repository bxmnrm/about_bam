"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ProjectMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current;
        if (!root) return;

        const topItems = root.querySelectorAll("[data-case-study] article > div:first-child, [data-case-study] article > div:nth-child(2), [data-case-study] article > dl");
        if (topItems.length > 0) {
          gsap.from(topItems, {
            y: 36,
            scale: 0.97,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "transform,opacity",
          });
        }

        const sections = root.querySelectorAll("section, figure");
        sections.forEach((section) => {
          gsap.from(section, {
            y: 42,
            scale: 0.97,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
            },
          });
        });

        const coverImg = root.querySelector("article img");
        if (coverImg) {
          gsap.fromTo(
            coverImg,
            { yPercent: -2, scale: 1.02 },
            {
              yPercent: 2,
              scale: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: coverImg.parentElement ?? coverImg,
                start: "top top",
                end: "bottom top",
                scrub: 0.8,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      {children}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          height: "4px",
          background: "rgba(66, 52, 75, 0.1)",
          zIndex: 45,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress * 100}%`,
            background: "linear-gradient(90deg, var(--blue), var(--pink))",
            transition: "width 60ms linear",
          }}
        />
      </div>
    </div>
  );
}
