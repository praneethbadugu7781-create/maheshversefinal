import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import InterestedLead from '@/lib/models/InterestedLead';
import Property from '@/lib/models/Property';
import mongoose from 'mongoose';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, mobile, age, propertyId } = body;

    if (!name || !mobile || !age || !propertyId) {
      return NextResponse.json(
        { success: false, error: 'Name, Mobile Number, Age, and Property ID are required.' },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(propertyId)) {
      return NextResponse.json({ success: false, error: 'Invalid Property ID' }, { status: 400 });
    }

    await connectToDatabase();

    const property = await Property.findById(propertyId);
    if (!property) {
      return NextResponse.json({ success: false, error: 'Associated property not found' }, { status: 404 });
    }

    const lead = await InterestedLead.create({
      name: name.trim(),
      email: email ? email.trim() : '',
      mobile: mobile.trim(),
      age,
      propertyId: property._id,
      projectCode: property.projectCode,
      propertyName: property.projectName,
      status: 'Pending',
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your interest has been registered. Our property specialist will reach out to you.',
      leadId: lead._id,
      projectCode: property.projectCode,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
