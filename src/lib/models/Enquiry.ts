import mongoose, { Schema, Document } from 'mongoose';

export interface IEnquiry extends Document {
  customerName: string;
  projectInterest: string;
  category: string;
  location: string;
  mobile1: string;
  mobile2?: string;
  email?: string;
  status: string;
  assignedTelecallerId?: Schema.Types.ObjectId;
  assignedTelecallerName?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    customerName: { type: String, required: true, trim: true },
    projectInterest: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    location: { type: String, required: true },
    mobile1: { type: String, required: true, trim: true },
    mobile2: { type: String, default: '', trim: true },
    email: { type: String, default: '', trim: true },
    status: { type: String, default: 'Pending' },
    assignedTelecallerId: { type: Schema.Types.ObjectId, ref: 'User' },
    assignedTelecallerName: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

EnquirySchema.index({ customerName: 'text', mobile1: 'text', location: 'text', projectInterest: 'text' });

export default mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
