import mongoose, { Schema, Document } from 'mongoose';

export interface ICuratedLink extends Document {
  uniqueId: string;
  propertyIds: Schema.Types.ObjectId[];
  createdBy?: Schema.Types.ObjectId;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const CuratedLinkSchema = new Schema<ICuratedLink>(
  {
    uniqueId: { type: String, required: true, unique: true, index: true },
    propertyIds: [{ type: Schema.Types.ObjectId, ref: 'Property' }],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
    expiresAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.CuratedLink || mongoose.model<ICuratedLink>('CuratedLink', CuratedLinkSchema);
