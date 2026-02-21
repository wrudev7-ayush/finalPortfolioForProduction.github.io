"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { useInView } from "@/hooks/use-in-view"
import { SectionHeading } from "@/components/section-heading"
import { cn } from "@/lib/utils"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CTO, TravelFlow Inc.",
    avatar: "SM",
    rating: 5,
    text: "Exceptional work on our real-time flight booking platform. The system handles thousands of concurrent users seamlessly. The attention to performance and UX was world-class.",
  },
  {
    name: "James Rodriguez",
    role: "Founder, NexaCommerce",
    avatar: "JR",
    rating: 5,
    text: "The e-commerce platform exceeded every expectation. Our conversion rate jumped 35% within the first month. The AR product previews were a game-changer for our customers.",
  },
  {
    name: "Emily Chen",
    role: "Product Lead, HealthSync",
    avatar: "EC",
    rating: 5,
    text: "Our healthcare dashboard went from concept to production in record time. The real-time analytics and predictive features have genuinely improved patient outcomes.",
  },
  {
    name: "Michael Park",
    role: "CEO, Wanderlust Travels",
    avatar: "MP",
    rating: 5,
    text: "The complete travel booking ecosystem was built with incredible precision. Dynamic pricing, multi-vendor support, and a dashboard our agents actually love using.",
  },
  {
    name: "Priya Sharma",
    role: "VP Engineering, ScaleUp",
    avatar: "PS",
    rating: 5,
    text: "The design system created for our organization unified 5 product teams and cut our UI development time by 60%. The documentation and accessibility standards were impeccable.",
  },
]

const avatarGradients = [
  "from-primary to-accent",
  "from-accent to-primary",
  "from-success to-primary",
  "from-primary to-success",
  "from-accent to-success",
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={cn(
            "transition-colors",
            i < rating
              ? "fill-primary text-primary"
              : "fill-muted text-muted"
          )}
        />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { threshold: 0.1 })
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    )
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [isAutoPlaying, next])

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-32">
      {/* Background accent */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Testimonials"
          title="What Clients Say"
          description="Trusted by founders, CTOs, and product leaders to deliver exceptional software solutions."
        />

        <div
          className={cn(
            "relative mx-auto max-w-4xl transition-all duration-700",
            isInView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          )}
        >
          {/* Main testimonial */}
          <div className="relative overflow-hidden rounded-2xl border border-border/30 bg-card p-8 md:p-12">
            {/* Quote icon */}
            <div className="absolute right-8 top-8 text-primary/8">
              <Quote size={80} />
            </div>

            {/* Decorative line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-success" />

            <div className="relative">
              {/* Carousel slides */}
              <div className="min-h-[220px]">
                {testimonials.map((t, i) => (
                  <div
                    key={t.name}
                    className={cn(
                      "absolute inset-0 transition-all duration-500",
                      i === current
                        ? "translate-x-0 opacity-100"
                        : i < current
                          ? "-translate-x-8 opacity-0"
                          : "translate-x-8 opacity-0"
                    )}
                    aria-hidden={i !== current}
                  >
                    <StarRating rating={t.rating} />

                    <blockquote className="mt-6 text-lg leading-relaxed text-foreground md:text-xl">
                      &ldquo;{t.text}&rdquo;
                    </blockquote>

                    <div className="mt-8 flex items-center gap-4">
                      <div className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-primary-foreground",
                        avatarGradients[i % avatarGradients.length]
                      )}>
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {t.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrent(i)
                      setIsAutoPlaying(false)
                    }}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === current
                        ? "w-8 bg-primary"
                        : "w-2 bg-muted-foreground/20 hover:bg-muted-foreground/40"
                    )}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    prev()
                    setIsAutoPlaying(false)
                  }}
                  className="rounded-lg border border-border/30 p-2 text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => {
                    next()
                    setIsAutoPlaying(false)
                  }}
                  className="rounded-lg border border-border/30 p-2 text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:text-primary"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
