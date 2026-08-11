import mongoose, { Schema, Document } from 'mongoose';

export interface IInterestedLead extends Document {
  name: string;
  email?: string;
  mobile: string;
  age: number | string;
  propertyId: Schema.Types.ObjectId;
  projectCode: string;
  propertyName?: string;
  status: string;
  assignedTelecallerId?: Schema.Types.ObjectId;
  assignedTelecallerName?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InterestedLeadSchema = new Schema<IInterestedLead>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, default: '', trim: true },
    mobile: { type: String, required: true, trim: true },
    age: { type: Schema.Types.Mixed, required: true },
    propertyId: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
    projectCode: { type: String, required: true },
    propertyName: { type: String, default: '' },
    status: { type: String, default: 'Pending' },
    assignedTelecallerId: { type: Schema.Types.ObjectId, ref: 'User' },
    assignedTelecallerName: { type: String, default: '' },
  },
  { timestamps: true }
);

InterestedLeadSchema.index({ name: 'text', mobile: 'text', projectCode: 'text' });

export default mongoose.models.InterestedLead || mongoose.model<IInterestedLead>('InterestedLead', InterestedLeadSchema);
