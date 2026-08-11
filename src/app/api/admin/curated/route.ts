import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import CuratedLink from '@/lib/models/CuratedLink';
import { requireTelecallerOrAdmin } from '@/lib/auth';
import { nanoid } from 'nanoid';

export async function POST(req: NextRequest) {
  try {
    const user = await requireTelecallerOrAdmin(req);
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const { propertyIds, expirationDays } = await req.json();

    if (!Array.isArray(propertyIds) || propertyIds.length === 0) {
      return NextResponse.json({ success: false, error: 'Please select at least one property to curate.' }, { status: 400 });
    }

    await connectToDatabase();

    const uniqueId = nanoid(8); // Short clean alphanumeric ID e.g. "k9a2x7p1"
    let expiresAt: Date | undefined;
    if (expirationDays && Number(expirationDays) > 0) {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + Number(expirationDays));
    }

    const record = await CuratedLink.create({
      uniqueId,
      propertyIds,
      createdBy: user.userId,
      expiresAt,
    });

    const origin = req.headers.get('origin') || 'http://localhost:3000';
    const curatedUrl = `${origin}/curated/${uniqueId}`;
    const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
      `Hello! Here are the properties curated specifically for you by Mahesh Realty Verse:\n\n${curatedUrl}\n\nFeel free to review and let us know your thoughts!`
    )}`;

    return NextResponse.json({
      success: true,
      uniqueId: record.uniqueId,
      curatedUrl,
      whatsappShareUrl,
      expiresAt: record.expiresAt,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
