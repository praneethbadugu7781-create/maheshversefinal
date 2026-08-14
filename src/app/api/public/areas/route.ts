import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Area from '@/lib/models/Area';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const region = searchParams.get('region');

    const filter: any = { isActive: true };
    if (region) {
      filter.region = new RegExp(`^${region.trim()}$`, 'i');
    }

    const areas = await Area.find(filter).sort({ name: 1 }).lean();
    return NextResponse.json({ success: true, areas });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
