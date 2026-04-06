import { buildMetadata } from '@/lib/metadata'
import {
  buildPersonSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from '@/lib/structured-data'
import { BUSINESS } from '@/lib/constants'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

export const metadata = buildMetadata({
  title: 'About Aidan Sherry — Nantucket Web Design & Digital Strategy',
  description:
    'Aidan Sherry is the founder of Sherry Logistics, a Nantucket-based boutique agency specializing in custom web design, digital marketing, and AEO/SEO consulting for businesses across Cape Cod and Massachusetts.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildPersonSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: 'About Aidan Sherry',
              description:
                'Founder of Sherry Logistics, a Nantucket-based boutique agency specializing in web design, digital marketing, and AEO/SEO consulting.',
              url: `${BUSINESS.url}/about`,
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
              { name: 'About', url: `${BUSINESS.url}/about` },
            ])
          ),
        }}
      />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            label="About"
            title="Meet Aidan Sherry"
            description="Founder and digital strategist behind Sherry Logistics — a boutique agency rooted on Nantucket Island."
          />

          <ScrollReveal>
            <div className="prose prose-lg max-w-none">
              <p className="text-warm-gray leading-relaxed text-lg">
                Aidan Sherry is the founder of Sherry Logistics &amp;
                Consulting, a Nantucket-based boutique agency that builds
                custom websites, runs strategic digital marketing campaigns,
                and delivers AEO and SEO consulting for businesses across Cape
                Cod, Massachusetts, and New England. Based year-round at 60
                Pochick Avenue in Nantucket, Aidan works directly with every
                client to craft digital experiences that drive real results.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                The Story
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Sherry Logistics started with a simple observation: Nantucket
                businesses deserve better than cookie-cutter templates and
                generic digital agencies. The island attracts discerning
                visitors and year-round residents who expect quality in
                everything, and their digital presence should reflect that
                same standard.
              </p>
              <p className="text-warm-gray leading-relaxed mb-4">
                After years of building websites and marketing strategies for
                businesses ranging from luxury home builders to historic
                island organizations, Aidan launched Sherry Logistics to
                provide the kind of hands-on, boutique service that large
                agencies cannot. Every project is personally overseen, every
                line of code is hand-written, and every strategy is tailored
                to the unique rhythms of island and coastal business.
              </p>
              <p className="text-warm-gray leading-relaxed">
                Today, the agency is one of the only firms in the region
                offering Answer Engine Optimization (AEO) alongside
                traditional SEO. As search evolves with AI engines like
                ChatGPT, Perplexity, and Google AI Overviews, Sherry
                Logistics ensures its clients are visible not just on Google,
                but wherever their customers are searching.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                What Sets Us Apart
              </h2>
              <ul className="space-y-3">
                {[
                  'Custom Next.js and React websites — never templates, never page builders',
                  'Year-round Nantucket presence with deep island market knowledge',
                  'AEO expertise that prepares your business for AI-powered search',
                  'Boutique, founder-led service with direct client communication',
                  'Performance-first approach: every site scores 95+ on Lighthouse',
                  'Transparent pricing with detailed proposals before work begins',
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

          <ScrollReveal delay={0.3}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Areas We Serve
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                While headquartered on Nantucket, we serve clients across the
                region and beyond:
              </p>
              <ul className="grid grid-cols-2 gap-2">
                {[
                  'Nantucket Island',
                  'Cape Cod',
                  "Martha's Vineyard",
                  'Greater Boston',
                  'Massachusetts',
                  'New England',
                ].map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 text-warm-gray"
                  >
                    <span className="text-weathered-gold">&bull;</span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <div className="bg-pale-sand border border-sandy-edge rounded-sm p-8 mt-12 text-center">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-3">
                Ready to Work Together?
              </h2>
              <p className="text-warm-gray mb-6">
                Schedule a free 30-minute consultation to discuss your project.
              </p>
              <Button href="/contact">Get in Touch</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
