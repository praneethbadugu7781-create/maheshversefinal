import type { Metadata } from 'next';
import ChiralaClient from '@/components/public/ChiralaClient';
import { SITE_URL, DEFAULT_SEO, getCanonicalUrl, generateBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Properties in Chirala | Real Estate Advisory | Mahesh Realty Verse',
  description:
    'Explore curated properties and real estate opportunities in Chirala with Mahesh Realty Verse.',
  keywords: [
    'properties in Chirala',
    'real estate in Chirala',
    'villas in Chirala',
    'plots in Chirala',
    'coastal properties in Chirala',
    'Vodarevu beach properties',
    'Bapatla highway properties',
    'Mahesh Realty Verse Chirala',
  ],
  alternates: {
    canonical: getCanonicalUrl('/chirala'),
  },
  openGraph: {
    title: 'Properties in Chirala | Real Estate Advisory | Mahesh Realty Verse',
    description:
      'Explore curated properties and real estate opportunities in Chirala with Mahesh Realty Verse.',
    url: getCanonicalUrl('/chirala'),
    siteName: DEFAULT_SEO.brandName,
    images: [{ url: `${SITE_URL}/mrv-luxury-advisory.jpg` }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Properties in Chirala | Real Estate Advisory | Mahesh Realty Verse',
    description:
      'Explore curated properties and real estate opportunities in Chirala with Mahesh Realty Verse.',
    images: [`${SITE_URL}/mrv-luxury-advisory.jpg`],
  },
};

export default function ChiralaPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Chirala', item: '/chirala' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ChiralaClient />
    </>
  );
}
