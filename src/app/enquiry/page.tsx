import type { Metadata } from 'next';
import EnquiryClient from '@/components/public/EnquiryClient';
import { SITE_URL, DEFAULT_SEO, getCanonicalUrl, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Property Enquiry & Requirement Form | Mahesh Realty Verse',
  description:
    'Share your property requirements in Vijayawada, Amaravathi, or Chirala with Mahesh Realty Verse. Get a custom property shortlist from our advisory desk.',
  keywords: [
    'Property Enquiry Vijayawada',
    'Real Estate Shortlist Amaravathi',
    'Chirala Property Advisory',
    'Mahesh Realty Verse Enquiry',
  ],
  alternates: {
    canonical: getCanonicalUrl('/enquiry'),
  },
  openGraph: {
    title: 'Property Enquiry & Requirement Form | Mahesh Realty Verse',
    description:
      'Share your property requirements in Vijayawada, Amaravathi, or Chirala with Mahesh Realty Verse.',
    url: getCanonicalUrl('/enquiry'),
    siteName: DEFAULT_SEO.brandName,
    images: [{ url: `${SITE_URL}/mrv-luxury-advisory.jpg` }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Property Enquiry & Requirement Form | Mahesh Realty Verse',
    description:
      'Share your property requirements in Vijayawada, Amaravathi, or Chirala with Mahesh Realty Verse.',
    images: [`${SITE_URL}/mrv-luxury-advisory.jpg`],
  },
};

export default function EnquiryPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Enquiry', item: '/enquiry' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <EnquiryClient />
    </>
  );
}
