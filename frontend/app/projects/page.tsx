import ProjectStack from "./project-stack";
import { projects } from "./projects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 sm:px-6">
      <ProjectStack projects={projects} />
    </main>
  );
}
