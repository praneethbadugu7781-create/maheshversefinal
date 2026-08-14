import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import SiteContent from '@/lib/models/SiteContent';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    await connectToDatabase();
    let content = await SiteContent.findOne().lean();

    if (!content) {
      content = {
        aboutStory: `Mahesh Realty Verse (MRV) is Vijayawada, Amaravathi, and Chirala's premier real estate consultancy.`,
        whyChooseUs: [
          { title: 'No Time Wasted', description: 'We directly match you with verified listings fitting your exact specifications.' },
          { title: 'Multiple Tailored Options', description: 'Instead of pushing a single unit, our consultants present curated portfolios.' },
          { title: 'Transparent & Better Pricing', description: 'Direct pricing guidelines with no secret markups or unexpected fees.' },
          { title: 'Expert Advisory Team', description: 'Dedicated regional real estate specialists handling Vijayawada, Amaravathi, and Chirala.' },
          { title: 'No Hidden Charges', description: 'Complete pricing transparency from legal checks to registration assistance.' },
          { title: 'End-to-End Support', description: 'Comprehensive assistance from site visits, documentation, bank loan support to final handover.' },
        ],
        phone: '+91 97005 76061 / +91 85209 44923',
        whatsapp: 'https://wa.me/919700576061',
        email: 'info@maheshrealtyverse.com',
        address: 'MG Road, Vijayawada, Andhra Pradesh, India',
        socialLinks: {
          facebook: 'https://facebook.com',
          instagram: 'https://www.instagram.com/maheshrealtyverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
          youtube: 'https://youtube.com',
          whatsapp: 'https://wa.me/919700576061',
        },
      } as any;
    } else {
      content.phone = '+91 97005 76061 / +91 85209 44923';
      content.whatsapp = 'https://wa.me/919700576061';
      if (content.socialLinks) {
        content.socialLinks.whatsapp = 'https://wa.me/919700576061';
        content.socialLinks.instagram = 'https://www.instagram.com/maheshrealtyverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==';
      }
    }

    return NextResponse.json({ success: true, content });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
