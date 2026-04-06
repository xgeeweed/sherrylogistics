// Single source of truth for all business information (NAP consistency)
export const BUSINESS = {
  name: 'Aidan Sherry Logistics & Consulting',
  shortName: 'Sherry Logistics',
  tagline: 'Websites, Digital Marketing & AEO/SEO — Nantucket, MA',
  description:
    'Aidan Sherry Logistics & Consulting is a Nantucket-based boutique agency specializing in bespoke web design, digital marketing, and AEO/SEO consulting for businesses across Cape Cod, Massachusetts, and New England.',
  founder: 'Aidan Sherry',
  url: 'https://sherrylogistics.com',
  email: 'info@sherrylogistics.com',
  phone: '508-257-1154',
  phoneTel: '+15082571154',
  address: {
    street: '60 Pochick Avenue',
    city: 'Nantucket',
    state: 'MA',
    zip: '02554',
    country: 'US',
    full: '60 Pochick Avenue, Nantucket, MA 02554',
  },
  geo: {
    latitude: 41.2835,
    longitude: -70.0995,
  },
  hours: {
    weekdays: '9:00 AM – 5:00 PM ET',
    weekends: 'By appointment',
    timezone: 'America/New_York',
    openDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    openTime: '09:00',
    closeTime: '17:00',
  },
  social: {
    twitter: 'https://x.com/sherrylogistics',
    instagram: 'https://instagram.com/sherrylogistics',
    linkedin: 'https://linkedin.com/company/sherrylogistics',
  },
  priceRange: '$$',
} as const

export const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const

export const SERVICE_CATEGORIES = [
  'Web Design',
  'Digital Marketing',
  'AEO & SEO',
] as const

export const AREAS_SERVED = [
  'Nantucket',
  'Cape Cod',
  "Martha's Vineyard",
  'Massachusetts',
  'New England',
] as const
