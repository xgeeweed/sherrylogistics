'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHeader({
  label,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    const elements = ref.current.querySelectorAll('.header-anim')
    if (!elements.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        elements,
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const alignment = align === 'center' ? 'text-center mx-auto' : ''

  return (
    <div ref={ref} className={`max-w-2xl mb-14 md:mb-20 ${alignment}`}>
      <span className={`header-anim block font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-4 ${
        align === 'left' ? 'inline-flex items-center gap-3' : ''
      }`}>
        {align === 'left' && <span className="w-6 h-px bg-weathered-gold" />}
        {label}
      </span>
      <h2 className="header-anim font-serif text-3xl sm:text-4xl md:text-5xl text-nantucket-slate leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="header-anim text-warm-gray text-lg mt-5 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
