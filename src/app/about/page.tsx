import type { Metadata } from 'next';
import AboutClient from '@/components/public/AboutClient';
import { SITE_URL, DEFAULT_SEO, getCanonicalUrl, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About Us | Curated Real Estate Advisory | Mahesh Realty Verse',
  description:
    "Learn about Mahesh Realty Verse (MRV), Vijayawada, Amaravathi, and Chirala's premier real estate consultancy. Trusted property advisory with zero middleman markup.",
  keywords: [
    'About Mahesh Realty Verse',
    'MRV real estate advisory',
    'real estate consultancy Vijayawada',
    'real estate agency Amaravathi',
    'property advisors Chirala',
  ],
  alternates: {
    canonical: getCanonicalUrl('/about'),
  },
  openGraph: {
    title: 'About Us | Curated Real Estate Advisory | Mahesh Realty Verse',
    description:
      "Learn about Mahesh Realty Verse (MRV), Vijayawada, Amaravathi, and Chirala's premier real estate consultancy.",
    url: getCanonicalUrl('/about'),
    siteName: DEFAULT_SEO.brandName,
    images: [{ url: `${SITE_URL}/mrv-luxury-advisory.jpg` }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | Curated Real Estate Advisory | Mahesh Realty Verse',
    description:
      "Learn about Mahesh Realty Verse (MRV), Vijayawada, Amaravathi, and Chirala's premier real estate consultancy.",
    images: [`${SITE_URL}/mrv-luxury-advisory.jpg`],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'About Us', item: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutClient />
    </>
  );
}
