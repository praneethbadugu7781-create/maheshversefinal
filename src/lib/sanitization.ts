import { IProperty } from './models/Property';
import { PublicProperty, PropertyVisibility } from '@/types';

/**
 * Server-Side Field Privacy Sanitizer
 * Guaranteed real-time public sanitizer.
 * Internal fields (customerName, finalPrice) are NEVER exposed.
 * Public visibility fields default to TRUE unless explicitly set to false.
 */
export function sanitizePropertyForPublic(property: any): PublicProperty {
  const doc = typeof property.toObject === 'function' ? property.toObject() : { ...property };

  const visInput = doc.visibility || {};
  const vis: PropertyVisibility = {
    projectName: visInput.projectName !== false,
    location: visInput.location !== false,
    category: visInput.category !== false,
    size: visInput.size !== false,
    quotedPrice: visInput.quotedPrice !== false,
    loanDetails: visInput.loanDetails !== false,
    cardRate: visInput.cardRate !== false,
    reraNumber: visInput.reraNumber !== false,
    lpNumber: visInput.lpNumber !== false,
    expectedDeliveryDate: visInput.expectedDeliveryDate !== false,
    landShare: visInput.landShare !== false,
    amenities: visInput.amenities !== false,
    nearbyLandmarks: visInput.nearbyLandmarks !== false,
    images: visInput.images !== false,
  };

  const publicProperty: PublicProperty = {
    _id: String(doc._id),
    projectCode: doc.projectCode || 'MRV-0000',
    region: doc.region,
    published: doc.published ?? true,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    visibility: vis,
  };

  // 1. NEVER include internal confidential fields (customerName, finalPrice)

  // 2. Project Name
  if (vis.projectName && doc.projectName) {
    publicProperty.projectName = doc.projectName;
  }

  // 3. Location & Area
  if (vis.location) {
    publicProperty.area = doc.area;
    publicProperty.location = doc.location;
  }

  // 4. Category
  if (vis.category) {
    publicProperty.category = doc.category;
  }

  // 5. Size (sqft, bhk, units, floors)
  if (vis.size) {
    publicProperty.size = doc.size;
    publicProperty.bhk = doc.bhk;
    publicProperty.units = doc.units;
    publicProperty.floors = doc.floors;
  }

  // 6. Quoted Price
  if (vis.quotedPrice) {
    publicProperty.quotedPrice = doc.quotedPrice;
  }

  // 7. Legal & Financial
  if (vis.loanDetails) {
    publicProperty.loanDetails = doc.loanDetails;
  }
  if (vis.cardRate) {
    publicProperty.cardRate = doc.cardRate;
  }
  if (vis.reraNumber) {
    publicProperty.reraNumber = doc.reraNumber;
  }
  if (vis.lpNumber) {
    publicProperty.lpNumber = doc.lpNumber;
    publicProperty.lpStatus = doc.lpStatus;
  }
  if (vis.expectedDeliveryDate) {
    publicProperty.expectedDeliveryDate = doc.expectedDeliveryDate;
  }
  if (vis.landShare) {
    publicProperty.landShare = doc.landShare;
  }

  // 8. Features & Amenities
  if (vis.amenities) {
    publicProperty.amenities = Array.isArray(doc.amenities) ? doc.amenities : [];
  }
  if (vis.nearbyLandmarks) {
    publicProperty.nearbyLandmarks = Array.isArray(doc.nearbyLandmarks) ? doc.nearbyLandmarks : [];
  }

  // 9. Images
  if (vis.images) {
    publicProperty.images = Array.isArray(doc.images) ? doc.images : [];
  } else {
    publicProperty.images = [];
  }

  return publicProperty;
}

export function sanitizePropertyListForPublic(properties: any[]): PublicProperty[] {
  return properties
    .filter((p) => p.published !== false)
    .map((p) => sanitizePropertyForPublic(p));
}
