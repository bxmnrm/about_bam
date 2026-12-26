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
  coverImage: string;
  coverAlt: string;
};

export const projects: Project[] = [
  {
    slug: "ai-dashcam-patrol",
    title: "AI Dashcam Patrol",
    summary: "A web application for spotting vegetation risks near power lines from dashcam footage. I planned the workflow and UX/UI, developed frontend flows, and built automated tests across the React interface and Go backend.",
    category: "AI-powered web application",
    role: "Workflow, UX/UI, frontend, testing",
    techStack: "React · Go · PostgreSQL · Python · Vitest · Playwright",
    year: "2026",
    industry: "Provincial Electricity Authority, Region 3 (Northeastern) — PEA NE3",
    accent: "one",
    coverImage: "/projects/ai-dashcam-patrol/Macbook-Air-172.27.80.1.png",
    coverAlt: "AI Dashcam Patrol desktop dashboard preview",
  },
  {
    slug: "production-line-management",
    title: "Production Line & Maintenance System",
    summary: "A capstone web application for managing production lines and machine maintenance at a 5.56 mm small arms ammunition factory, replacing paper-based logging with a centralized, traceable system.",
    category: "Capstone project",
    role: "Workflow, UX/UI, frontend UI",
    techStack: "Next.js · React · TypeScript · Tailwind CSS · Go · PostgreSQL",
    year: "2026",
    industry: "5.56 mm Small Arms Ammunition Factory",
    accent: "two",
    coverImage: "/projects/production-line-management/Macbook-Air-localhost.png",
    coverAlt: "Production Line & Maintenance System desktop dashboard preview",
  },
  {
    slug: "scholarship-management",
    title: "Scholarship Management System",
    summary: "A team software engineering web application for the School of Engineering at Suranaree University of Technology. I built two core full-stack modules: scholarship announcement management (with file uploads and student favorites) and applicant screening (auto-screen, manual review with rejection reasons, and real-time WebSocket updates).",
    category: "Team software engineering project",
    role: "Announcement & screening modules (Full-stack)",
    techStack: "Vue 3 · TypeScript · Tailwind CSS · Go · PostgreSQL · WebSocket · Docker",
    year: "Oct 2025 – Jan 2026",
    industry: "School of Engineering, Suranaree University of Technology (SUT)",
    accent: "three",
    coverImage: "/projects/scholarship-management/home-before-login.png",
    coverAlt: "Scholarship Management System desktop home page preview",
  },
];
