import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import SiteContent from '@/lib/models/SiteContent';
import { requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }
    await connectToDatabase();
    const content = await SiteContent.findOne().lean();
    return NextResponse.json({ success: true, content });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin only' }, { status: 403 });
    }

    const body = await req.json();
    await connectToDatabase();

    let content = await SiteContent.findOne();
    if (content) {
      Object.assign(content, body);
      await content.save();
    } else {
      content = await SiteContent.create(body);
    }

    return NextResponse.json({ success: true, message: 'Site content updated successfully', content });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
