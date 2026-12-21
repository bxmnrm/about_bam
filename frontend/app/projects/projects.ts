export type Project = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  role: string;
  industry: string;
  accent: "one" | "two" | "three";
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "A little magic",
    summary: "Add a short story about the goal, process, and outcome of this project.",
    category: "Digital experience",
    role: "Design, Development",
    industry: "Portfolio, Web",
    accent: "one",
  },
  {
    slug: "project-two",
    title: "Curious days",
    summary: "Add a short story about the goal, process, and outcome of this project.",
    category: "Creative experiment",
    role: "Creative Coding",
    industry: "Experimental",
    accent: "two",
  },
  {
    slug: "project-three",
    title: "Made with heart",
    summary: "Add a short story about the goal, process, and outcome of this project.",
    category: "Visual story",
    role: "Visual Design",
    industry: "Brand, Digital",
    accent: "three",
  },
];
