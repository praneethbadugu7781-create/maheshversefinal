import type { Metadata } from 'next';
import HomePageClient from '@/components/public/HomePageClient';
import {
  SITE_URL,
  DEFAULT_SEO,
  getCanonicalUrl,
  generateOrganizationSchema,
  generateWebSiteSchema,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: DEFAULT_SEO.defaultTitle,
  description: DEFAULT_SEO.defaultDescription,
  keywords: [
    'Mahesh Realty Verse',
    'MRV',
    'Mahesh Realty Verse Vijayawada',
    'real estate in Vijayawada',
    'properties in Vijayawada',
    'villas in Vijayawada',
    'apartments in Vijayawada',
    'plots in Vijayawada',
    'real estate in Amaravathi',
    'properties in Amaravathi',
    'villas in Amaravathi',
    'plots in Amaravathi',
    'real estate in Chirala',
    'properties in Chirala',
    'villas in Chirala',
    'plots in Chirala',
  ],
  alternates: {
    canonical: getCanonicalUrl('/'),
  },
  openGraph: {
    title: DEFAULT_SEO.defaultTitle,
    description: DEFAULT_SEO.defaultDescription,
    url: getCanonicalUrl('/'),
    siteName: DEFAULT_SEO.brandName,
    images: [
      {
        url: `${SITE_URL}/mrv-luxury-advisory.jpg`,
        width: 1200,
        height: 630,
        alt: 'Mahesh Realty Verse Luxury Real Estate Advisory',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_SEO.defaultTitle,
    description: DEFAULT_SEO.defaultDescription,
    images: [`${SITE_URL}/mrv-luxury-advisory.jpg`],
  },
};

export default function HomePage() {
  const orgSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HomePageClient />
    </>
  );
}
