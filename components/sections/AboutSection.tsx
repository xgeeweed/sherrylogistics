'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SVGLighthouse } from '@/components/ui/SVGLighthouse'
import { DotGrid } from '@/components/ui/DotGrid'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Staggered line-by-line text reveal
      const lines = sectionRef.current?.querySelectorAll('.about-line')
      if (lines) {
        gsap.fromTo(
          lines,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        )
      }

      // Pull quote accent line draws in
      const quoteLine = sectionRef.current?.querySelector('.quote-line')
      if (quoteLine) {
        gsap.fromTo(
          quoteLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.8,
            ease: 'power2.out',
            transformOrigin: 'top',
            scrollTrigger: {
              trigger: quoteLine,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      // Parallax lighthouse — floats up gently
      const lighthouse = sectionRef.current?.querySelector('.lighthouse-svg')
      if (lighthouse) {
        gsap.fromTo(
          lighthouse,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )

        gsap.to(lighthouse, {
          y: -50,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }

      // Dot grid counter-parallax
      const dots = sectionRef.current?.querySelector('.dot-grid')
      if (dots) {
        gsap.to(dots, {
          y: 30,
          rotate: 5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="section-padding bg-warm-white relative overflow-hidden">
      {/* Subtle background line accent */}
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-sandy-edge/30 to-transparent hidden xl:block" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div>
            <span className="about-line block font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-6 inline-flex items-center gap-3">
              <span className="w-6 h-px bg-weathered-gold" />
              Our Story
            </span>

            <h2 className="about-line font-serif text-3xl sm:text-4xl md:text-5xl text-nantucket-slate leading-[1.1] mb-8">
              Rooted in Nantucket.
              <br />
              <span className="text-driftwood">Reaching Everywhere.</span>
            </h2>

            <div className="space-y-5">
              <p className="about-line text-warm-gray leading-relaxed">
                Aidan Sherry Logistics &amp; Consulting was founded on a simple belief:
                every business deserves a digital presence as thoughtful and well-crafted
                as the work they do. Based on Nantucket Island, we bring big-city
                technical expertise to a community we know and love.
              </p>
              <p className="about-line text-warm-gray leading-relaxed">
                We don&apos;t use templates. We don&apos;t use page builders. Every line of code
                is hand-written, every design decision is intentional, and every
                project is a partnership. From luxury home builders to cultural
                institutions to AI startups, our clients trust us to elevate their
                brand in the digital space.
              </p>
              <p className="about-line text-warm-gray leading-relaxed">
                As one of the only agencies on Cape Cod offering AEO (Answer Engine
                Optimization), we&apos;re not just keeping up with the future of search
                — we&apos;re building it.
              </p>
            </div>

            {/* Pull quote */}
            <div className="about-line mt-10 pl-6 relative">
              <div className="quote-line absolute left-0 top-0 w-0.5 h-full bg-weathered-gold" />
              <p className="font-serif text-lg text-nantucket-slate italic leading-relaxed">
                &ldquo;Advanced solutions made simple — that&apos;s what drives every
                project we take on.&rdquo;
              </p>
              <span className="font-mono text-xs tracking-[0.1em] uppercase text-driftwood mt-3 block">
                — Aidan Sherry, Founder
              </span>
            </div>
          </div>

          {/* Graphic column */}
          <div className="relative flex items-center justify-center lg:justify-end h-80 lg:h-auto">
            <SVGLighthouse className="lighthouse-svg w-44 md:w-56 lg:w-64 text-ocean-mist" />
            <DotGrid className="dot-grid absolute -bottom-8 -left-6 w-36 text-nantucket-slate opacity-60" />

            {/* Decorative circle */}
            <div className="absolute top-8 right-8 w-32 h-32 rounded-full border border-sandy-edge/30 hidden lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
