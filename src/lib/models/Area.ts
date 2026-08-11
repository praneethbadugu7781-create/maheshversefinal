import mongoose, { Schema, Document } from 'mongoose';

export interface IArea extends Document {
  name: string;
  region: 'Vijayawada' | 'Amaravathi' | 'Chirala';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AreaSchema = new Schema<IArea>(
  {
    name: { type: String, required: true, trim: true },
    region: { type: String, required: true, enum: ['Vijayawada', 'Amaravathi', 'Chirala'] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

AreaSchema.index({ name: 1, region: 1 }, { unique: true });

export default mongoose.models.Area || mongoose.model<IArea>('Area', AreaSchema);
