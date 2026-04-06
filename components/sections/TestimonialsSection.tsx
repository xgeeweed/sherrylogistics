'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TESTIMONIALS } from '@/lib/testimonials-data'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const quoteRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const switchTestimonial = useCallback(
    (index: number) => {
      if (!quoteRef.current || index === active) return

      gsap.to(quoteRef.current, {
        opacity: 0,
        y: 12,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => {
          setActive(index)
          gsap.fromTo(
            quoteRef.current,
            { opacity: 0, y: -12 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
          )
        },
      })
    },
    [active]
  )

  // Auto-advance
  useEffect(() => {
    if (paused) return

    intervalRef.current = setInterval(() => {
      const next = (active + 1) % TESTIMONIALS.length
      switchTestimonial(next)
    }, 6000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [active, paused, switchTestimonial])

  // Progress bar animation
  useEffect(() => {
    if (!progressRef.current || paused) return

    gsap.fromTo(
      progressRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 6,
        ease: 'none',
        transformOrigin: 'left',
      }
    )
  }, [active, paused])

  // Entrance animation
  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const elements = sectionRef.current?.querySelectorAll('.testimonial-reveal')
      if (!elements) return

      gsap.fromTo(
        elements,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const testimonial = TESTIMONIALS[active]

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-warm-white relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Quotation mark */}
        <div className="testimonial-reveal mb-6">
          <svg
            width="48"
            height="36"
            viewBox="0 0 48 36"
            fill="none"
            className="mx-auto text-sandy-edge"
          >
            <path
              d="M0 36V22.5C0 16.5 1 11.625 3 7.875C5.25 3.875 9 1 14.25 0L16.5 5.25C13 6.25 10.5 8.125 9 10.875C7.75 13.375 7.25 15.75 7.5 18H14.25C16.75 18 18.5 18.625 19.5 19.875C20.5 21.125 21 22.75 21 24.75V33C21 35 19.75 36 17.25 36H0ZM27 36V22.5C27 16.5 28 11.625 30 7.875C32.25 3.875 36 1 41.25 0L43.5 5.25C40 6.25 37.5 8.125 36 10.875C34.75 13.375 34.25 15.75 34.5 18H41.25C43.75 18 45.5 18.625 46.5 19.875C47.5 21.125 48 22.75 48 24.75V33C48 35 46.75 36 44.25 36H27Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Quote */}
        <div ref={quoteRef} className="testimonial-reveal min-h-[200px] flex flex-col items-center justify-center">
          <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-nantucket-slate leading-relaxed mb-8 max-w-3xl">
            {testimonial.quote}
          </blockquote>
          <div>
            <p className="font-mono text-xs tracking-[0.15em] uppercase text-driftwood">
              {testimonial.author}
            </p>
            <p className="text-sm text-warm-gray mt-1">
              {testimonial.role && `${testimonial.role}, `}
              {testimonial.company}
            </p>
          </div>
        </div>

        {/* Navigation dots + progress */}
        <div className="testimonial-reveal flex items-center justify-center gap-4 mt-10">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => switchTestimonial(i)}
              className="relative group py-2"
              aria-label={`View testimonial ${i + 1}`}
            >
              <span
                className={`block rounded-full transition-all duration-500 ${
                  i === active
                    ? 'w-8 h-1 bg-weathered-gold'
                    : 'w-2 h-2 bg-sandy-edge group-hover:bg-ocean-mist'
                }`}
              />
              {i === active && (
                <span
                  ref={i === active ? progressRef : undefined}
                  className="absolute inset-0 rounded-full bg-driftwood/30 origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
