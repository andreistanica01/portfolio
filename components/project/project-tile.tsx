import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/lib/projects"

export const shortType = (type: string) =>
  type.replace(/ ?Architectural Visualization$/, "").replace(/^Vizualizare Arhitecturala /, "")

export function ProjectTile({ project, span = 2, tall = false }: { project: Project; span?: 2 | 4; tall?: boolean }) {
  return (
    <Link href={`/project/${project.slug}`} className={`s-zoom s-project s-span-${span} ${tall ? "s-project-tall" : ""}`}>
      <span className="s-project-image">
        <Image src={project.thumbnail} alt={project.imageAlt ?? project.title} width={1920} height={1080} sizes={span === 4 ? "(max-width: 820px) 100vw, 66vw" : "(max-width: 820px) 100vw, 33vw"} />
      </span>
      <span className="s-project-copy">
        <strong>{project.title}</strong>
        <span>{shortType(project.type)}, {project.year}</span>
      </span>
    </Link>
  )
}
