import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import InterestedLead from '@/lib/models/InterestedLead';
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

    if (assignedTelecallerId) {
      query.assignedTelecallerId = assignedTelecallerId;
    }

    if (status) {
      query.status = status;
    }

    if (search) {
      const term = search.trim();
      query.$or = [
        { name: { $regex: term, $options: 'i' } },
        { mobile: { $regex: term, $options: 'i' } },
        { email: { $regex: term, $options: 'i' } },
        { projectCode: { $regex: term, $options: 'i' } },
        { propertyName: { $regex: term, $options: 'i' } },
      ];
    }

    const leads = await InterestedLead.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
