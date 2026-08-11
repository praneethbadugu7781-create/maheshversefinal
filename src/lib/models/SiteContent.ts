import mongoose, { Schema, Document } from 'mongoose';

export interface ISiteContent extends Document {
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
  createdAt: Date;
  updatedAt: Date;
}

const SiteContentSchema = new Schema<ISiteContent>(
  {
    aboutStory: {
      type: String,
      default: `Mahesh Realty Verse (MRV) is Vijayawada, Amaravathi, and Chirala's premier real estate consultancy. Founded with a vision to streamline real estate transactions without middleman hassle, MRV acts as your trusted property partner from initial discovery to final possession.`,
    },
    whyChooseUs: [
      {
        title: { type: String, default: 'No Time Wasted' },
        description: { type: String, default: 'We directly match you with verified listings fitting your exact specifications.' },
      },
      {
        title: { type: String, default: 'Multiple Tailored Options' },
        description: { type: String, default: 'Instead of pushing a single unit, our consultants present curated portfolios.' },
      },
      {
        title: { type: String, default: 'Transparent & Better Pricing' },
        description: { type: String, default: 'Direct pricing guidelines with no secret markups or unexpected fees.' },
      },
      {
        title: { type: String, default: 'Expert Advisory Team' },
        description: { type: String, default: 'Dedicated regional real estate specialists handling Vijayawada, Amaravathi, and Chirala.' },
      },
      {
        title: { type: String, default: 'No Hidden Charges' },
        description: { type: String, default: 'Complete pricing transparency from legal checks to registration assistance.' },
      },
      {
        title: { type: String, default: 'End-to-End Support' },
        description: { type: String, default: 'Comprehensive assistance from site visits, documentation, bank loan support to final handover.' },
      },
    ],
    phone: { type: String, default: '+91 98765 43210' },
    whatsapp: { type: String, default: '+91 98765 43210' },
    email: { type: String, default: 'info@maheshrealtyverse.com' },
    address: { type: String, default: 'MG Road, Vijayawada, Andhra Pradesh, India' },
    socialLinks: {
      facebook: { type: String, default: 'https://facebook.com' },
      instagram: { type: String, default: 'https://instagram.com' },
      youtube: { type: String, default: 'https://youtube.com' },
      whatsapp: { type: String, default: 'https://wa.me/919876543210' },
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteContent || mongoose.model<ISiteContent>('SiteContent', SiteContentSchema);
