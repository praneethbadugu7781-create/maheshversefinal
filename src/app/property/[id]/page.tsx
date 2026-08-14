import type { Metadata } from 'next';
import PropertyDetailClient from '@/components/public/PropertyDetailClient';
import { connectToDatabase } from '@/lib/db';
import Property from '@/lib/models/Property';
import {
  SITE_URL,
  DEFAULT_SEO,
  getCanonicalUrl,
  generateBreadcrumbSchema,
  generatePropertySchema,
} from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function fetchPublicProperty(id: string) {
  try {
    await connectToDatabase();
    const doc = await Property.findOne({ _id: id, published: true, isPublic: true }).lean();
    if (!doc) return null;
    return JSON.parse(JSON.stringify(doc));
  } catch (err) {
    console.error('Error in fetchPublicProperty for SEO:', err);
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = await fetchPublicProperty(id);

  if (!property) {
    return {
      title: 'Property Listing Unavailable | Mahesh Realty Verse',
      description: 'The requested property listing is unavailable or has been unlisted.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const displayName = property.visibility?.projectName && property.projectName
    ? property.projectName
    : property.projectCode;

  const pageTitle = `${property.projectCode} | ${property.category || 'Property'} in ${property.area ? property.area + ', ' : ''}${property.region} | Mahesh Realty Verse`;

  const pageDescription = property.visibility?.location
    ? `Explore ${displayName}, a verified ${property.category || 'property'} located in ${property.area ? property.area + ', ' : ''}${property.region} curated by Mahesh Realty Verse.`
    : `Explore ${property.projectCode}, a verified real estate listing in ${property.region} curated by Mahesh Realty Verse.`;

  const images = property.visibility?.images && property.images && property.images.length > 0
    ? property.images
    : [`${SITE_URL}/mrv-luxury-advisory.jpg`];

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: getCanonicalUrl(`/property/${id}`),
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: getCanonicalUrl(`/property/${id}`),
      siteName: DEFAULT_SEO.brandName,
      images: images.map((imgUrl: string) => ({
        url: imgUrl,
        alt: `${displayName} Property Image`,
      })),
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [images[0]],
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await fetchPublicProperty(id);

  const breadcrumbSchema = property
    ? generateBreadcrumbSchema([
        { name: 'Home', item: '/' },
        { name: property.region, item: `/${property.region.toLowerCase()}` },
        { name: property.projectCode, item: `/property/${id}` },
      ])
    : null;

  const propertySchema = property ? generatePropertySchema(property) : null;

  return (
    <>
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {propertySchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(propertySchema) }}
        />
      )}
      <PropertyDetailClient initialProperty={property} id={id} />
    </>
  );
}
