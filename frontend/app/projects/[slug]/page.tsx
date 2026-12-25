import ProjectThemeSwitch from "./project-theme-switch";

export const instant = false;

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return <ProjectThemeSwitch slug={slug} />;
}
