export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.maheshrealtyverse.com';

export const DEFAULT_SEO = {
  brandName: 'Mahesh Realty Verse',
  shortName: 'MRV',
  defaultTitle: 'Mahesh Realty Verse | Real Estate in Vijayawada, Amaravathi & Chirala',
  defaultDescription:
    'Discover curated properties in Vijayawada, Amaravathi and Chirala with Mahesh Realty Verse. Explore villas, apartments, plots and real estate opportunities with expert property advisory.',
  siteUrl: SITE_URL,
  officialInstagram: 'https://www.instagram.com/maheshrealtyverse',
  contactPhones: ['+91 97005 76061', '+91 85209 44923'],
  officialEmail: 'info@maheshrealtyverse.com',
  address: {
    streetAddress: 'MG Road',
    addressLocality: 'Vijayawada',
    addressRegion: 'Andhra Pradesh',
    addressCountry: 'IN',
  },
};

export function getCanonicalUrl(path: string = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${cleanPath === '/' ? '' : cleanPath}`;
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: DEFAULT_SEO.brandName,
    alternateName: DEFAULT_SEO.shortName,
    url: DEFAULT_SEO.siteUrl,
    logo: `${DEFAULT_SEO.siteUrl}/mrv-logo-clean.png`,
    image: `${DEFAULT_SEO.siteUrl}/mrv-luxury-advisory.jpg`,
    description: DEFAULT_SEO.defaultDescription,
    email: DEFAULT_SEO.officialEmail,
    telephone: DEFAULT_SEO.contactPhones[0],
    sameAs: [DEFAULT_SEO.officialInstagram],
    address: {
      '@type': 'PostalAddress',
      streetAddress: DEFAULT_SEO.address.streetAddress,
      addressLocality: DEFAULT_SEO.address.addressLocality,
      addressRegion: DEFAULT_SEO.address.addressRegion,
      addressCountry: DEFAULT_SEO.address.addressCountry,
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Vijayawada' },
      { '@type': 'AdministrativeArea', name: 'Amaravathi' },
      { '@type': 'AdministrativeArea', name: 'Chirala' },
    ],
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: DEFAULT_SEO.brandName,
    url: DEFAULT_SEO.siteUrl,
  };
}

export function generateBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.item.startsWith('http') ? it.item : `${SITE_URL}${it.item}`,
    })),
  };
}

export function generatePropertySchema(property: any) {
  if (!property || !property.published || !property.isPublic) return null;

  const displayName = property.visibility?.projectName && property.projectName
    ? property.projectName
    : property.projectCode;

  const imageList = property.visibility?.images && property.images && property.images.length > 0
    ? property.images
    : [`${SITE_URL}/mrv-luxury-advisory.jpg`];

  const schema: any = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: `${property.projectCode} - ${displayName}`,
    description: property.visibility?.location
      ? `Curated ${property.category || 'Property'} in ${property.area ? property.area + ', ' : ''}${property.region}`
      : `Curated real estate listing ${property.projectCode} in ${property.region}`,
    url: `${SITE_URL}/property/${property._id}`,
    image: imageList,
    offers: property.visibility?.quotedPrice && property.quotedPrice
      ? {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: typeof property.quotedPrice === 'number' ? property.quotedPrice : undefined,
          priceSpecification: typeof property.quotedPrice === 'string' ? property.quotedPrice : undefined,
          availability: 'https://schema.org/InStock',
        }
      : undefined,
  };

  return schema;
}
