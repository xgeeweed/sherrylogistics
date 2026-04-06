'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { NAV_LINKS, BUSINESS } from '@/lib/constants'

const SECTION_IDS = ['services', 'work', 'about', 'contact']

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Track active section
      let current = ''
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom > 200) {
            current = id
          }
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href: string) => {
    const sectionId = href.replace('/#', '')
    return activeSection === sectionId
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? 'bg-warm-white/95 backdrop-blur-md border-b border-sandy-edge/60 shadow-[0_1px_3px_rgba(0,0,0,0.03)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="group font-mono text-xs tracking-[0.2em] uppercase text-nantucket-slate transition-colors duration-300"
        >
          <span className="group-hover:text-weathered-gold transition-colors duration-300">
            {BUSINESS.shortName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative font-mono text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                isActive(link.href)
                  ? 'text-nantucket-slate'
                  : 'text-warm-gray hover:text-nantucket-slate'
              }`}
            >
              {link.label}
              {/* Active indicator line */}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-weathered-gold transition-all duration-500 ${
                  isActive(link.href) ? 'w-full' : 'w-0'
                }`}
              />
            </Link>
          ))}
          <Link
            href="/#contact"
            className="font-mono text-xs tracking-[0.15em] uppercase px-5 py-2.5 bg-weathered-gold text-warm-white rounded-sm hover:bg-driftwood transition-all duration-300 hover:-translate-y-px hover:shadow-md"
          >
            Start a Project
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span
            className={`block w-6 h-px bg-nantucket-slate transition-all duration-300 origin-center ${
              mobileOpen ? 'rotate-45 translate-y-[3.5px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-nantucket-slate transition-all duration-300 origin-center ${
              mobileOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-warm-white/98 backdrop-blur-md border-t border-sandy-edge/60 px-6 py-8 flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`font-mono text-sm tracking-[0.15em] uppercase transition-colors ${
                isActive(link.href)
                  ? 'text-weathered-gold'
                  : 'text-nantucket-slate hover:text-weathered-gold'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-sm tracking-[0.15em] uppercase px-5 py-3 bg-weathered-gold text-warm-white rounded-sm text-center hover:bg-driftwood transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </header>
  )
}
