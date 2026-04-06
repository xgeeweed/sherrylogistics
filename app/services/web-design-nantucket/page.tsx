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

const service = SERVICES.find((s) => s.slug === 'web-design-nantucket')!
const faqs = getFAQsByCategory('web-design')
const portfolioRefs = PORTFOLIO.filter((p) => p.tags.includes('Web Design')).slice(0, 3)

export const metadata = buildMetadata({
  title: 'Web Design Nantucket — Custom Websites for Island Businesses',
  description:
    'Sherry Logistics is a Nantucket-based web design agency building custom Next.js websites for businesses on Nantucket Island, Cape Cod, and Massachusetts. Hand-coded, performance-first, SEO-ready.',
  path: '/services/web-design-nantucket',
})

export default function WebDesignNantucketPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceSchema({
              name: 'Web Design Nantucket',
              description: service.longDescription,
              url: `${BUSINESS.url}/services/web-design-nantucket`,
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
                name: 'Web Design Nantucket',
                url: `${BUSINESS.url}/services/web-design-nantucket`,
              },
            ])
          ),
        }}
      />
      <FAQSchema faqs={faqs} />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          {/* H1 — keyword-integrated */}
          <SectionHeader
            label="Web Design"
            title="Custom Web Design on Nantucket Island"
          />

          {/* Direct-answer opening paragraph */}
          <ScrollReveal>
            <p className="text-warm-gray text-lg leading-relaxed mb-6">
              Sherry Logistics is a Nantucket-based web design agency that
              builds custom, hand-coded websites using Next.js and React for
              businesses on Nantucket Island, Cape Cod, and across
              Massachusetts. Every website is built from scratch for
              performance, accessibility, and search engine visibility — never
              from templates, never from page builders. We deliver sites that
              score 95 or higher on Google Lighthouse and are designed to
              convert visitors into customers.
            </p>
          </ScrollReveal>

          {/* Service Details */}
          <ScrollReveal delay={0.1}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                What Our Web Design Service Includes
              </h2>
              <p className="text-warm-gray leading-relaxed mb-6">
                {service.longDescription}
              </p>
              <p className="text-warm-gray leading-relaxed mb-6">
                From the initial discovery call through launch and beyond, we
                handle every aspect of the web design process. We begin with
                a thorough audit of your current digital presence, competitive
                landscape, and target audience. Then we create wireframes and
                design mockups tailored to your brand identity. Once approved,
                our development process turns those designs into blazing-fast
                websites with clean, semantic HTML, structured data for search
                engines, and responsive layouts that look stunning on any
                screen size.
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

          {/* Technology & Approach */}
          <ScrollReveal delay={0.15}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Our Technology Stack
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                We build exclusively with modern web technologies that
                outperform traditional platforms like WordPress, Wix, and
                Squarespace. Our primary stack includes:
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  'Next.js — the React framework used by Netflix, Nike, and Notion for its speed and SEO capabilities',
                  'Tailwind CSS — utility-first styling for pixel-perfect, maintainable designs',
                  'GSAP — professional-grade scroll animations and micro-interactions',
                  'Vercel — enterprise-grade hosting with automatic SSL, global CDN, and 99.99% uptime',
                  'Schema.org structured data — making your site machine-readable for Google and AI engines',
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
                This stack delivers websites that load in under one second,
                rank higher in search results, and require far less
                maintenance than WordPress alternatives. Your site will not
                need constant plugin updates, security patches, or database
                maintenance.
              </p>
            </div>
          </ScrollReveal>

          {/* Why Choose Nantucket-Based */}
          <ScrollReveal delay={0.2}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Why Choose a Nantucket-Based Web Designer
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Working with a web designer based on Nantucket means working
                with someone who understands the island economy, the seasonal
                rhythms of tourism-driven business, and the expectations of a
                discerning clientele. We know the difference between a website
                that appeals to summer visitors planning a trip and one that
                serves year-round residents looking for a contractor or a
                restaurant.
              </p>
              <p className="text-warm-gray leading-relaxed mb-4">
                Local knowledge matters for SEO, too. We understand the search
                behavior of people looking for Nantucket services, the local
                directories and publications that matter for backlinks, and
                the competitive landscape on the island and across Cape Cod.
                This knowledge is built into every site we create, from the
                keyword strategy to the content structure to the schema markup.
              </p>
              <p className="text-warm-gray leading-relaxed">
                We are available for in-person meetings, can photograph your
                business or property for the website, and respond to urgent
                issues without the delay of working across time zones. When
                you hire Sherry Logistics, you work directly with the founder
                — not an account manager at a large agency.
              </p>
            </div>
          </ScrollReveal>

          {/* Portfolio References */}
          <ScrollReveal delay={0.25}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6">
                Featured Web Design Projects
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

          {/* Process */}
          <ScrollReveal delay={0.3}>
            <div className="mt-10">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                Our Web Design Process
              </h2>
              <p className="text-warm-gray leading-relaxed mb-4">
                Every project follows a proven four-phase process designed to
                deliver on time and on budget:
              </p>
              <ol className="space-y-4">
                {[
                  {
                    step: 'Discovery & Strategy',
                    desc: 'We audit your current site, research competitors, define your target audience, and map out a content and keyword strategy. This phase typically takes one week.',
                  },
                  {
                    step: 'Design & Wireframing',
                    desc: 'We create wireframes and high-fidelity design mockups for review. You see exactly what your site will look like before a single line of code is written.',
                  },
                  {
                    step: 'Development & Testing',
                    desc: 'We build your site with Next.js, implement structured data, optimize images, and test across devices and browsers. We also set up analytics and conversion tracking.',
                  },
                  {
                    step: 'Launch & Ongoing Support',
                    desc: 'We deploy to Vercel, configure your domain and SSL, submit sitemaps to Google, and provide training on any CMS features. Ongoing maintenance is available.',
                  },
                ].map((phase, i) => (
                  <li key={phase.step} className="flex gap-4">
                    <span className="font-mono text-sm text-driftwood shrink-0 mt-0.5">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg text-nantucket-slate mb-1">
                        {phase.step}
                      </h3>
                      <p className="text-warm-gray text-sm leading-relaxed">
                        {phase.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>

          {/* FAQ Section */}
          <ScrollReveal delay={0.35}>
            <div className="mt-12">
              <h2 className="font-serif text-2xl text-nantucket-slate mb-6 border-b border-sandy-edge pb-3">
                Web Design FAQs
              </h2>
              <div className="space-y-6">
                {faqs.map((faq, i) => (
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
                Ready for a Website That Works?
              </h2>
              <p className="text-warm-gray mb-6">
                Schedule a free consultation to discuss your web design project.
                We will provide a detailed proposal with scope, timeline, and
                pricing.
              </p>
              <Button href="/contact">Start Your Project</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
