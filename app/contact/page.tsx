import { buildMetadata } from '@/lib/metadata'
import {
  buildLocalBusinessSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from '@/lib/structured-data'
import { BUSINESS } from '@/lib/constants'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { Button } from '@/components/ui/Button'

export const metadata = buildMetadata({
  title: 'Contact Sherry Logistics — Nantucket Web Design & Marketing',
  description:
    'Contact Sherry Logistics for custom web design, digital marketing, and AEO/SEO consulting. Located at 60 Pochick Avenue, Nantucket, MA 02554. Call 508-257-1154 or email info@sherrylogistics.com.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildLocalBusinessSchema()),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildWebPageSchema({
              name: 'Contact Us',
              description:
                'Contact Sherry Logistics for custom web design, digital marketing, and AEO/SEO consulting on Nantucket.',
              url: `${BUSINESS.url}/contact`,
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
              { name: 'Contact', url: `${BUSINESS.url}/contact` },
            ])
          ),
        }}
      />

      <section className="bg-warm-white pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader
            label="Contact"
            title="Start a Conversation"
            description="Reach out for a free 30-minute consultation about your web design, digital marketing, or AEO/SEO project."
          />

          <div className="grid md:grid-cols-2 gap-12 mt-8">
            {/* Contact Form */}
            <ScrollReveal>
              <div className="bg-pale-sand border border-sandy-edge rounded-sm p-8">
                <h2 className="font-serif text-2xl text-nantucket-slate mb-6">
                  Send a Message
                </h2>
                <form
                  action={`mailto:${BUSINESS.email}`}
                  method="POST"
                  encType="text/plain"
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-warm-white border border-sandy-edge rounded-sm text-nantucket-slate focus:outline-none focus:border-driftwood transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-warm-white border border-sandy-edge rounded-sm text-nantucket-slate focus:outline-none focus:border-driftwood transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-warm-white border border-sandy-edge rounded-sm text-nantucket-slate focus:outline-none focus:border-driftwood transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <Button type="submit">Send Message</Button>
                </form>
              </div>
            </ScrollReveal>

            {/* Contact Info & Map */}
            <div className="space-y-8">
              <ScrollReveal delay={0.1}>
                <div>
                  <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood block mb-1">
                        Address
                      </span>
                      <p className="text-warm-gray">{BUSINESS.address.full}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood block mb-1">
                        Phone
                      </span>
                      <a
                        href={`tel:${BUSINESS.phoneTel}`}
                        className="text-warm-gray hover:text-driftwood transition-colors"
                      >
                        {BUSINESS.phone}
                      </a>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood block mb-1">
                        Email
                      </span>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="text-warm-gray hover:text-driftwood transition-colors"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-driftwood block mb-1">
                        Hours
                      </span>
                      <p className="text-warm-gray">
                        Monday &ndash; Friday: {BUSINESS.hours.weekdays}
                      </p>
                      <p className="text-warm-gray">
                        Weekends: {BUSINESS.hours.weekends}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div>
                  <h2 className="font-serif text-2xl text-nantucket-slate mb-4">
                    Find Us on Nantucket
                  </h2>
                  <div className="bg-soft-oyster border border-sandy-edge rounded-sm overflow-hidden">
                    <iframe
                      title="Sherry Logistics location on Nantucket"
                      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(BUSINESS.address.full)}`}
                      width="100%"
                      height="280"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <p className="text-sm text-fog mt-3">
                    Located on Nantucket Island, serving clients across Cape
                    Cod, Massachusetts, and New England.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div>
                  <h2 className="font-serif text-2xl text-nantucket-slate mb-3">
                    Connect Online
                  </h2>
                  <div className="flex gap-4">
                    <a
                      href={BUSINESS.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs tracking-[0.15em] uppercase text-driftwood hover:text-nantucket-slate transition-colors"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={BUSINESS.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs tracking-[0.15em] uppercase text-driftwood hover:text-nantucket-slate transition-colors"
                    >
                      Instagram
                    </a>
                    <a
                      href={BUSINESS.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs tracking-[0.15em] uppercase text-driftwood hover:text-nantucket-slate transition-colors"
                    >
                      X / Twitter
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
