import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import User from '@/lib/models/User';
import Area from '@/lib/models/Area';
import Category from '@/lib/models/Category';
import Property from '@/lib/models/Property';
import SiteContent from '@/lib/models/SiteContent';
import { hashPassword } from '@/lib/auth';

export async function GET() {
  return seedDatabase();
}

export async function POST() {
  return seedDatabase();
}

async function seedDatabase() {
  try {
    await connectToDatabase();

    // 1. Seed Users (Admin & Telecaller)
    let admin = await User.findOne({ username: 'admin' });
    if (!admin) {
      admin = await User.create({
        username: 'admin',
        passwordHash: hashPassword('admin123'),
        name: 'Mahesh (Admin)',
        email: 'admin@maheshrealtyverse.com',
        role: 'ADMIN',
        isActive: true,
      });
    }

    let telecaller = await User.findOne({ username: 'telecaller' });
    if (!telecaller) {
      telecaller = await User.create({
        username: 'telecaller',
        passwordHash: hashPassword('tele123'),
        name: 'Suresh (Telecaller)',
        email: 'telecaller@maheshrealtyverse.com',
        role: 'TELECALLER',
        isActive: true,
      });
    }

    // 2. Seed Default Areas
    const defaultAreas = [
      { name: 'Gollapudi', region: 'Vijayawada' },
      { name: 'Kanuru', region: 'Vijayawada' },
      { name: 'Tadepalli', region: 'Vijayawada' },
      { name: 'Kuchanapalli', region: 'Vijayawada' },
      { name: 'Mangalagiri', region: 'Vijayawada' },
      { name: 'West Bypass', region: 'Vijayawada' },
      { name: 'Ramavarapadu', region: 'Vijayawada' },
      { name: 'Gannavaram', region: 'Vijayawada' },
      { name: 'Capital City Core', region: 'Amaravathi' },
      { name: 'Secretariat Road', region: 'Amaravathi' },
      { name: 'Neerukonda', region: 'Amaravathi' },
      { name: 'Penumaka', region: 'Amaravathi' },
      { name: 'Beach Road', region: 'Chirala' },
      { name: 'Vodarevu', region: 'Chirala' },
      { name: 'Bapatla Highway', region: 'Chirala' },
    ];

    for (const a of defaultAreas) {
      await Area.updateOne({ name: a.name, region: a.region }, { $setOnInsert: { ...a, isActive: true } }, { upsert: true });
    }

    // 3. Seed Default Categories
    const defaultCategories = [
      { name: 'Villa', slug: 'villa' },
      { name: 'Apartment', slug: 'apartment' },
      { name: 'Plot', slug: 'plot' },
      { name: 'Commercial Space', slug: 'commercial-space' },
      { name: 'Gated Community Plot', slug: 'gated-community-plot' },
    ];

    for (const c of defaultCategories) {
      await Category.updateOne({ slug: c.slug }, { $setOnInsert: { ...c, isActive: true } }, { upsert: true });
    }

    // 4. Seed Site Content
    await SiteContent.updateOne(
      {},
      {
        $set: {
          aboutStory: `Mahesh Realty Verse (MRV) is Vijayawada, Amaravathi, and Chirala's premier real estate consultancy. Founded with a vision to streamline real estate transactions without middleman hassle, MRV acts as your trusted property partner from initial discovery to final possession.`,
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
          'socialLinks.instagram': 'https://www.instagram.com/maheshrealtyverse?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
          'socialLinks.whatsapp': 'https://wa.me/919700576061',
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully with official numbers +91 9700576061 & +91 8520944923.',
    });
  } catch (error: any) {
    console.error('Seed error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
