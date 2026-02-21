"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { MagneticButton } from "@/components/magnetic-button"
import { cn } from "@/lib/utils"
import { ArrowRight, Sparkles } from "lucide-react"

export function CtaSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.2 })

  return (
    <section ref={ref} className="relative overflow-hidden py-32">
      {/* Animated background glows */}
      <div className="absolute inset-0">
        <div className="absolute left-[20%] top-[30%] h-80 w-80 animate-pulse-glow rounded-full bg-primary/8 blur-[120px]" />
        <div
          className="absolute right-[20%] top-[40%] h-80 w-80 animate-pulse-glow rounded-full bg-accent/8 blur-[120px]"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute bottom-[20%] left-[45%] h-64 w-64 animate-pulse-glow rounded-full bg-success/6 blur-[120px]"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div
          className={cn(
            "transition-all duration-700",
            isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          )}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-semibold text-primary backdrop-blur-sm">
            <Sparkles size={14} />
            Let&apos;s Build Together
          </span>
        </div>

        <h2
          className={cn(
            "text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl lg:text-6xl transition-all duration-700",
            isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          )}
          style={{ transitionDelay: "100ms" }}
        >
          Ready to Turn Your{" "}
          <span className="gradient-text text-glow">Vision</span> Into{" "}
          <span className="gradient-text text-glow-accent">Reality</span>?
        </h2>

        <p
          className={cn(
            "mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl transition-all duration-700",
            isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          )}
          style={{ transitionDelay: "200ms" }}
        >
          Whether it&apos;s a SaaS platform, e-commerce solution, or a
          full-scale travel booking system, we&apos;re here to deliver
          world-class software that scales.
        </p>

        <div
          className={cn(
            "mt-10 flex flex-wrap items-center justify-center gap-4 transition-all duration-700",
            isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          )}
          style={{ transitionDelay: "300ms" }}
        >
          <MagneticButton
            href="/contact"
            className="bg-primary text-primary-foreground hover:glow-primary"
          >
            Start a Project
            <ArrowRight size={18} />
          </MagneticButton>
          <MagneticButton
            href="/projects"
            className="border border-border text-foreground hover:border-primary/50 hover:text-primary"
          >
            View Our Work
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
