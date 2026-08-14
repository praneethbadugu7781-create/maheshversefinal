import type { Metadata } from 'next';
import AmaravathiClient from '@/components/public/AmaravathiClient';
import { SITE_URL, DEFAULT_SEO, getCanonicalUrl, generateBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Properties in Amaravathi | Real Estate Advisory | Mahesh Realty Verse',
  description:
    'Explore curated properties and real estate opportunities in Amaravathi with Mahesh Realty Verse.',
  keywords: [
    'properties in Amaravathi',
    'real estate in Amaravathi',
    'villas in Amaravathi',
    'plots in Amaravathi',
    'investment properties in Amaravathi',
    'Secretariat Road properties',
    'Neerukonda properties',
    'Penumaka properties',
    'Mahesh Realty Verse Amaravathi',
  ],
  alternates: {
    canonical: getCanonicalUrl('/amaravathi'),
  },
  openGraph: {
    title: 'Properties in Amaravathi | Real Estate Advisory | Mahesh Realty Verse',
    description:
      'Explore curated properties and real estate opportunities in Amaravathi with Mahesh Realty Verse.',
    url: getCanonicalUrl('/amaravathi'),
    siteName: DEFAULT_SEO.brandName,
    images: [{ url: `${SITE_URL}/mrv-luxury-advisory.jpg` }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Properties in Amaravathi | Real Estate Advisory | Mahesh Realty Verse',
    description:
      'Explore curated properties and real estate opportunities in Amaravathi with Mahesh Realty Verse.',
    images: [`${SITE_URL}/mrv-luxury-advisory.jpg`],
  },
};

export default function AmaravathiPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Amaravathi', item: '/amaravathi' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AmaravathiClient />
    </>
  );
}
