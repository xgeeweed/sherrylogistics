'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { getHomepageFAQs } from '@/lib/faq-data'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function FAQSection() {
  const faqs = getHomepageFAQs()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const itemsRef = useRef<HTMLDivElement>(null)
  const answerRefs = useRef<Map<number, HTMLDivElement>>(new Map())

  useEffect(() => {
    if (!sectionRef.current || !itemsRef.current) return

    const items = itemsRef.current.querySelectorAll('.faq-item')
    if (!items.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: itemsRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  const toggleFAQ = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }, [])

  // Animate answer open/close
  useEffect(() => {
    answerRefs.current.forEach((el, index) => {
      if (!el) return
      if (index === openIndex) {
        gsap.to(el, {
          height: 'auto',
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
        })
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        })
      }
    })
  }, [openIndex])

  return (
    <section ref={sectionRef} className="section-padding bg-pale-sand">
      <div className="max-w-3xl mx-auto px-6">
        <SectionHeader label="FAQ" title="Common Questions" align="center" />

        <div ref={itemsRef} className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item border border-sandy-edge bg-warm-white overflow-hidden group">
              <button
                onClick={() => toggleFAQ(i)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-soft-oyster/20 transition-colors duration-300"
                aria-expanded={openIndex === i}
              >
                <span className="font-sans text-sm md:text-base text-nantucket-slate pr-4 leading-relaxed">
                  {faq.question}
                </span>
                <span
                  className={`text-driftwood flex-shrink-0 transition-all duration-400 ${
                    openIndex === i ? 'rotate-45 text-weathered-gold' : ''
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 3v10M3 8h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
              <div
                ref={(el) => {
                  if (el) answerRefs.current.set(i, el)
                }}
                className="overflow-hidden"
                style={{ height: 0, opacity: 0 }}
              >
                <p className="px-6 pb-6 text-sm text-warm-gray leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
