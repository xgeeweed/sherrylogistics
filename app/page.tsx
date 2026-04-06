import { HeroSection } from '@/components/sections/HeroSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { DifferentiatorMarquee } from '@/components/sections/DifferentiatorMarquee'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { SectionDividerWave } from '@/components/ui/SectionDivider'
import { FAQSchema } from '@/components/seo/FAQSchema'
import { buildWebPageSchema } from '@/lib/structured-data'
import { getHomepageFAQs } from '@/lib/faq-data'
import { BUSINESS } from '@/lib/constants'

export default function Home() {
  const homepageFAQs = getHomepageFAQs()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: `${BUSINESS.shortName} — Nantucket Web Design & Digital Marketing`,
              description: BUSINESS.description,
              url: BUSINESS.url,
            })
          ),
        }}
      />
      <FAQSchema faqs={homepageFAQs} />

      {/* 1. Hero — warm-white bg */}
      <HeroSection />

      {/* Transition: warm-white → warm-white (services) — subtle separator */}
      <div className="max-w-7xl mx-auto px-6" aria-hidden="true">
        <div className="h-px bg-gradient-to-r from-transparent via-sandy-edge to-transparent" />
      </div>

      {/* 2. Services — warm-white bg */}
      <ServicesSection />

      {/* Transition: warm-white → pale-sand */}
      <SectionDividerWave from="#FAFAF7" to="#F5F0EB" />

      {/* 3. Portfolio — pale-sand bg */}
      <PortfolioSection />

      {/* Transition: pale-sand → warm-white */}
      <SectionDividerWave from="#F5F0EB" to="#FAFAF7" />

      {/* 4. About — warm-white bg */}
      <AboutSection />

      {/* Transition: warm-white → pale-sand (marquee) */}
      <SectionDividerWave from="#FAFAF7" to="#F5F0EB" />

      {/* 5. Differentiator Marquee — pale-sand bg */}
      <DifferentiatorMarquee />

      {/* Transition: pale-sand → warm-white */}
      <SectionDividerWave from="#F5F0EB" to="#FAFAF7" />

      {/* 6. Testimonials — warm-white bg */}
      <TestimonialsSection />

      {/* Transition: warm-white → pale-sand */}
      <SectionDividerWave from="#FAFAF7" to="#F5F0EB" />

      {/* 7. FAQ — pale-sand bg */}
      <FAQSection />

      {/* Transition: pale-sand → warm-white */}
      <SectionDividerWave from="#F5F0EB" to="#FAFAF7" />

      {/* 8. Contact — warm-white bg */}
      <ContactSection />
    </>
  )
}
