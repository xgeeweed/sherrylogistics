'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const ITEMS = [
  '10+ Years Experience',
  '50+ Projects Delivered',
  'Nantucket Born & Based',
  'AI-Forward Approach',
  'Custom Code, No Templates',
  'AEO & SEO Experts',
]

export function DifferentiatorMarquee() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!trackRef.current || !sectionRef.current) return

    const ctx = gsap.context(() => {
      // Marquee continuous scroll
      gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 35,
        ease: 'none',
        repeat: -1,
      })

      // Section entrance — scale from slightly smaller
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const renderItems = () =>
    ITEMS.map((item, i) => (
      <span key={i} className="flex items-center gap-8 px-8 whitespace-nowrap">
        <span className="font-serif text-2xl sm:text-3xl md:text-4xl text-nantucket-slate/80">
          {item}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-weathered-gold/60 flex-shrink-0" />
      </span>
    ))

  return (
    <section
      ref={sectionRef}
      className="py-14 md:py-20 bg-pale-sand overflow-hidden relative"
    >
      {/* Edge fades for seamless loop illusion */}
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-pale-sand to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-pale-sand to-transparent z-10 pointer-events-none" />

      <div ref={trackRef} className="flex w-max">
        <div className="flex">{renderItems()}</div>
        <div className="flex">{renderItems()}</div>
      </div>
    </section>
  )
}
