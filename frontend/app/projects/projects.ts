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
    summary: "A web application designed to detect potential tree-related risks near power lines using dashcam footage and AI-assisted analysis.",
    category: "AI-powered web application",
    role: "Full-stack development, testing, AI integration",
    techStack: "React · Go · PostgreSQL · Python · Docker · Playwright",
    industry: "Power distribution infrastructure",
    accent: "one",
  },
];
