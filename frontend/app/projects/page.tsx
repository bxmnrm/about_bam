import type { Metadata } from "next";
import ProjectsPage from "../../components/pages/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects with the problem, approach, and outcome.",
};

export default function Page() {
  return <ProjectsPage />;
}
