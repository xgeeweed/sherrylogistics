'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SERVICES } from '@/lib/services-data'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return

    const cards = cardsRef.current.querySelectorAll('.service-card')
    if (!cards.length) return

    const ctx = gsap.context(() => {
      // Cards stagger entrance
      gsap.fromTo(
        cards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )

      // Animate the accent lines within each card
      const accentLines = cardsRef.current?.querySelectorAll('.accent-line')
      if (accentLines) {
        gsap.fromTo(
          accentLines,
          { width: 0 },
          {
            width: 32,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="What We Do"
          title="Services Built for Growth"
          description="Three core disciplines, one integrated approach. We don't just build websites — we build digital ecosystems that drive measurable results."
        />

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {SERVICES.map((service) => (
            <Link
              key={service.number}
              href={`/services/${service.slug}`}
              className="service-card group block p-8 md:p-10 border border-sandy-edge bg-warm-white hover:bg-soft-oyster/30 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)] relative overflow-hidden"
            >
              {/* Subtle top border that reveals on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-weathered-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />

              {/* Number */}
              <span className="font-serif text-5xl md:text-6xl text-sandy-edge/70 group-hover:text-ocean-mist/60 transition-colors duration-500 block">
                {service.number}
              </span>

              {/* Title */}
              <h3 className="font-serif text-xl md:text-2xl text-nantucket-slate mt-6 mb-3 group-hover:text-weathered-gold transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-warm-gray text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features preview */}
              <ul className="space-y-1.5 mb-6">
                {service.features.slice(0, 3).map((feature, i) => (
                  <li
                    key={i}
                    className="text-xs text-fog flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-ocean-mist flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Accent line + arrow */}
              <div className="flex items-center gap-3">
                <div className="accent-line h-px bg-weathered-gold" style={{ width: 0 }} />
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="text-weathered-gold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300"
                >
                  <path
                    d="M2 7h10M8 3l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
