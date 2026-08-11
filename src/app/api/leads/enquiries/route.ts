import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Enquiry from '@/lib/models/Enquiry';
import { requireTelecallerOrAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const user = await requireTelecallerOrAdmin(req);
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized access' }, { status: 403 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search');
    const status = searchParams.get('status');
    const assignedTelecallerId = searchParams.get('assignedTelecallerId');

    const query: any = {};

    // Telecaller role scoping option: if configured to assigned-only, or param specified
    if (assignedTelecallerId) {
      query.assignedTelecallerId = assignedTelecallerId;
    }

    if (status) {
      query.status = status;
    }

    if (search) {
      const term = search.trim();
      query.$or = [
        { customerName: { $regex: term, $options: 'i' } },
        { mobile1: { $regex: term, $options: 'i' } },
        { mobile2: { $regex: term, $options: 'i' } },
        { email: { $regex: term, $options: 'i' } },
        { location: { $regex: term, $options: 'i' } },
        { category: { $regex: term, $options: 'i' } },
        { projectInterest: { $regex: term, $options: 'i' } },
      ];
    }

    const enquiries = await Enquiry.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
