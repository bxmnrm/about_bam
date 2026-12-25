"use client";

import { useProjects } from "../../../../lib/use-projects";
import { useLanguage } from "../../../../components/language-provider";
import { caseStudyContent } from "../../../../lib/project-content";
import ProjectStack from "./project-stack";

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const projects = useProjects();
  const l = caseStudyContent[lang].listing;

  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-6">
      <ProjectStack projects={projects} heading={l.heading} intro={l.intro} />
    </main>
  );
}
