export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  role: string;
  techStack?: string;
  year?: string;
  industry: string;
  accent: "one" | "two" | "three";
};

export const projects: Project[] = [
  {
    slug: "ai-dashcam-patrol",
    title: "AI Dashcam Patrol",
    summary: "A web application for spotting vegetation risks near power lines from dashcam footage. I planned the workflow and UX/UI, developed frontend flows, and built automated tests across the React interface and Go backend.",
    category: "AI-powered web application",
    role: "Workflow, UX/UI, frontend, testing",
    techStack: "React · Go · PostgreSQL · Python · Vitest · Playwright",
    industry: "Power distribution infrastructure",
    accent: "one",
  },
];
