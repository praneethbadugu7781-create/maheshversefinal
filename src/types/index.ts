export type UserRole = 'ADMIN' | 'TELECALLER';

export interface User {
  _id: string;
  username: string;
  name: string;
  email?: string;
  role: UserRole;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PropertyVisibility {
  projectName: boolean;
  location: boolean;
  category: boolean;
  size: boolean;
  quotedPrice: boolean;
  loanDetails: boolean;
  cardRate: boolean;
  reraNumber: boolean;
  lpNumber: boolean;
  expectedDeliveryDate: boolean;
  landShare: boolean;
  amenities: boolean;
  nearbyLandmarks: boolean;
  images: boolean;
}

export interface Property {
  _id: string;
  projectCode: string;
  projectName: string;
  customerName: string; // INTERNAL ONLY
  region: 'Vijayawada' | 'Amaravathi' | 'Chirala';
  area: string;
  location: string;
  category: string;
  size: string;
  bhk?: string;
  units?: string;
  floors?: string;
  quotedPrice: number | string;
  finalPrice: number | string; // INTERNAL ONLY
  loanDetails?: string;
  cardRate?: string;
  reraNumber?: string;
  lpNumber?: string;
  lpStatus?: string;
  expectedDeliveryDate?: string;
  landShare?: string;
  amenities: string[];
  nearbyLandmarks: string[];
  images: string[];
  visibility: PropertyVisibility;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Public API Property Interface (Guarantees zero hidden or confidential fields)
export interface PublicProperty {
  _id: string;
  projectCode: string;
  region: string;
  projectName?: string;
  area?: string;
  location?: string;
  category?: string;
  size?: string;
  bhk?: string;
  units?: string;
  floors?: string;
  quotedPrice?: number | string;
  loanDetails?: string;
  cardRate?: string;
  reraNumber?: string;
  lpNumber?: string;
  lpStatus?: string;
  expectedDeliveryDate?: string;
  landShare?: string;
  amenities?: string[];
  nearbyLandmarks?: string[];
  images?: string[];
  published: boolean;
  visibility: Partial<PropertyVisibility>;
  createdAt?: string;
}

export interface Area {
  _id: string;
  name: string;
  region: 'Vijayawada' | 'Amaravathi' | 'Chirala';
  isActive: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  isActive: boolean;
}

export interface Enquiry {
  _id: string;
  customerName: string;
  projectInterest: string;
  category: string;
  location: string;
  mobile1: string;
  mobile2?: string;
  email?: string;
  status: string;
  assignedTelecallerId?: string;
  assignedTelecallerName?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface InterestedLead {
  _id: string;
  name: string;
  email?: string;
  mobile: string;
  age: number | string;
  propertyId: string;
  projectCode: string;
  propertyName?: string;
  status: string;
  assignedTelecallerId?: string;
  assignedTelecallerName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CuratedLink {
  _id: string;
  uniqueId: string;
  propertyIds: string[];
  createdBy?: string;
  expiresAt?: string;
  createdAt?: string;
}

export interface SiteContent {
  _id?: string;
  aboutStory: string;
  whyChooseUs: { title: string; description: string }[];
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    whatsapp?: string;
  };
}
