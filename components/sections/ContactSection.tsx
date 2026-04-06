'use client'

import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/Button'
import { BUSINESS } from '@/lib/constants'
import { DotGrid } from '@/components/ui/DotGrid'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Orchestrated entrance
      const elements = sectionRef.current?.querySelectorAll('.contact-reveal')
      if (!elements) return

      gsap.fromTo(
        elements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )

      // Form fields slide in from right
      const fields = sectionRef.current?.querySelectorAll('.form-field')
      if (fields) {
        gsap.fromTo(
          fields,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="section-padding bg-warm-white relative overflow-hidden">
      {/* Decorative background elements */}
      <DotGrid className="absolute -top-10 -right-10 w-44 text-nantucket-slate opacity-[0.03] hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Info */}
          <div>
            <span className="contact-reveal block font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-6 inline-flex items-center gap-3">
              <span className="w-6 h-px bg-weathered-gold" />
              Get in Touch
            </span>

            <h2 className="contact-reveal font-serif text-3xl sm:text-4xl md:text-5xl text-nantucket-slate leading-[1.1] mb-8">
              Let&apos;s Build
              <br />
              <span className="text-driftwood">Something Together</span>
            </h2>

            <div className="contact-reveal space-y-5 text-warm-gray">
              <a
                href={`mailto:${BUSINESS.email}`}
                className="block text-lg hover:text-weathered-gold transition-colors duration-300 group"
              >
                <span className="text-fog text-xs font-mono tracking-wider uppercase block mb-1">Email</span>
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">{BUSINESS.email}</span>
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="block text-lg hover:text-weathered-gold transition-colors duration-300 group"
              >
                <span className="text-fog text-xs font-mono tracking-wider uppercase block mb-1">Phone</span>
                <span className="group-hover:translate-x-1 inline-block transition-transform duration-300">{BUSINESS.phone}</span>
              </a>
              <div>
                <span className="text-fog text-xs font-mono tracking-wider uppercase block mb-1">Address</span>
                <p className="text-lg">{BUSINESS.address.full}</p>
              </div>
              <div>
                <span className="text-fog text-xs font-mono tracking-wider uppercase block mb-1">Hours</span>
                <p>{BUSINESS.hours.weekdays}</p>
                <p className="text-sm text-fog mt-0.5">{BUSINESS.hours.weekends}</p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {submitted ? (
              <div className="contact-reveal p-12 border border-sandy-edge text-center bg-pale-sand/30">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-weathered-gold/10 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-weathered-gold">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="font-serif text-2xl text-nantucket-slate block">
                  Thank you
                </span>
                <p className="text-warm-gray mt-3">
                  We&apos;ll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Name */}
                <div className="form-field relative">
                  <label
                    htmlFor="name"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none font-mono text-[11px] tracking-[0.15em] uppercase ${
                      focusedField === 'name' || formState.name
                        ? '-top-5 text-weathered-gold text-[10px]'
                        : 'top-3 text-driftwood'
                    }`}
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-0 py-3 bg-transparent border-b border-sandy-edge text-nantucket-slate focus:border-weathered-gold focus:outline-none transition-colors duration-500"
                  />
                  <div
                    className={`absolute bottom-0 left-0 h-px bg-weathered-gold transition-all duration-500 ${
                      focusedField === 'name' ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>

                {/* Email */}
                <div className="form-field relative">
                  <label
                    htmlFor="email"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none font-mono text-[11px] tracking-[0.15em] uppercase ${
                      focusedField === 'email' || formState.email
                        ? '-top-5 text-weathered-gold text-[10px]'
                        : 'top-3 text-driftwood'
                    }`}
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-0 py-3 bg-transparent border-b border-sandy-edge text-nantucket-slate focus:border-weathered-gold focus:outline-none transition-colors duration-500"
                  />
                  <div
                    className={`absolute bottom-0 left-0 h-px bg-weathered-gold transition-all duration-500 ${
                      focusedField === 'email' ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>

                {/* Message */}
                <div className="form-field relative">
                  <label
                    htmlFor="message"
                    className={`absolute left-0 transition-all duration-300 pointer-events-none font-mono text-[11px] tracking-[0.15em] uppercase ${
                      focusedField === 'message' || formState.message
                        ? '-top-5 text-weathered-gold text-[10px]'
                        : 'top-3 text-driftwood'
                    }`}
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full px-0 py-3 bg-transparent border-b border-sandy-edge text-nantucket-slate focus:border-weathered-gold focus:outline-none transition-colors duration-500 resize-none"
                  />
                  <div
                    className={`absolute bottom-0 left-0 h-px bg-weathered-gold transition-all duration-500 ${
                      focusedField === 'message' ? 'w-full' : 'w-0'
                    }`}
                  />
                </div>

                <div className="form-field pt-2">
                  <Button type="submit" variant="primary">
                    Send Message
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
