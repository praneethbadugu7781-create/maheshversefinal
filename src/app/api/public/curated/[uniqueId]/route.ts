import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import CuratedLink from '@/lib/models/CuratedLink';
import Property from '@/lib/models/Property';
import { sanitizePropertyListForPublic } from '@/lib/sanitization';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ uniqueId: string }> }
) {
  try {
    const { uniqueId } = await params;

    if (!uniqueId) {
      return NextResponse.json({ success: false, error: 'Curated Link ID missing' }, { status: 400 });
    }

    await connectToDatabase();

    const curatedRecord = await CuratedLink.findOne({ uniqueId });
    if (!curatedRecord) {
      return NextResponse.json({ success: false, error: 'Curated link not found or expired' }, { status: 404 });
    }

    if (curatedRecord.expiresAt && new Date() > new Date(curatedRecord.expiresAt)) {
      return NextResponse.json({ success: false, error: 'This curated property link has expired' }, { status: 410 });
    }

    const properties = await Property.find({
      _id: { $in: curatedRecord.propertyIds },
      published: true,
    }).lean();

    // Perform Server-Side Privacy Sanitization
    const sanitized = sanitizePropertyListForPublic(properties);

    return NextResponse.json({
      success: true,
      uniqueId: curatedRecord.uniqueId,
      createdAt: curatedRecord.createdAt,
      count: sanitized.length,
      properties: sanitized,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
