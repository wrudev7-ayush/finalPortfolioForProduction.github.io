"use client"

import { useEffect, useState } from "react"
import { ArrowDown, ArrowRight, Zap, Globe, Code2 } from "lucide-react"
import { MagneticButton } from "@/components/magnetic-button"

const roles = [
  "Full Stack Development",
  "UI/UX Design Agency",
  "API Integration Experts",
  "Payment Solutions",
]

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
          if (displayText.length === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          setDisplayText(currentRole.slice(0, displayText.length - 1))
          if (displayText.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 40 : 80
    )
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0">
        <div className="absolute left-[15%] top-[20%] h-[500px] w-[500px] animate-morph rounded-full bg-primary/8 blur-[100px]" />
        <div className="absolute right-[10%] top-[30%] h-[400px] w-[400px] animate-morph rounded-full bg-accent/8 blur-[100px]" style={{ animationDelay: "2s" }} />
        <div className="absolute bottom-[15%] left-[40%] h-[350px] w-[350px] animate-morph rounded-full bg-success/6 blur-[100px]" style={{ animationDelay: "4s" }} />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbit elements */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="animate-orbit opacity-20" style={{ animationDuration: "25s" }}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
            <Code2 size={18} className="text-primary" />
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="animate-orbit opacity-20" style={{ animationDuration: "30s", animationDelay: "-10s" }}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent/10">
            <Globe size={18} className="text-accent" />
          </div>
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="animate-orbit opacity-20" style={{ animationDuration: "35s", animationDelay: "-20s" }}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-success/30 bg-success/10">
            <Zap size={18} className="text-success" />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <div className="animate-slide-up">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Your Trusted Tech Partner
          </span>
        </div>

        <h1
          className="animate-slide-up text-5xl font-bold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="block text-foreground">We Are</span>
          <span className="gradient-text text-glow">Subupee</span>{" "}
          <span className="gradient-text text-glow-accent">Infotech</span>
        </h1>

        <div
          className="mt-6 flex h-12 items-center justify-center animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="font-mono text-xl text-muted-foreground md:text-2xl">
            {displayText}
            <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-primary" style={{ height: "1.2em" }} />
          </span>
        </div>

        <p
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground animate-slide-up md:text-xl"
          style={{ animationDelay: "0.3s" }}
        >
          A tech agency with <span className="font-semibold text-primary">4+ years</span> of experience and an{" "}
          <span className="font-semibold text-accent">8-member expert team</span>{" "}
          delivering scalable web applications and digital solutions that drive real business growth.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-4 animate-slide-up"
          style={{ animationDelay: "0.4s" }}
        >
          <MagneticButton
            href="/projects"
            className="bg-primary text-primary-foreground hover:glow-primary"
          >
            View Projects
            <ArrowRight size={18} />
          </MagneticButton>
          <MagneticButton
            href="/contact"
            className="border border-border text-foreground hover:border-primary/50 hover:text-primary"
          >
            Get in Touch
          </MagneticButton>
        </div>

        {/* Tech stack strip */}
        <div
          className="mx-auto mt-16 flex max-w-lg flex-wrap items-center justify-center gap-3 animate-slide-up"
          style={{ animationDelay: "0.5s" }}
        >
          {["React", "Next.js", "Node.js", "TypeScript", "AWS"].map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border/50 bg-card/50 px-3 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/30 hover:text-primary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
