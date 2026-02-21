"use client"

import { useRef } from "react"
import Link from "next/link"
import { ArrowRight, ExternalLink } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { SectionHeading } from "@/components/section-heading"
import { TiltCard } from "@/components/tilt-card"
import { projects } from "@/lib/data"
import { cn } from "@/lib/utils"

const categoryColors: Record<string, string> = {
  SaaS: "border-primary/30 bg-primary/10 text-primary",
  "E-commerce": "border-accent/30 bg-accent/10 text-accent",
  Travel: "border-success/30 bg-success/10 text-success",
  "Web App": "border-primary/30 bg-primary/10 text-primary",
  "UI/UX": "border-accent/30 bg-accent/10 text-accent",
}

function ProjectCard({ project, index }: { project: (typeof projects)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        <TiltCard className="card-hover overflow-hidden rounded-2xl border border-border/30 bg-card transition-all duration-500 group-hover:border-primary/30">
          {/* Thumbnail area */}
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-secondary to-secondary/50">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 backdrop-blur-sm transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <ExternalLink size={24} className="text-primary" />
                </div>
                <span className={cn(
                  "inline-block rounded-full border px-3 py-1 text-xs font-medium",
                  categoryColors[project.category] || "border-primary/30 bg-primary/10 text-primary"
                )}>
                  {project.category}
                </span>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                {project.title}
              </h3>
              <ArrowRight
                size={18}
                className="text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary"
              />
            </div>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground line-clamp-2">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.frontend.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-border/30 bg-secondary/50 px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </TiltCard>
      </Link>
    </div>
  )
}

export function FeaturedProjects() {
  const featured = projects.slice(0, 3)

  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Featured Work"
          title="Selected Projects"
          description="A showcase of our most impactful work, from SaaS platforms to design systems."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/10 hover:gap-3"
          >
            View All Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
