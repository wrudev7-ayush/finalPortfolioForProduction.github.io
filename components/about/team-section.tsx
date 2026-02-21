"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { SectionHeading } from "@/components/section-heading"
import { TiltCard } from "@/components/tilt-card"
import { cn } from "@/lib/utils"

const teamMembers = [
  {
    name: "Founder & CEO",
    role: "Full Stack Architect",
    initials: "SI",
    description:
      "4+ years of engineering leadership. Drives architecture decisions, client strategy, and team growth.",
    skills: ["React", "Node.js", "System Design", "AWS"],
  },
  {
    name: "Lead Designer",
    role: "UI/UX Specialist",
    initials: "LD",
    description:
      "Pixel-perfect craftsman with a passion for accessibility, design systems, and conversion-optimised interfaces.",
    skills: ["Figma", "Prototyping", "Design Systems", "Motion"],
  },
  {
    name: "Backend Engineer",
    role: "API & Database Expert",
    initials: "BE",
    description:
      "Builds the robust engines under the hood -- APIs, databases, and cloud infrastructure that never go down.",
    skills: ["Node.js", "Java", "PostgreSQL", "Docker"],
  },
  {
    name: "Frontend Engineer",
    role: "React & Next.js Dev",
    initials: "FE",
    description:
      "Brings designs to life with blazing-fast, accessible, and beautifully animated frontends.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    name: "DevOps Engineer",
    role: "Cloud & CI/CD",
    initials: "DO",
    description:
      "Keeps the pipeline green and the servers healthy -- automated deployments, monitoring, and scaling.",
    skills: ["AWS", "Docker", "Kubernetes", "GitHub Actions"],
  },
  {
    name: "QA Engineer",
    role: "Testing & Quality",
    initials: "QA",
    description:
      "Catches every edge case before users do. Ensures every release meets our quality benchmark.",
    skills: ["Cypress", "Jest", "Manual QA", "Automation"],
  },
  {
    name: "Project Manager",
    role: "Delivery & Strategy",
    initials: "PM",
    description:
      "Keeps projects on track, stakeholders informed, and the team aligned on priorities and deadlines.",
    skills: ["Agile", "Scrum", "Jira", "Client Relations"],
  },
  {
    name: "Junior Developer",
    role: "Full Stack Trainee",
    initials: "JD",
    description:
      "Our rising star -- learning fast, contributing daily, and growing into the next generation of engineering talent.",
    skills: ["JavaScript", "React", "Node.js", "Git"],
  },
]

export function TeamSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.05 })

  return (
    <section ref={ref} className="relative py-28">
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Our Team"
          title="The People Behind the Code"
          description="An 8-member team of specialists, each bringing unique expertise to every project we deliver."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, i) => (
            <div
              key={member.initials + i}
              className={cn(
                "transition-all duration-700",
                isInView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              )}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <TiltCard className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-border/30 bg-card p-6 transition-all duration-300 hover:border-primary/30">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-lg font-bold text-primary transition-colors group-hover:bg-primary/20">
                    {member.initials}
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-primary">{member.role}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {member.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-secondary px-2 py-1 text-[10px] font-medium text-secondary-foreground"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
