'use client'

import Link from 'next/link'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BUSINESS, NAV_LINKS } from '@/lib/constants'
import { SVGWavePattern } from '@/components/ui/SVGWavePattern'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function Footer() {
  const currentYear = new Date().getFullYear()
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!footerRef.current) return

    const ctx = gsap.context(() => {
      const columns = footerRef.current?.querySelectorAll('.footer-col')
      if (!columns) return

      gsap.fromTo(
        columns,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="bg-pale-sand border-t border-sandy-edge relative overflow-hidden">
      {/* Subtle wave background */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-20">
        <SVGWavePattern className="w-full text-sandy-edge" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 relative">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div className="footer-col">
            <Link
              href="/"
              className="font-mono text-xs tracking-[0.2em] uppercase text-nantucket-slate hover:text-weathered-gold transition-colors duration-300"
            >
              {BUSINESS.shortName}
            </Link>
            <p className="mt-4 text-sm text-warm-gray leading-relaxed max-w-xs">
              {BUSINESS.tagline}
            </p>
            {/* Social links */}
            <div className="flex items-center gap-4 mt-6">
              {Object.entries(BUSINESS.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-warm-gray hover:text-weathered-gold transition-colors duration-300"
                  aria-label={`Follow us on ${platform}`}
                >
                  <SocialIcon platform={platform} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-driftwood mb-5">
              Navigation
            </h3>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-warm-gray hover:text-nantucket-slate hover:translate-x-1 transition-all duration-300 inline-block"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/faq"
                className="text-sm text-warm-gray hover:text-nantucket-slate hover:translate-x-1 transition-all duration-300 inline-block"
              >
                FAQ
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-driftwood mb-5">
              Contact
            </h3>
            <div className="flex flex-col gap-3 text-sm text-warm-gray">
              <a
                href={`mailto:${BUSINESS.email}`}
                className="hover:text-nantucket-slate transition-colors duration-300"
              >
                {BUSINESS.email}
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="hover:text-nantucket-slate transition-colors duration-300"
              >
                {BUSINESS.phone}
              </a>
              <p>{BUSINESS.address.full}</p>
              <p className="text-xs text-fog mt-1">
                {BUSINESS.hours.weekdays}
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-sandy-edge pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-fog">
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>

          {/* Coordinates Easter Egg */}
          <p className="font-mono text-[10px] tracking-[0.2em] text-fog/50 hover:text-weathered-gold/60 transition-colors duration-500 cursor-default">
            {BUSINESS.geo.latitude}&deg; N, {Math.abs(BUSINESS.geo.longitude)}
            &deg; W
          </p>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ platform }: { platform: string }) {
  const size = 18
  switch (platform) {
    case 'twitter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      )
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="3" />
          <path d="M8 11v5M8 8v.01M12 16v-5c0-1.5 1-2 2-2s2 .5 2 2v5" />
        </svg>
      )
    default:
      return null
  }
}
