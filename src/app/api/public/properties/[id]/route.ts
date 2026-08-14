import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Property from '@/lib/models/Property';
import { sanitizePropertyForPublic } from '@/lib/sanitization';
import mongoose from 'mongoose';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: 'Invalid property ID' }, { status: 400 });
    }

    await connectToDatabase();
    const property = await Property.findById(id).lean();

    if (!property || property.published === false) {
      return NextResponse.json({ success: false, error: 'Property not found' }, { status: 404 });
    }

    // Perform Server-Side Privacy Sanitization
    const sanitized = sanitizePropertyForPublic(property);

    return NextResponse.json(
      {
        success: true,
        property: sanitized,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
          Pragma: 'no-cache',
          Expires: '0',
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
