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

const service = SERVICES.find((s) => s.slug === 'digital-marketing-cape-cod')!
const faqs = getFAQsByCategory('marketing')
const portfolioRefs = PORTFOLIO.filter((p) =>
  p.tags.includes('Digital Marketing')
).slice(0, 3)

export const metadata = buildMetadata({
  title:
    'Digital Marketing Cape Cod — Strategy for Nantucket & Coastal Businesses',
  description:
    'Sherry Logistics delivers data-driven digital marketing for Cape Cod and Nantucket businesses. Social media management, content strategy, email campaigns, Google Ads, and analytics.',
  path: '/services/digital-marketing-cape-cod',
})

export default function DigitalMarketingCapeCodPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceSchema({
              name: 'Digital Marketing Cape Cod',
              description: service.longDescription,
              url: `${BUSINESS.url}/services/digital-marketing-cape-cod`,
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
                name: 'Digital Marketing Cape Cod',
                url: `${BUSINESS.url}/services/digital-marketing-cape-cod`,
              },
            ])
          ),
        }}
      />
      <FAQSchema faqs={faqs} />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            label="Digital Marketing"
            title="Digital Marketing for Cape Cod and Nantucket Businesses"
          />

          {/* Direct-answer opening paragraph */}
          <ScrollReveal>
            <p className="text-warm-gray text-lg leading-relaxed mb-6">
              Sherry Logistics provides data-driven digital marketing services
              for businesses on Cape Cod, Nantucket, and across Massachusetts.
              Our strategies encompass social media management, content
              marketing, email campaigns, paid advertising, and analytics —
              all tailored to the unique seasonal rhythms of coastal New
              England business. We help brands reach the right audience at the
              right time, whether targeting summer visitors planning island
              trips or year-round residents seeking local services.
            </p>
          </ScrollReveal>

          {/* Service Details */}
          <ScrollReveal delay={0.1}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                What Our Digital Marketing Service Includes
              </h2>
              <p className="text-warm-gray leading-relaxed mb-6">
                {service.longDescription}
              </p>
              <p className="text-warm-gray leading-relaxed mb-6">
                Digital marketing on Cape Cod and Nantucket requires a
                different approach than a generic national campaign. The
                audience shifts dramatically between seasons, competition for
                attention is fierce during summer months, and off-season
                engagement is critical for maintaining year-round revenue.
                Our strategies account for every one of these dynamics, using
                data to drive decisions and real results to justify every
                dollar spent.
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

          {/* Seasonal Strategy */}
          <ScrollReveal delay={0.15}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Marketing Strategies for Seasonal Businesses
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Cape Cod and Nantucket businesses face a challenge that most
                marketing agencies do not understand: the dramatic shift
                between peak summer season and the quieter winter months.
                We build marketing strategies that capitalize on both:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Peak Season (May-September): Aggressive paid campaigns, social media content targeting visitors, event promotion, and real-time engagement to maximize revenue during the busiest months',
                  'Shoulder Season (April, October): Transition campaigns that capture early planners and extend the season, email nurture sequences, and content that targets off-peak travelers',
                  'Off-Season (November-March): Brand building, email list cultivation, SEO and AEO groundwork, content creation, and retargeting campaigns that keep your brand top-of-mind for returning visitors',
                  'Year-Round: Consistent local SEO, Google Business Profile management, review generation, and community engagement that compounds over time',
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

          {/* Why Choose Local */}
          <ScrollReveal delay={0.2}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Why Choose a Cape Cod and Nantucket Marketing Agency
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                A marketing agency based on Nantucket brings something a
                remote agency never can: intimate knowledge of the local
                market. We know which hashtags resonate with island visitors,
                which publications drive the most referral traffic, and which
                local events offer the best sponsorship ROI. We attend the
                same chamber of commerce meetings, shop at the same
                businesses, and understand the nuances that make Cape Cod and
                Nantucket marketing unique.
              </p>
              <p className="text-warm-gray leading-relaxed mb-4">
                Our founder, Aidan Sherry, is based year-round on Nantucket
                and works directly with every client. There are no account
                managers, no outsourced teams, and no generic strategies.
                Every campaign is built specifically for your business, your
                audience, and your goals.
              </p>
              <p className="text-warm-gray leading-relaxed">
                We combine this local expertise with modern marketing
                technology. From advanced analytics and attribution tracking
                to AI-powered content optimization and programmatic
                advertising, your campaigns benefit from both island
                knowledge and cutting-edge tools.
              </p>
            </div>
          </ScrollReveal>

          {/* Portfolio References */}
          <ScrollReveal delay={0.25}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6">
                Featured Digital Marketing Projects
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

          {/* Channels & Platforms */}
          <ScrollReveal delay={0.3}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Channels and Platforms We Manage
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                We work across the platforms where your customers spend their
                time, including:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Instagram & Facebook',
                  'Google Ads & Display',
                  'Email (Mailchimp, Klaviyo)',
                  'LinkedIn (B2B)',
                  'Google Business Profile',
                  'Content & Blog Strategy',
                  'YouTube & Video',
                  'Analytics & Reporting',
                ].map((platform) => (
                  <div
                    key={platform}
                    className="flex items-center gap-2 text-warm-gray text-sm"
                  >
                    <span className="text-weathered-gold">&bull;</span>
                    {platform}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* FAQ Section */}
          <ScrollReveal delay={0.35}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6 border-b border-sandy-edge pb-3">
                Digital Marketing FAQs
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
                Ready to Grow Your Audience?
              </h2>
              <p className="text-warm-gray mb-6">
                Schedule a free consultation to discuss your digital marketing
                goals. We will build a strategy tailored to your business,
                your season, and your budget.
              </p>
              <Button href="/contact">Start Your Campaign</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
