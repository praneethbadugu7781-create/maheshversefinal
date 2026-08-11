import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Enquiry from '@/lib/models/Enquiry';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerName, projectInterest, category, location, mobile1, mobile2, email } = body;

    if (!customerName || !projectInterest || !category || !location || !mobile1) {
      return NextResponse.json(
        { success: false, error: 'Please provide all required fields (Name, Interest, Category, Location, Mobile)' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const enquiry = await Enquiry.create({
      customerName: customerName.trim(),
      projectInterest: projectInterest.trim(),
      category: category.trim(),
      location: location.trim(),
      mobile1: mobile1.trim(),
      mobile2: mobile2 ? mobile2.trim() : '',
      email: email ? email.trim() : '',
      status: 'Pending',
    });

    return NextResponse.json({
      success: true,
      message: 'Enquiry submitted successfully! Our team will contact you shortly.',
      enquiryId: enquiry._id,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
