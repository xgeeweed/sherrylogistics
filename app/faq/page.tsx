import { buildMetadata } from '@/lib/metadata'
import {
  buildWebPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/structured-data'
import { FAQS } from '@/lib/faq-data'
import { BUSINESS } from '@/lib/constants'
import { FAQSchema } from '@/components/seo/FAQSchema'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

export const metadata = buildMetadata({
  title: 'Frequently Asked Questions — Web Design, SEO & AEO',
  description:
    'Answers to common questions about custom web design, SEO, AEO (Answer Engine Optimization), digital marketing, pricing, and timelines from Sherry Logistics on Nantucket.',
  path: '/faq',
})

const CATEGORY_LABELS: Record<string, string> = {
  'web-design': 'Web Design & Development',
  seo: 'SEO & AEO (Answer Engine Optimization)',
  marketing: 'Digital Marketing',
  general: 'General',
}

const CATEGORY_ORDER = ['web-design', 'seo', 'marketing', 'general'] as const

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: 'Frequently Asked Questions',
              description:
                'Answers to common questions about web design, SEO, AEO, digital marketing, pricing, and timelines from Sherry Logistics.',
              url: `${BUSINESS.url}/faq`,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: 'Home', url: BUSINESS.url },
              { name: 'FAQ', url: `${BUSINESS.url}/faq` },
            ])
          ),
        }}
      />
      <FAQSchema faqs={FAQS} />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            label="FAQ"
            title="Frequently Asked Questions"
            description="Sherry Logistics answers the most common questions about custom web design, SEO, AEO, digital marketing, pricing, and project timelines for Nantucket and Cape Cod businesses."
          />

          {CATEGORY_ORDER.map((category) => {
            const categoryFaqs = FAQS.filter((f) => f.category === category)
            if (categoryFaqs.length === 0) return null
            return (
              <div key={category} className="mb-12">
                <ScrollReveal>
                  <h2 className="font-serif text-2xl text-nantucket-slate mb-6 border-b border-sandy-edge pb-3">
                    {CATEGORY_LABELS[category]}
                  </h2>
                </ScrollReveal>
                <div className="space-y-6">
                  {categoryFaqs.map((faq, i) => (
                    <ScrollReveal key={faq.question} delay={i * 0.05}>
                      <div className="bg-pale-sand border border-sandy-edge rounded-sm p-6">
                        <h3 className="font-serif text-lg text-nantucket-slate mb-3">
                          {faq.question}
                        </h3>
                        <p className="text-warm-gray leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            )
          })}

          <ScrollReveal>
            <div className="bg-soft-oyster border border-sandy-edge rounded-sm p-8 text-center mt-8">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-3">
                Still Have Questions?
              </h2>
              <p className="text-warm-gray mb-6">
                Reach out for a free 30-minute consultation. We are happy to
                discuss your project, timeline, and budget.
              </p>
              <Button href="/contact">Get in Touch</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
