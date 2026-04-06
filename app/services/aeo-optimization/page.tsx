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
const portfolioRefs = PORTFOLIO.filter(
  (p) => p.tags.includes('AI') || p.tags.includes('SEO')
).slice(0, 3)

export const metadata = buildMetadata({
  title:
    'AEO Optimization — Answer Engine Optimization for AI Search',
  description:
    'Sherry Logistics offers AEO (Answer Engine Optimization) services that get your business cited by ChatGPT, Google AI Overviews, and Perplexity. Structured data, E-E-A-T signals, and AI-ready content strategy.',
  path: '/services/aeo-optimization',
})

export default function AEOOptimizationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceSchema({
              name: 'AEO Optimization — Answer Engine Optimization',
              description: service.longDescription,
              url: `${BUSINESS.url}/services/aeo-optimization`,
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
                name: 'AEO Optimization',
                url: `${BUSINESS.url}/services/aeo-optimization`,
              },
            ])
          ),
        }}
      />
      <FAQSchema faqs={faqs} />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            label="AEO & SEO"
            title="AEO Optimization for AI-Powered Search"
          />

          {/* Direct-answer opening */}
          <ScrollReveal>
            <p className="text-warm-gray text-lg leading-relaxed mb-6">
              AEO (Answer Engine Optimization) is the practice of optimizing
              your website and content to be cited as the authoritative answer
              by AI-powered search engines such as ChatGPT, Google AI
              Overviews, Perplexity, and Claude. Sherry Logistics is one of
              the first agencies in New England to offer dedicated AEO
              services, helping businesses on Nantucket, Cape Cod, and across
              Massachusetts get discovered and recommended by the AI systems
              that are rapidly reshaping how people find information online.
            </p>
          </ScrollReveal>

          {/* What is AEO */}
          <ScrollReveal delay={0.1}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                What Is Answer Engine Optimization?
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Traditional SEO focuses on ranking your website as a blue link
                in Google search results. AEO takes a fundamentally different
                approach: instead of optimizing for rankings, AEO optimizes
                your content to be selected as the direct answer by AI
                systems. When someone asks ChatGPT "who is the best web
                designer on Nantucket?" or asks Perplexity "what SEO agencies
                serve Cape Cod?", AEO determines whether your business gets
                cited in the response.
              </p>
              <p className="text-warm-gray leading-relaxed mb-4">
                AI engines select answers based on content clarity, structured
                data, source authority, and factual specificity. A website
                optimized for AEO presents information in clean, factual
                statements that AI models can easily extract and cite. It uses
                comprehensive schema markup that machines can parse. And it
                builds the E-E-A-T signals — Experience, Expertise,
                Authoritativeness, and Trustworthiness — that AI systems use
                to determine which sources are credible.
              </p>
              <p className="text-warm-gray leading-relaxed">
                This is not a replacement for traditional SEO. You need both.
                Our service integrates AEO and SEO into a unified strategy
                that ensures your business is visible across every type of
                search, from traditional Google results to AI-generated
                answers.
              </p>
            </div>
          </ScrollReveal>

          {/* AEO vs SEO */}
          <ScrollReveal delay={0.15}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                How AEO Differs from Traditional SEO
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-warm-gray border border-sandy-edge rounded-sm overflow-hidden">
                  <thead>
                    <tr className="bg-pale-sand">
                      <th className="text-left p-4 font-mono text-[11px] tracking-[0.2em] uppercase text-driftwood">
                        Factor
                      </th>
                      <th className="text-left p-4 font-mono text-[11px] tracking-[0.2em] uppercase text-driftwood">
                        Traditional SEO
                      </th>
                      <th className="text-left p-4 font-mono text-[11px] tracking-[0.2em] uppercase text-driftwood">
                        AEO
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Goal', 'Rank links on SERPs', 'Get cited in AI answers'],
                      ['Content format', 'Long-form, keyword-rich', 'Direct-answer, factual, structured'],
                      ['Key signals', 'Backlinks, keywords, PageRank', 'Schema markup, E-E-A-T, factual clarity'],
                      ['Target engines', 'Google, Bing', 'ChatGPT, Perplexity, Google AI Overviews'],
                      ['Measurement', 'Rankings, organic traffic', 'AI citations, brand mentions, referral traffic'],
                    ].map(([factor, seo, aeo]) => (
                      <tr key={factor} className="border-t border-sandy-edge">
                        <td className="p-4 font-medium text-nantucket-slate">
                          {factor}
                        </td>
                        <td className="p-4">{seo}</td>
                        <td className="p-4">{aeo}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </ScrollReveal>

          {/* What We Do */}
          <ScrollReveal delay={0.2}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Our AEO Optimization Services
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Our AEO service covers every element that influences whether
                AI engines cite your business:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Structured Data Implementation — Organization, LocalBusiness, Service, FAQ, Person, and BreadcrumbList schema markup validated against Schema.org specifications',
                  'Direct-Answer Content Architecture — Reformatting your content using inverted pyramid structure so the most important facts appear first, making extraction easy for AI',
                  'E-E-A-T Signal Building — Author attribution, expert credentials, business verification, and trust indicators that AI models use for source selection',
                  'FAQ Optimization — Structured Q&A content that matches the question patterns people use with AI assistants',
                  'Citation Network Development — Building references and mentions across authoritative sources that AI models use during training and retrieval',
                  'AI Search Monitoring — Tracking how and when your business appears in ChatGPT, Perplexity, and Google AI Overview results',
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

          {/* Why It Matters */}
          <ScrollReveal delay={0.25}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Why AEO Matters Now
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                The shift toward AI-powered search is accelerating. Google AI
                Overviews now appear in a significant percentage of search
                results. ChatGPT processes hundreds of millions of queries
                daily. Perplexity, Claude, and other AI assistants are
                becoming the default way younger demographics seek
                information. Businesses that ignore AEO today will be
                invisible to a growing segment of their audience tomorrow.
              </p>
              <p className="text-warm-gray leading-relaxed">
                The good news: AEO is still early. Most businesses —
                including your competitors — have not optimized for AI search.
                Implementing AEO now gives you a first-mover advantage that
                compounds over time as AI engines establish their preferred
                sources and citation patterns.
              </p>
            </div>
          </ScrollReveal>

          {/* Portfolio References */}
          <ScrollReveal delay={0.3}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6">
                AEO and SEO Projects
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

          {/* FAQ Section */}
          <ScrollReveal delay={0.35}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6 border-b border-sandy-edge pb-3">
                AEO and SEO FAQs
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
                Get Found by AI Search Engines
              </h2>
              <p className="text-warm-gray mb-6">
                Schedule a consultation to learn how AEO can position your
                business as the answer AI engines recommend. We will audit
                your current AI visibility and outline a strategy to get cited.
              </p>
              <Button href="/contact">Book an AEO Consultation</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
