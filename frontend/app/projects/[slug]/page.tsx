import type { Metadata } from "next";
import ProjectDetailPage from "../../../components/pages/project-detail";
import { projects } from "../../../lib/projects";

export const instant = false;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return <ProjectDetailPage slug={slug} />;
}
