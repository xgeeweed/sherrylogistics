export interface PortfolioItem {
  slug: string
  title: string
  client: string
  url: string
  description: string
  tags: string[]
  excerpt: string
  year: number
}

export const PORTFOLIO: PortfolioItem[] = [
  {
    slug: 'clarke-brothers-construction',
    title: 'Clarke Brothers Construction',
    client: 'Clarke Brothers',
    url: 'https://clarkebrothersconstruction.com',
    description:
      'A modern, luxury residential construction website built for one of Nantucket\'s premier custom home builders. The design emphasizes high-end craftsmanship through clean minimalism, professional portfolio galleries, and trust-building testimonials — targeting affluent homeowners seeking dream properties on the island.',
    tags: ['Web Design', 'Branding'],
    excerpt: 'Luxury custom home builder showcasing Nantucket craftsmanship.',
    year: 2024,
  },
  {
    slug: 'nantucket-garden-club',
    title: 'Nantucket Garden Club',
    client: 'Nantucket Garden Club',
    url: 'https://nantucketgardenclub.org',
    description:
      'An elegant, event-driven website for Nantucket\'s beloved horticultural organization. Featuring rich event calendars, membership management, donation integration, and a sophisticated serif typography system that reflects the club\'s 90+ year heritage of cultivating island beauty.',
    tags: ['Web Design', 'Digital Marketing'],
    excerpt:
      'Heritage horticultural organization with elegant event-driven design.',
    year: 2024,
  },
  {
    slug: 'nantucket-looms-interiors',
    title: 'Nantucket Looms Interiors',
    client: 'Nantucket Looms',
    url: 'https://nantucketloomsinteriors.com',
    description:
      'A sophisticated digital flagship for a luxury interior design studio. The site uses refined whitespace, Cormorant Garamond typography, and asymmetrical layouts with overlapping columns to create depth — mirroring the timeless Nantucket aesthetic the firm brings to its residential projects.',
    tags: ['Web Design', 'SEO'],
    excerpt:
      'Luxury interior design studio with sophisticated editorial aesthetic.',
    year: 2024,
  },
  {
    slug: 'r-bradley-builders',
    title: 'R. Bradley Builders',
    client: 'R. Bradley Builders',
    url: 'https://rbradleybuilders.com',
    description:
      'A polished, conversion-focused website for a premium Nantucket custom home builder with 20+ years of experience. The design balances warm earth-tone branding with dramatic typography, professional project photography, and clear service pathways for building, renovation, and property management.',
    tags: ['Web Design', 'SEO', 'Branding'],
    excerpt:
      'Premium custom home builder with 20+ years of Nantucket expertise.',
    year: 2024,
  },
  {
    slug: 'nantucket-ai',
    title: 'NantucketAI',
    client: 'NantucketAI',
    url: 'https://nantucketai.com',
    description:
      'A cutting-edge AI governance and enterprise intelligence platform featuring scroll-driven parallax storytelling, dark ocean aesthetics with cyan accents, and the H.E.L.P. Framework methodology. Built with Next.js, Three.js particle systems, and GSAP animations — our most technically ambitious project.',
    tags: ['Web Design', 'AI', 'Digital Marketing'],
    excerpt:
      'AI governance platform with scroll-driven storytelling and particle effects.',
    year: 2025,
  },
]
