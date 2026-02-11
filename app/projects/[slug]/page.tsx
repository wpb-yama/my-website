import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, AlertCircle, Zap, Trophy } from "lucide-react"
import { projects } from "@/lib/projects"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found" }
  return {
    title: `${project.title} | Morgan Hale`,
    description: project.subtitle,
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const projectIndex = projects.findIndex((p) => p.slug === slug)
  if (projectIndex === -1) notFound()

  const project = projects[projectIndex]
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="px-6 py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={14} />
              Back to all projects
            </Link>

            <div className="mt-10">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
                  {project.category}
                </span>
                <span className="text-sm text-muted-foreground">
                  {project.year}
                </span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-normal tracking-tight text-foreground md:text-5xl text-balance">
                {project.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {project.subtitle}
              </p>
            </div>

            {/* Metadata Bar */}
            <div className="mt-10 rounded-lg border border-border bg-card">
              <div className="grid grid-cols-3 divide-x divide-border">
                <div className="px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {project.role}
                  </p>
                </div>
                <div className="px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Team
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {project.team}
                  </p>
                </div>
                <div className="px-6 py-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Duration
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {project.duration}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Image */}
        <section className="px-6">
          <div className="mx-auto max-w-5xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-secondary">
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* KPI Metrics */}
        <section className="px-6 py-14">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col items-center rounded-lg border border-border bg-card px-4 py-6 text-center"
                >
                  <p className="font-serif text-2xl text-foreground md:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Problem */}
        <section className="px-6 py-14">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 border-b border-border pb-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertCircle size={18} />
              </span>
              <h2 className="font-serif text-2xl text-foreground md:text-3xl">
                The Problem
              </h2>
            </div>

            <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {project.problem}
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {project.problemBullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {bullet}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The Action */}
        <section className="px-6 py-14">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 border-b border-border pb-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Zap size={18} />
              </span>
              <h2 className="font-serif text-2xl text-foreground md:text-3xl">
                The Action
              </h2>
            </div>

            <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {project.actions[0]}
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {project.actionBullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {bullet}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The Outcome */}
        <section className="px-6 py-14">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-3 border-b border-border pb-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                <Trophy size={18} />
              </span>
              <h2 className="font-serif text-2xl text-foreground md:text-3xl">
                The Outcome
              </h2>
            </div>

            <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {project.outcome}
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {project.outcomeBullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {bullet}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <section className="px-6 py-14">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-2 gap-4">
              {prevProject ? (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="group flex items-center gap-4 rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-primary/30"
                >
                  <ArrowLeft
                    size={16}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1"
                  />
                  <div>
                    <p className="text-xs text-muted-foreground">Previous</p>
                    <p className="text-sm font-semibold text-foreground">
                      {prevProject.title}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              {nextProject ? (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="group flex items-center justify-end gap-4 rounded-lg border border-border bg-card px-5 py-4 text-right transition-colors hover:border-primary/30"
                >
                  <div>
                    <p className="text-xs text-muted-foreground">Next</p>
                    <p className="text-sm font-semibold text-foreground">
                      {nextProject.title}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
                  />
                </Link>
              ) : (
                <div />
              )}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft size={14} />
                View all projects
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
