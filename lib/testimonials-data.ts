export interface Testimonial {
  quote: string
  author: string
  company: string
  role?: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Aidan transformed our online presence completely. The new website captures the quality of our craftsmanship and has directly led to new project inquiries from off-island clients we never would have reached.',
    author: 'Michael Clarke',
    company: 'Clarke Brothers Construction',
    role: 'Co-Owner',
  },
  {
    quote:
      'Working with Sherry Logistics was seamless from start to finish. They understood our brand, our audience, and delivered a site that our members and community truly love.',
    author: 'Sarah Mitchell',
    company: 'Nantucket Garden Club',
    role: 'Executive Director',
  },
  {
    quote:
      'The attention to detail is remarkable. Our website now reflects the same level of sophistication we bring to our interior design work. It has become our most powerful business development tool.',
    author: 'Jennifer Looms',
    company: 'Nantucket Looms Interiors',
    role: 'Principal Designer',
  },
  {
    quote:
      'Aidan brought a level of technical expertise and creative vision that we did not expect to find on-island. The AI strategy consulting has positioned us ahead of competitors who are still figuring out what AI means for their business.',
    author: 'Robert Bradley',
    company: 'R. Bradley Builders',
    role: 'Owner',
  },
]
