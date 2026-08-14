import type { Metadata } from 'next';
import VijayawadaClient from '@/components/public/VijayawadaClient';
import { SITE_URL, DEFAULT_SEO, getCanonicalUrl, generateBreadcrumbSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Properties in Vijayawada | Real Estate Advisory | Mahesh Realty Verse',
  description:
    'Explore curated properties in Vijayawada with Mahesh Realty Verse, including villas, apartments and plots across established and developing areas.',
  keywords: [
    'properties in Vijayawada',
    'real estate in Vijayawada',
    'villas in Vijayawada',
    'apartments in Vijayawada',
    'flats in Vijayawada',
    'plots in Vijayawada',
    'Gollapudi properties',
    'Kanuru properties',
    'Tadepalli properties',
    'West Bypass properties',
    'Mahesh Realty Verse Vijayawada',
  ],
  alternates: {
    canonical: getCanonicalUrl('/vijayawada'),
  },
  openGraph: {
    title: 'Properties in Vijayawada | Real Estate Advisory | Mahesh Realty Verse',
    description:
      'Explore curated properties in Vijayawada with Mahesh Realty Verse, including villas, apartments and plots across established and developing areas.',
    url: getCanonicalUrl('/vijayawada'),
    siteName: DEFAULT_SEO.brandName,
    images: [{ url: `${SITE_URL}/mrv-luxury-advisory.jpg` }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Properties in Vijayawada | Real Estate Advisory | Mahesh Realty Verse',
    description:
      'Explore curated properties in Vijayawada with Mahesh Realty Verse, including villas, apartments and plots.',
    images: [`${SITE_URL}/mrv-luxury-advisory.jpg`],
  },
};

export default function VijayawadaPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Vijayawada', item: '/vijayawada' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <VijayawadaClient />
    </>
  );
}
