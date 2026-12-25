import Link from "next/link";
import type { Project } from "../app/projects/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-[#2D3A47]/15 bg-white/55 shadow-sm">
      <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#A9B7C6]/55">
        {project.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.coverImage} alt={project.coverAlt ?? project.title} className="h-full w-full object-cover" />
        ) : (
          <span className="px-4 text-center text-sm font-medium text-[#58636B]">เพิ่มภาพผลงานที่นี่</span>
        )}
      </div>
      <div className="space-y-3 p-6">
        <h2 className="text-2xl font-semibold">{project.title}</h2>
        <p className="leading-7 text-[#58636B]">{project.summary}</p>
        {project.slug && <Link href={`/projects/${project.slug}`} className="inline-block font-medium underline underline-offset-4">ดูรายละเอียด</Link>}
      </div>
    </article>
  );
}
