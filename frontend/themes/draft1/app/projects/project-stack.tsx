"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ProjectCard from "../../components/project-card";
import type { Project } from "../../../../lib/projects";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProjectStack({
  projects,
  heading,
  intro,
}: {
  projects: Project[];
  heading: string;
  intro: string;
}) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current || projects.length < 2) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const section = container.current;
      if (!section) return;
      const cards = gsap.utils.toArray<HTMLElement>(".project-stack-card", section);
      section.classList.add("project-stack-active");
      gsap.set(cards, { zIndex: (index) => cards.length - index });
      gsap.set(cards.slice(1), { scale: 0.94, y: 18 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * (cards.length - 1)}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      cards.slice(0, -1).forEach((card, index) => {
        timeline.to(card, { yPercent: -110, autoAlpha: 0, duration: 1, ease: "none" })
          .to(cards[index + 1], { scale: 1, y: 0, duration: 1, ease: "none" }, "<");
      });

      return () => section.classList.remove("project-stack-active");
    });

    return () => mm.revert();
  }, { scope: container, dependencies: [projects] });

  return (
    <div ref={container} className="project-stack grid gap-6 md:gap-0">
      <div className="project-stack-heading space-y-3">
        <h1 className="text-4xl font-bold">{heading}</h1>
        <p className="text-[#58636B]">{intro}</p>
      </div>
      {projects.map((project) => (
        <div className="project-stack-card" key={project.title}>
          <ProjectCard project={project} />
        </div>
      ))}
    </div>
  );
}


