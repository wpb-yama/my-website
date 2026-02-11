import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/projects"

export function ProjectsGrid() {
  return (
    <section id="projects" className="border-t border-border px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
              Selected Work
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
              Case Studies
            </h2>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-all hover:border-foreground/20 hover:shadow-sm"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{project.year}</span>
                  <span className="h-px w-3 bg-border" />
                  <span>{project.role}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {project.subtitle}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-sm bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  Read Case Study
                  <ArrowUpRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
