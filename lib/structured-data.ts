import { BUSINESS, AREAS_SERVED } from './constants'

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BUSINESS.url}/#organization`,
    name: BUSINESS.name,
    url: BUSINESS.url,
    logo: `${BUSINESS.url}/logo.svg`,
    description: BUSINESS.description,
    founder: {
      '@type': 'Person',
      name: BUSINESS.founder,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS.phoneTel,
      contactType: 'customer service',
      email: BUSINESS.email,
      availableLanguage: 'English',
    },
    sameAs: Object.values(BUSINESS.social),
  }
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    url: BUSINESS.url,
    telephone: BUSINESS.phoneTel,
    email: BUSINESS.email,
    description: BUSINESS.description,
    priceRange: BUSINESS.priceRange,
    image: `${BUSINESS.url}/og/home.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.zip,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    areaServed: AREAS_SERVED.map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
    openingHoursSpecification: BUSINESS.hours.openDays.map((day) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: day,
      opens: BUSINESS.hours.openTime,
      closes: BUSINESS.hours.closeTime,
    })),
    sameAs: Object.values(BUSINESS.social),
  }
}

export function buildServiceSchema(service: {
  name: string
  description: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${BUSINESS.url}/#business`,
    },
    areaServed: AREAS_SERVED.map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
    serviceType: service.name,
  }
}

export function buildFAQSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BUSINESS.url}/#founder`,
    name: BUSINESS.founder,
    jobTitle: 'Founder & Digital Strategist',
    url: `${BUSINESS.url}/about`,
    worksFor: {
      '@type': 'LocalBusiness',
      '@id': `${BUSINESS.url}/#business`,
    },
    sameAs: [BUSINESS.social.linkedin],
  }
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildWebPageSchema(page: {
  name: string
  description: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.name,
    description: page.description,
    url: page.url,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${BUSINESS.url}/#website`,
      name: BUSINESS.name,
      url: BUSINESS.url,
    },
    about: {
      '@type': 'LocalBusiness',
      '@id': `${BUSINESS.url}/#business`,
    },
  }
}
