"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { AnimatedCounter } from "@/components/animated-counter"
import { stats } from "@/lib/data"
import { cn } from "@/lib/utils"
import { Users, Briefcase, Clock, Heart } from "lucide-react"

const icons = [Clock, Briefcase, Users, Heart]

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { threshold: 0.3 })

  return (
    <section ref={ref} className="relative border-y border-border/20 bg-card/30 py-20">
      {/* Subtle shimmer */}
      <div className="shimmer-line absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = icons[i]
            return (
              <div
                key={stat.label}
                className={cn(
                  "group text-center transition-all duration-700",
                  isInView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                )}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/5 text-primary transition-all duration-300 group-hover:bg-primary/10 group-hover:border-primary/40">
                  <Icon size={20} />
                </div>
                <div className="text-4xl font-bold text-foreground md:text-5xl">
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
