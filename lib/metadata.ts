import type { Metadata } from 'next'
import { BUSINESS } from './constants'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || BUSINESS.url

export function buildMetadata(params: {
  title: string
  description: string
  path: string
  ogImage?: string
  type?: 'website' | 'article'
}): Metadata {
  const url = `${SITE_URL}${params.path}`

  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: params.title,
      description: params.description,
      url,
      siteName: BUSINESS.name,
      images: [
        {
          url: params.ogImage || `${SITE_URL}/og/home.png`,
          width: 1200,
          height: 630,
          alt: params.title,
        },
      ],
      locale: 'en_US',
      type: params.type || 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: params.title,
      description: params.description,
      images: [params.ogImage || `${SITE_URL}/og/home.png`],
    },
  }
}

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.shortName} — Nantucket Web Design & Digital Marketing`,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: BUSINESS.description,
  keywords: [
    'web design nantucket',
    'digital marketing cape cod',
    'SEO agency massachusetts',
    'AEO optimization',
    'answer engine optimization',
    'nantucket web developer',
    'cape cod digital marketing',
    'website design nantucket island',
  ],
  authors: [{ name: BUSINESS.founder }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${BUSINESS.shortName} — Nantucket Web Design & Digital Marketing`,
    description: BUSINESS.description,
    url: SITE_URL,
    siteName: BUSINESS.name,
    images: [
      {
        url: `${SITE_URL}/og/home.png`,
        width: 1200,
        height: 630,
        alt: `${BUSINESS.name} — Nantucket Web Design`,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BUSINESS.shortName} — Nantucket Web Design & Digital Marketing`,
    description: BUSINESS.description,
  },
}
