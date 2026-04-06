import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/metadata'
import {
  buildWebPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/structured-data'
import { PORTFOLIO } from '@/lib/portfolio-data'
import { BUSINESS } from '@/lib/constants'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PORTFOLIO.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = PORTFOLIO.find((p) => p.slug === slug)
  if (!project) return {}

  return buildMetadata({
    title: `${project.title} — Case Study`,
    description: project.excerpt,
    path: `/work/${project.slug}`,
  })
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const project = PORTFOLIO.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: `${project.title} — Case Study`,
              description: project.excerpt,
              url: `${BUSINESS.url}/work/${project.slug}`,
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
              {
                name: project.title,
                url: `${BUSINESS.url}/work/${project.slug}`,
              },
            ])
          ),
        }}
      />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            label={`${project.year} — ${project.client}`}
            title={project.title}
          />

          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] tracking-[0.2em] uppercase text-fog bg-soft-oyster px-3 py-1 rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="text-warm-gray text-lg leading-relaxed mb-8">
              {project.description}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-pale-sand border border-sandy-edge rounded-sm p-8">
              <h2 className="font-serif text-xl text-nantucket-slate mb-4">
                Project Details
              </h2>
              <dl className="space-y-4">
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-1">
                    Client
                  </dt>
                  <dd className="text-warm-gray">{project.client}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-1">
                    Year
                  </dt>
                  <dd className="text-warm-gray">{project.year}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-1">
                    Services
                  </dt>
                  <dd className="text-warm-gray">{project.tags.join(', ')}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-1">
                    Live Site
                  </dt>
                  <dd>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-driftwood hover:text-nantucket-slate transition-colors underline underline-offset-4"
                    >
                      {project.url.replace('https://', '')}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex flex-wrap gap-4 mt-10">
              <Button href={project.url} variant="primary">
                Visit Live Site
              </Button>
              <Button href="/work" variant="secondary">
                Back to Portfolio
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
