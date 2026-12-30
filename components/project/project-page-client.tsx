"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { useLocaleDictionary } from "@/components/locale-provider"
import { ProjectTile, shortType } from "@/components/project/project-tile"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import type { Project } from "@/lib/projects"

interface ProjectPageClientProps {
  project: Project
  moreProjects: Project[]
}

export function ProjectPageClient({ project, moreProjects }: ProjectPageClientProps) {
  const { locale } = useLocaleDictionary()
  const isRomanian = locale === "ro"
  const [open, setOpen] = useState<number | null>(null)
  const images = project.images
  const last = images.length - 1

  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setOpen((index) => Math.max(0, (index ?? 0) - 1))
      if (event.key === "ArrowRight") setOpen((index) => Math.min(last, (index ?? 0) + 1))
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, last])

  const picture = (index: number, className: string, sizes: string) => {
    const image = images[index]
    return (
      <button key={`${project.id}-${index}`} type="button" className={`s-tile s-zoom s-shot ${className}`} onClick={() => setOpen(index)} aria-label={`${isRomanian ? "Mareste imaginea" : "View full size"}: ${image.alt ?? image.label}`}>
        <Image src={image.image} alt={image.alt ?? image.label} width={1920} height={1080} priority={index === 0} sizes={sizes} />
      </button>
    )
  }

  return (
    <main className="s-pad">
      <div className="s-project-head">
        <Link href="/#work" className="s-link s-back">
          <ArrowLeft size={18} aria-hidden="true" />
          {isRomanian ? "Toate proiectele" : "All projects"}
        </Link>
        <h1>{project.title}</h1>
        <p>{shortType(project.type)}, {project.year}</p>
      </div>

      {picture(0, "s-shot-first", "100vw")}

      <div className="s-tile s-about s-project-text">
        <p>{project.description}</p>
        <div>
          <h2>{isRomanian ? "Realizat cu" : "Made with"}</h2>
          <p className="s-muted">{project.tools.join(", ")}</p>
          <Link href="/work-together" className="s-btn">{isRomanian ? "Cere o oferta" : "Ask for a quote"}</Link>
        </div>
      </div>

      {images.length > 1 && (
        <div className="s-grid s-shots">
          {images.slice(1).map((_, index) => {
            // Pairs side by side; a picture left over at the end gets the full width.
            const alone = index === images.length - 2 && index % 2 === 0
            return picture(index + 1, alone ? "s-span-6" : "s-span-3", alone ? "100vw" : "(max-width: 820px) 100vw, 50vw")
          })}
        </div>
      )}

      <section className="s-section">
        <h2 className="s-h2">{isRomanian ? "Mai multe proiecte" : "More projects"}</h2>
        <div className="s-grid s-grid-work">
          {moreProjects.map((related) => <ProjectTile key={related.id} project={related} span={2} />)}
        </div>
      </section>

      <Dialog open={open !== null} onOpenChange={(next) => { if (!next) setOpen(null) }}>
        <DialogContent className="s-lightbox">
          <DialogTitle className="sr-only">{project.title}</DialogTitle>
          <DialogDescription className="sr-only">{isRomanian ? "Foloseste sagetile pentru a schimba imaginea" : "Use the arrow keys to change the picture"}</DialogDescription>
          {open !== null && (
            <>
              <Image src={images[open].image} alt={images[open].alt ?? images[open].label} width={1920} height={1080} sizes="100vw" />
              {last > 0 && (
                <div className="s-lightbox-bar">
                  <button type="button" onClick={() => setOpen(open - 1)} disabled={open === 0} aria-label={isRomanian ? "Imaginea anterioara" : "Previous picture"}><ArrowLeft size={20} /></button>
                  <span aria-live="polite">{open + 1} / {images.length}</span>
                  <button type="button" onClick={() => setOpen(open + 1)} disabled={open === last} aria-label={isRomanian ? "Imaginea urmatoare" : "Next picture"}><ArrowRight size={20} /></button>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}
