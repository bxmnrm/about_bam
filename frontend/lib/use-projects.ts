"use client";

import { useMemo } from "react";
import { useLanguage } from "../components/language-provider";
import { projects as baseProjects, type Project } from "../themes/draft3/app/projects/projects";
import { projectTranslations } from "./project-content";

export type { Project };

/** Projects with text localized for the active language. */
export function useProjects(): Project[] {
  const { lang } = useLanguage();

  return useMemo(() => {
    if (lang === "en") return baseProjects;
    const overrides = projectTranslations.th as Record<string, Partial<Project>>;
    return baseProjects.map((project) => ({ ...project, ...overrides[project.slug] }));
  }, [lang]);
}
