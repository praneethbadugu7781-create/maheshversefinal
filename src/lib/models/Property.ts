import mongoose, { Schema, Document } from 'mongoose';

export interface IPropertyVisibility {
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

export interface IProperty extends Document {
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
  visibility: IPropertyVisibility;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PropertyVisibilitySchema = new Schema<IPropertyVisibility>(
  {
    projectName: { type: Boolean, default: true },
    location: { type: Boolean, default: true },
    category: { type: Boolean, default: true },
    size: { type: Boolean, default: true },
    quotedPrice: { type: Boolean, default: true },
    loanDetails: { type: Boolean, default: true },
    cardRate: { type: Boolean, default: true },
    reraNumber: { type: Boolean, default: true },
    lpNumber: { type: Boolean, default: true },
    expectedDeliveryDate: { type: Boolean, default: true },
    landShare: { type: Boolean, default: true },
    amenities: { type: Boolean, default: true },
    nearbyLandmarks: { type: Boolean, default: true },
    images: { type: Boolean, default: true },
  },
  { _id: false }
);

const PropertySchema = new Schema<IProperty>(
  {
    projectCode: { type: String, required: true, unique: true, index: true },
    projectName: { type: String, required: true, trim: true },
    customerName: { type: String, required: true, trim: true }, // NEVER PUBLIC
    region: {
      type: String,
      required: true,
      enum: ['Vijayawada', 'Amaravathi', 'Chirala'],
      index: true,
    },
    area: { type: String, required: true, index: true },
    location: { type: String, required: true },
    category: { type: String, required: true, index: true },
    size: { type: String, required: true },
    bhk: { type: String, default: '' },
    units: { type: String, default: '' },
    floors: { type: String, default: '' },
    quotedPrice: { type: Schema.Types.Mixed, required: true },
    finalPrice: { type: Schema.Types.Mixed, required: true }, // NEVER PUBLIC
    loanDetails: { type: String, default: '' },
    cardRate: { type: String, default: '' },
    reraNumber: { type: String, default: '' },
    lpNumber: { type: String, default: '' },
    lpStatus: { type: String, default: '' },
    expectedDeliveryDate: { type: String, default: '' },
    landShare: { type: String, default: '' },
    amenities: { type: [String], default: [] },
    nearbyLandmarks: { type: [String], default: [] },
    images: { type: [String], default: [] },
    visibility: {
      type: PropertyVisibilitySchema,
      default: () => ({
        projectName: true,
        location: true,
        category: true,
        size: true,
        quotedPrice: true,
        loanDetails: true,
        cardRate: true,
        reraNumber: true,
        lpNumber: true,
        expectedDeliveryDate: true,
        landShare: true,
        amenities: true,
        nearbyLandmarks: true,
        images: true,
      }),
    },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

// Indexes for fast searching across multiple fields
PropertySchema.index({
  projectCode: 'text',
  projectName: 'text',
  location: 'text',
  area: 'text',
  category: 'text',
  amenities: 'text',
});

export default mongoose.models.Property || mongoose.model<IProperty>('Property', PropertySchema);
