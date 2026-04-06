export interface FAQ {
  question: string
  answer: string
  category: 'web-design' | 'seo' | 'marketing' | 'general'
}

export const FAQS: FAQ[] = [
  // Web Design
  {
    question: 'How much does a custom website cost on Nantucket?',
    answer:
      'Our custom website projects typically range from $3,000–$5,000 for smaller business sites to $8,000–$15,000+ for complex, feature-rich builds. Every project is scoped individually based on your needs, number of pages, and required functionality. We provide a detailed proposal before any work begins.',
    category: 'web-design',
  },
  {
    question: 'How long does it take to build a custom website?',
    answer:
      'Most projects take 4–8 weeks from kickoff to launch. Simpler sites can launch in as few as 3 weeks, while larger projects with custom features, animations, or integrations may take 10–12 weeks. We provide a clear timeline during the proposal stage.',
    category: 'web-design',
  },
  {
    question: 'Do you build WordPress sites or something else?',
    answer:
      'We specialize in custom Next.js and React websites — modern frameworks that deliver superior performance, security, and SEO compared to WordPress. Our sites load faster, rank better, and require less maintenance. For clients who need a CMS, we integrate headless content management systems.',
    category: 'web-design',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Absolutely. Many of our projects are redesigns of existing sites that have outgrown their original design or technology. We audit your current site, identify performance and SEO issues, and build a modern replacement that preserves your content while dramatically improving the user experience.',
    category: 'web-design',
  },
  {
    question: 'Do you offer website hosting and maintenance?',
    answer:
      'Yes. We deploy on Vercel — a platform that provides automatic SSL, global CDN, and enterprise-grade reliability. We offer ongoing maintenance packages that include security updates, content changes, performance monitoring, and priority support.',
    category: 'web-design',
  },
  // SEO / AEO
  {
    question: 'What is AEO (Answer Engine Optimization)?',
    answer:
      'AEO — Answer Engine Optimization — is the practice of optimizing your content to be cited by AI-powered search engines like ChatGPT, Google AI Overviews, and Perplexity. Unlike traditional SEO which focuses on ranking links, AEO focuses on structuring your content so AI systems select your business as the authoritative answer.',
    category: 'seo',
  },
  {
    question: 'How is AEO different from traditional SEO?',
    answer:
      'Traditional SEO focuses on ranking your website in search results pages. AEO focuses on getting your business cited in AI-generated answers. The techniques differ: AEO emphasizes structured data, FAQ schemas, direct-answer content formatting, and E-E-A-T signals. We implement both, because you need visibility in traditional search AND AI search.',
    category: 'seo',
  },
  {
    question: 'How do I get my business mentioned in ChatGPT results?',
    answer:
      'AI engines cite businesses that have clear, factual, well-structured content with strong schema markup. We implement Organization, LocalBusiness, Service, and FAQ structured data, write content in the "inverted pyramid" format that AI engines prefer, and build E-E-A-T signals that establish your authority in your industry.',
    category: 'seo',
  },
  {
    question: 'What SEO services do you offer for small businesses?',
    answer:
      'Our SEO services include technical audits, on-page optimization, schema markup implementation, local SEO with Google Business Profile optimization, content strategy, and monthly reporting. Retainers start at $1,500/month. We focus on measurable results: rankings, organic traffic, and leads generated.',
    category: 'seo',
  },
  {
    question: 'How long does SEO take to show results?',
    answer:
      'Most clients see measurable improvements in 3–6 months, with significant results by month 6–12. Local SEO for Nantucket and Cape Cod businesses can show faster results due to lower competition. We provide monthly reports so you can track progress from day one.',
    category: 'seo',
  },
  // Digital Marketing
  {
    question: 'Do you manage social media for Nantucket businesses?',
    answer:
      'Yes. We provide full social media management including content creation, scheduling, community engagement, and performance analytics. We understand the seasonal rhythms of Nantucket businesses and tailor strategies to maximize engagement during peak and off-peak seasons.',
    category: 'marketing',
  },
  {
    question:
      'What digital marketing strategies work for seasonal businesses?',
    answer:
      'Seasonal businesses benefit from year-round brand building with seasonal campaign spikes. We focus on email list building during peak season, retargeting campaigns to stay top-of-mind during off-season, and SEO/AEO work that compounds over time. Content marketing and social media keep your audience engaged regardless of season.',
    category: 'marketing',
  },
  // General
  {
    question: 'Are you based on Nantucket year-round?',
    answer:
      'Yes. We are based at 60 Pochick Avenue in Nantucket, MA and operate year-round. Our office hours are Monday through Friday, 9AM–5PM ET. We also work with clients across Cape Cod, Massachusetts, and New England.',
    category: 'general',
  },
  {
    question: 'Do you work with clients outside of Nantucket?',
    answer:
      'Absolutely. While we are rooted in Nantucket, we serve clients across Cape Cod, Martha\'s Vineyard, Boston, and throughout New England. We also work with select national clients. Most of our collaboration happens via video call, email, and our project management tools.',
    category: 'general',
  },
  {
    question: 'How do I get started with Sherry Logistics?',
    answer:
      'The easiest way to start is to reach out via our contact form or email us at info@sherrylogistics.com. We will schedule a free 30-minute consultation to discuss your goals, timeline, and budget. From there, we provide a detailed proposal with scope, timeline, and pricing.',
    category: 'general',
  },
  {
    question: 'What makes you different from other web agencies on Cape Cod?',
    answer:
      'We build custom, hand-coded websites with Next.js — not templates from WordPress, Wix, or Squarespace. Our sites are faster, more secure, and rank better. We are also one of the only agencies in the region offering AEO (Answer Engine Optimization) for AI search engines, backed by our work with NantucketAI.',
    category: 'general',
  },
]

export function getFAQsByCategory(category: FAQ['category']): FAQ[] {
  return FAQS.filter((faq) => faq.category === category)
}

export function getHomepageFAQs(): FAQ[] {
  // Return a curated subset for the homepage
  return FAQS.filter((faq) =>
    [
      'How much does a custom website cost on Nantucket?',
      'What is AEO (Answer Engine Optimization)?',
      'How is AEO different from traditional SEO?',
      'Do you build WordPress sites or something else?',
      'What makes you different from other web agencies on Cape Cod?',
      'How do I get started with Sherry Logistics?',
    ].includes(faq.question)
  )
}
