import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Area from '@/lib/models/Area';
import { requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }
    await connectToDatabase();
    const areas = await Area.find().sort({ region: 1, name: 1 }).lean();
    return NextResponse.json({ success: true, areas });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin only' }, { status: 403 });
    }

    const { name, region, isActive } = await req.json();
    if (!name || !region) {
      return NextResponse.json({ success: false, error: 'Name and Region are required' }, { status: 400 });
    }

    await connectToDatabase();
    const area = await Area.create({
      name: name.trim(),
      region,
      isActive: isActive ?? true,
    });

    return NextResponse.json({ success: true, message: 'Area created successfully', area });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
