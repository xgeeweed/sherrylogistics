'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { PORTFOLIO } from '@/lib/portfolio-data'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return

    const cards = cardsRef.current.querySelectorAll('.portfolio-card')
    if (!cards.length) return

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        // Staggered card entrance from alternating sides
        const inner = card.querySelector('.portfolio-inner')
        const arrow = card.querySelector('.portfolio-arrow')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            once: true,
          },
        })

        tl.fromTo(
          card,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }
        )

        if (arrow) {
          tl.fromTo(
            arrow,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' },
            '-=0.4'
          )
        }
      })

      // Parallax on the decorative number overlay
      const numbers = cardsRef.current?.querySelectorAll('.portfolio-index')
      if (numbers) {
        numbers.forEach((num) => {
          gsap.to(num, {
            y: -20,
            scrollTrigger: {
              trigger: num,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 2,
            },
          })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="section-padding bg-pale-sand">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Our Work"
          title="Projects That Speak for Themselves"
          description="Real clients, real results. Every project is a partnership built on trust, craft, and measurable outcomes."
        />

        <div ref={cardsRef} className="space-y-5 md:space-y-6">
          {PORTFOLIO.map((item, index) => (
            <a
              key={item.slug}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-card group block relative p-8 md:p-12 bg-warm-white border border-sandy-edge/80 hover:border-ocean-mist/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.05)] overflow-hidden"
            >
              {/* Subtle hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-weathered-gold/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Large index number — parallax */}
              <span className="portfolio-index absolute -right-4 md:right-8 top-1/2 -translate-y-1/2 font-serif text-[8rem] md:text-[10rem] text-sandy-edge/30 leading-none pointer-events-none select-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="portfolio-inner relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-[0.15em] uppercase text-driftwood px-3 py-1 border border-sandy-edge rounded-full group-hover:border-ocean-mist/40 transition-colors duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-fog px-3 py-1">
                      {item.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-nantucket-slate group-hover:text-weathered-gold transition-colors duration-400">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-warm-gray mt-3 max-w-lg leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                {/* Arrow */}
                <div className="portfolio-arrow flex-shrink-0 self-end md:self-center">
                  <div className="w-12 h-12 rounded-full border border-sandy-edge flex items-center justify-center group-hover:border-weathered-gold group-hover:bg-weathered-gold transition-all duration-400 group-hover:scale-110">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="text-nantucket-slate group-hover:text-warm-white transition-colors duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      <path
                        d="M4 12L12 4M12 4H5M12 4V11"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
