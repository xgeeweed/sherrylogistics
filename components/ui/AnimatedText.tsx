'use client'

import { useRef, useEffect, useMemo } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

interface AnimatedTextProps {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  className?: string
  stagger?: number
  delay?: number
  scrollTrigger?: boolean
}

export function AnimatedText({
  text,
  as: Tag = 'h1',
  className = '',
  stagger = 0.05,
  delay = 0,
  scrollTrigger = true,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement>(null)

  const words = useMemo(() => text.split(' '), [text])

  useEffect(() => {
    if (!containerRef.current) return

    const wordElements = containerRef.current.querySelectorAll('.anim-word')
    if (!wordElements.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordElements,
        {
          y: '100%',
          opacity: 0,
        },
        {
          y: '0%',
          opacity: 1,
          duration: 0.8,
          delay,
          stagger,
          ease: 'power3.out',
          ...(scrollTrigger
            ? {
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: 'top 85%',
                  once: true,
                },
              }
            : {}),
        }
      )
    })

    return () => ctx.revert()
  }, [delay, stagger, scrollTrigger])

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={containerRef} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <span className="anim-word inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  )
}
