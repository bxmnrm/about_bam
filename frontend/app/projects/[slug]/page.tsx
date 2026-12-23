import { notFound } from "next/navigation";
import { projects } from "../projects";

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <main className="mx-auto max-w-4xl space-y-8 p-6 py-16">
    <p className="text-sm uppercase tracking-widest">Featured project / 001</p><h1 className="text-5xl font-bold">{project.title}</h1>
    <p className="text-xl">{project.summary}</p>
    <section><h2 className="text-2xl font-semibold">The challenge</h2><p>Detect potential tree-related risks near power lines using dashcam footage and AI-assisted analysis.</p></section>
    <section><h2 className="text-2xl font-semibold">My contributions</h2><p>Full-stack web development, API and database integration, responsive interface development, software testing, and AI workflow integration.</p></section>
    <section><h2 className="text-2xl font-semibold">Tech stack</h2><p>React · Go · PostgreSQL · Python · Docker · Playwright</p></section>
  </main>;
}
