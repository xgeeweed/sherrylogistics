import Link from 'next/link'
import { buildMetadata } from '@/lib/metadata'
import {
  buildWebPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/structured-data'
import { PORTFOLIO } from '@/lib/portfolio-data'
import { BUSINESS } from '@/lib/constants'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'

export const metadata = buildMetadata({
  title: 'Our Work — Web Design & Digital Marketing Portfolio',
  description:
    'Explore the portfolio of Sherry Logistics: custom websites and digital marketing projects for Nantucket businesses, luxury builders, and island organizations.',
  path: '/work',
})

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: 'Our Work — Portfolio',
              description:
                'Custom websites and digital marketing projects by Sherry Logistics for Nantucket and Cape Cod businesses.',
              url: `${BUSINESS.url}/work`,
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
              { name: 'Work', url: `${BUSINESS.url}/work` },
            ])
          ),
        }}
      />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader
            label="Portfolio"
            title="Selected Work"
            description="Sherry Logistics builds custom websites and digital strategies for Nantucket businesses, luxury builders, and island organizations. Every project is hand-crafted for performance, aesthetics, and measurable results."
          />

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {PORTFOLIO.map((project, i) => (
              <ScrollReveal key={project.slug} delay={i * 0.1}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block bg-pale-sand border border-sandy-edge rounded-sm p-8 hover:shadow-md transition-all duration-300 hover:-translate-y-1 h-full"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood">
                      {project.year}
                    </span>
                    <span className="text-sandy-edge">&middot;</span>
                    <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-fog">
                      {project.client}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl text-nantucket-slate mb-3 group-hover:text-driftwood transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-warm-gray leading-relaxed mb-4">
                    {project.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] tracking-[0.2em] uppercase text-fog bg-soft-oyster px-3 py-1 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
