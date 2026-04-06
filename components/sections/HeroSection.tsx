'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/Button'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const waveRef = useRef<SVGSVGElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.hero-word')
      const wavePaths = waveRef.current?.querySelectorAll('path')
      if (!words) return

      // Master timeline with orchestrated entrance
      const tl = gsap.timeline({ delay: 0.4 })

      // 1. Wave drawing animation
      if (wavePaths) {
        wavePaths.forEach((path) => {
          const length = path.getTotalLength()
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          })
        })

        tl.to(wavePaths, {
          strokeDashoffset: 0,
          duration: 2.5,
          stagger: 0.3,
          ease: 'power2.inOut',
        }, 0)
      }

      // 2. Label slide in
      tl.fromTo(
        labelRef.current,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
        0.2
      )

      // 3. Headline words cascade
      tl.fromTo(
        words,
        { y: '120%', opacity: 0, rotateX: 40 },
        {
          y: '0%',
          opacity: 1,
          rotateX: 0,
          duration: 1,
          stagger: 0.06,
          ease: 'power3.out',
        },
        0.5
      )

      // 4. Subtext fade up
      tl.fromTo(
        subtextRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )

      // 5. CTA buttons stagger in
      tl.fromTo(
        ctaRef.current?.children ?? [],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.4'
      )

      // 6. Scroll indicator
      tl.fromTo(
        scrollRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      )

      // 7. Dot grid parallax on scroll
      if (gridRef.current) {
        gsap.to(gridRef.current, {
          y: -60,
          opacity: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }

      // 8. Parallax wave on scroll
      if (waveRef.current) {
        gsap.to(waveRef.current, {
          y: 40,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.5,
          },
        })
      }

      // 9. Scroll indicator pulsing loop
      const scrollLine = scrollRef.current?.querySelector('.scroll-line-inner')
      if (!scrollLine) return
      gsap.to(scrollLine, {
        y: 20,
        duration: 1.5,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const headlineWords = 'We Build Digital Experiences That Elevate Brands'.split(' ')

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated wave pattern — draws on load, parallax on scroll */}
      <div className="absolute inset-0 flex items-end pointer-events-none">
        <svg
          ref={waveRef}
          viewBox="0 0 1200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full text-ocean-mist"
          aria-hidden="true"
        >
          <path
            d="M0 100 C150 50, 300 150, 450 100 S750 50, 900 100 S1050 150, 1200 100"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.35"
            fill="none"
          />
          <path
            d="M0 130 C200 80, 350 180, 500 130 S800 80, 950 130 S1100 180, 1200 130"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.2"
            fill="none"
          />
          <path
            d="M0 70 C100 20, 250 120, 400 70 S700 20, 850 70 S1000 120, 1200 70"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.12"
            fill="none"
          />
        </svg>
      </div>

      {/* Dot grid accent — parallax on scroll */}
      <div
        ref={gridRef}
        className="absolute top-24 right-12 w-56 h-56 opacity-[0.04] hidden md:block"
      >
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {Array.from({ length: 100 }).map((_, i) => (
            <circle
              key={i}
              cx={(i % 10) * 20 + 10}
              cy={Math.floor(i / 10) * 20 + 10}
              r="1.5"
              fill="currentColor"
            />
          ))}
        </svg>
      </div>

      {/* Subtle corner accent line */}
      <div className="absolute top-0 left-0 w-px h-32 bg-gradient-to-b from-transparent via-sandy-edge to-transparent hidden lg:block" />
      <div className="absolute top-0 left-0 h-px w-32 bg-gradient-to-r from-transparent via-sandy-edge to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 py-32 md:py-0 relative z-10">
        <div className="max-w-4xl">
          {/* Label */}
          <div ref={labelRef} className="mb-8 opacity-0">
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood inline-flex items-center gap-3">
              <span className="w-8 h-px bg-weathered-gold" />
              Nantucket&apos;s Digital Partner
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-nantucket-slate leading-[1.05] mb-8"
            style={{ perspective: '800px' }}
            aria-label="We Build Digital Experiences That Elevate Brands"
          >
            {headlineWords.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.2em]">
                <span className="hero-word inline-block" style={{ transformOrigin: 'left bottom' }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="text-lg md:text-xl text-warm-gray max-w-xl leading-relaxed mb-10 opacity-0"
          >
            Bespoke web design, digital marketing &amp; AEO/SEO consulting
            — rooted in Nantucket, reaching everywhere.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
            <Button href="/#contact" variant="primary">
              Start a Project
            </Button>
            <Button href="/#work" variant="secondary">
              View Our Work
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-fog">
          Scroll
        </span>
        <div className="w-px h-10 bg-sandy-edge/50 relative overflow-hidden">
          <div className="scroll-line-inner w-full h-3 bg-weathered-gold/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}
