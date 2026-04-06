import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import {
  buildWebPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/structured-data'
import { SERVICES } from '@/lib/services-data'
import { BUSINESS } from '@/lib/constants'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

export const metadata = buildMetadata({
  title: 'Services — Web Design, Digital Marketing & AEO/SEO',
  description:
    'Sherry Logistics offers custom web design, digital marketing, and AEO/SEO services for businesses on Nantucket, Cape Cod, and across Massachusetts. Explore our full service offerings.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: 'Services — Web Design, Digital Marketing & AEO/SEO',
              description:
                'Sherry Logistics offers custom web design, digital marketing, and AEO/SEO services for businesses on Nantucket, Cape Cod, and across Massachusetts.',
              url: `${BUSINESS.url}/services`,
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
              { name: 'Services', url: `${BUSINESS.url}/services` },
            ])
          ),
        }}
      />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            label="What We Do"
            title="Services Built for Growth"
            description="Sherry Logistics is a Nantucket-based agency offering custom web design, strategic digital marketing, and forward-looking AEO and SEO consulting for businesses across Cape Cod, Massachusetts, and New England."
          />

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.slug} delay={i * 0.1}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block bg-pale-sand border border-sandy-edge rounded-sm p-8 hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full"
                >
                  <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood">
                    {service.number}
                  </span>
                  <h2 className="font-serif text-2xl text-nantucket-slate mt-3 mb-4 group-hover:text-driftwood transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-warm-gray leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {service.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="text-sm text-warm-gray flex items-start gap-2"
                      >
                        <span className="text-weathered-gold mt-1 shrink-0">
                          &bull;
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <span className="font-mono text-xs tracking-[0.15em] uppercase text-driftwood group-hover:text-nantucket-slate transition-colors">
                    Learn More &rarr;
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="text-center mt-16">
              <Button href="/contact">Start a Project</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
