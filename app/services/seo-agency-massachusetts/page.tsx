import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import {
  buildServiceSchema,
  buildBreadcrumbSchema,
} from '@/lib/structured-data'
import { SERVICES } from '@/lib/services-data'
import { PORTFOLIO } from '@/lib/portfolio-data'
import { getFAQsByCategory } from '@/lib/faq-data'
import { BUSINESS } from '@/lib/constants'
import { FAQSchema } from '@/components/seo/FAQSchema'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

const service = SERVICES.find((s) => s.slug === 'aeo-optimization')!
const faqs = getFAQsByCategory('seo')
const portfolioRefs = PORTFOLIO.filter((p) =>
  p.tags.includes('SEO')
).slice(0, 3)

export const metadata = buildMetadata({
  title:
    'SEO Agency Massachusetts — Local & Technical SEO for New England Businesses',
  description:
    'Sherry Logistics is a Massachusetts SEO agency offering technical audits, local SEO, schema markup, Google Business Profile optimization, and monthly reporting for businesses in Nantucket, Cape Cod, and beyond.',
  path: '/services/seo-agency-massachusetts',
})

export default function SEOAgencyMassachusettsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceSchema({
              name: 'SEO Agency Massachusetts',
              description:
                'Technical SEO audits, local SEO, schema markup, Google Business Profile optimization, and monthly reporting for Massachusetts businesses.',
              url: `${BUSINESS.url}/services/seo-agency-massachusetts`,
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
              {
                name: 'SEO Agency Massachusetts',
                url: `${BUSINESS.url}/services/seo-agency-massachusetts`,
              },
            ])
          ),
        }}
      />
      <FAQSchema faqs={faqs} />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            label="SEO Services"
            title="SEO Agency for Massachusetts Businesses"
          />

          {/* Direct-answer opening */}
          <ScrollReveal>
            <p className="text-warm-gray text-lg leading-relaxed mb-6">
              Sherry Logistics is a Massachusetts-based SEO agency that
              delivers technical audits, on-page optimization, local SEO,
              schema markup implementation, and monthly performance reporting
              for businesses across Nantucket, Cape Cod, and the greater New
              England region. Our approach combines traditional search engine
              optimization with forward-looking Answer Engine Optimization
              (AEO) to ensure your business is visible on both Google and
              AI-powered search platforms.
            </p>
          </ScrollReveal>

          {/* Service Scope */}
          <ScrollReveal delay={0.1}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Our SEO Services
              </h2>
              <p className="text-warm-gray leading-relaxed mb-6">
                Search engine optimization is not a one-time task — it is an
                ongoing process of technical refinement, content optimization,
                and authority building. Our SEO retainers are built around
                measurable outcomes: improved rankings, increased organic
                traffic, and more qualified leads for your business.
              </p>
              <ul className="space-y-3 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-warm-gray"
                  >
                    <span className="text-weathered-gold mt-1 shrink-0">
                      &bull;
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Technical SEO */}
          <ScrollReveal delay={0.15}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Technical SEO Audits
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Every engagement begins with a comprehensive technical SEO
                audit that identifies the issues holding your site back. We
                analyze:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Site speed and Core Web Vitals performance (LCP, FID, CLS)',
                  'Mobile responsiveness and usability across devices',
                  'Crawlability, indexation status, and XML sitemap accuracy',
                  'Internal linking structure and URL architecture',
                  'Duplicate content, canonical tags, and redirect chains',
                  'Schema markup completeness and validation',
                  'Meta titles, descriptions, and heading hierarchy',
                  'Image optimization, alt text, and lazy loading implementation',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-warm-gray"
                  >
                    <span className="text-weathered-gold mt-1 shrink-0">
                      &bull;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-warm-gray leading-relaxed">
                The audit results in a prioritized action plan with clear
                recommendations, estimated impact, and implementation
                timelines. For clients on our SEO retainer, we handle
                implementation directly. For those with in-house teams, we
                provide detailed guidance and oversight.
              </p>
            </div>
          </ScrollReveal>

          {/* Local SEO */}
          <ScrollReveal delay={0.2}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Local SEO for Nantucket, Cape Cod, and Massachusetts
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                For businesses that serve a local or regional audience, local
                SEO is the highest-ROI channel available. We optimize your
                presence across every touchpoint that influences local search
                rankings:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Google Business Profile optimization with complete NAP consistency',
                  'Local citation building across directories, chambers, and industry listings',
                  'Review generation strategy and reputation management',
                  'Localized content creation targeting geographic keywords',
                  'Map pack optimization for "near me" and location-based searches',
                  'Local link building through community partnerships and sponsorships',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-warm-gray"
                  >
                    <span className="text-weathered-gold mt-1 shrink-0">
                      &bull;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-warm-gray leading-relaxed">
                Local SEO on Nantucket and Cape Cod can deliver faster results
                than broad national SEO due to lower competition. Many of our
                clients see measurable improvements in local search visibility
                within the first 60 to 90 days of engagement.
              </p>
            </div>
          </ScrollReveal>

          {/* Portfolio References */}
          <ScrollReveal delay={0.25}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6">
                SEO Projects We Have Delivered
              </h2>
              <div className="space-y-4">
                {portfolioRefs.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group block bg-pale-sand border border-sandy-edge rounded-sm p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood">
                        {project.year}
                      </span>
                      <span className="text-sandy-edge">&middot;</span>
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog">
                        {project.client}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl text-nantucket-slate group-hover:text-driftwood transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-warm-gray text-sm leading-relaxed">
                      {project.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
              <div className="mt-4">
                <Button href="/work" variant="secondary">
                  View All Projects
                </Button>
              </div>
            </div>
          </ScrollReveal>

          {/* Reporting */}
          <ScrollReveal delay={0.3}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Transparent Reporting and Analytics
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Every month, you receive a detailed SEO performance report
                covering:
              </p>
              <ul className="space-y-3">
                {[
                  'Keyword ranking changes for all tracked terms',
                  'Organic traffic trends and year-over-year comparisons',
                  'Google Business Profile insights (views, calls, direction requests)',
                  'Backlink profile growth and domain authority progress',
                  'Conversion metrics tied to organic search traffic',
                  'Upcoming action items and strategic recommendations',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-warm-gray"
                  >
                    <span className="text-weathered-gold mt-1 shrink-0">
                      &bull;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* FAQ Section */}
          <ScrollReveal delay={0.35}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6 border-b border-sandy-edge pb-3">
                SEO FAQs
              </h2>
              <div className="space-y-6">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-pale-sand border border-sandy-edge rounded-sm p-6"
                  >
                    <h3 className="font-serif text-lg text-nantucket-slate mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-warm-gray leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* CTA */}
          <ScrollReveal delay={0.4}>
            <div className="bg-soft-oyster border border-sandy-edge rounded-sm p-8 text-center mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-3">
                Ready to Rank Higher?
              </h2>
              <p className="text-warm-gray mb-6">
                Schedule a free SEO consultation. We will audit your current
                performance and outline a strategy to improve your search
                visibility.
              </p>
              <Button href="/contact">Get a Free SEO Audit</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
