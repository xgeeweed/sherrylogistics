export interface ServiceItem {
  number: string
  title: string
  slug: string
  description: string
  longDescription: string
  features: string[]
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Web Design & Development',
    slug: 'web-design-nantucket',
    description:
      'Bespoke websites built for performance, aesthetics, and conversion.',
    longDescription:
      'We design and develop custom websites using modern frameworks like Next.js and React — never templates, never page builders. Every site is hand-crafted for speed, accessibility, and search engine visibility, with responsive design that looks stunning on every device.',
    features: [
      'Custom Next.js & React development',
      'Responsive, mobile-first design',
      'Performance optimization (95+ Lighthouse)',
      'GSAP scroll animations & micro-interactions',
      'CMS integration & content management',
      'Hosting, SSL & ongoing maintenance',
    ],
  },
  {
    number: '02',
    title: 'Digital Marketing',
    slug: 'digital-marketing-cape-cod',
    description:
      'Strategic campaigns that connect brands with their audience.',
    longDescription:
      'From social media management to email campaigns and content strategy, we help Nantucket and Cape Cod businesses reach the right audience at the right time. Our data-driven approach ensures every marketing dollar works harder.',
    features: [
      'Social media strategy & management',
      'Content marketing & copywriting',
      'Email marketing campaigns',
      'Google Ads & paid media',
      'Analytics & conversion tracking',
      'Brand strategy & positioning',
    ],
  },
  {
    number: '03',
    title: 'AEO & SEO',
    slug: 'aeo-optimization',
    description:
      'Future-proof search optimization for AI and traditional engines.',
    longDescription:
      'Search has changed. AI engines like ChatGPT, Perplexity, and Google AI Overviews now drive significant traffic. Our AEO (Answer Engine Optimization) strategy ensures your business gets cited by AI — while our traditional SEO keeps you ranking on Google.',
    features: [
      'Answer Engine Optimization (AEO)',
      'Technical SEO audits & fixes',
      'Schema markup & structured data',
      'Local SEO & Google Business Profile',
      'Content strategy for AI citation',
      'Monthly reporting & analytics',
    ],
  },
]
