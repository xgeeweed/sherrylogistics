'use client'

import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function useGSAP<T extends HTMLElement = HTMLDivElement>(
  callback: () => void,
  deps: React.DependencyList = []
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      callback()
    }, ref.current)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: {
    from?: gsap.TweenVars
    to?: gsap.TweenVars
    trigger?: ScrollTrigger.Vars
  } = {}
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        {
          y: 40,
          opacity: 0,
          ...options.from,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          ...options.to,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            once: true,
            ...options.trigger,
          },
        }
      )
    }, ref.current)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}

export { gsap, ScrollTrigger }
