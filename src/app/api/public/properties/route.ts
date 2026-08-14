import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Property from '@/lib/models/Property';
import { sanitizePropertyListForPublic } from '@/lib/sanitization';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const region = searchParams.get('region');
    const area = searchParams.get('area');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const amenities = searchParams.get('amenities');

    const query: any = { published: true };

    if (region) {
      query.region = new RegExp(`^${region.trim()}$`, 'i');
    }
    if (area) {
      query.area = new RegExp(`^${area.trim()}$`, 'i');
    }
    if (category) {
      query.category = new RegExp(`^${category.trim()}$`, 'i');
    }

    if (search) {
      const term = search.trim();
      query.$or = [
        { projectCode: { $regex: term, $options: 'i' } },
        { projectName: { $regex: term, $options: 'i' } },
        { location: { $regex: term, $options: 'i' } },
        { area: { $regex: term, $options: 'i' } },
        { category: { $regex: term, $options: 'i' } },
        { amenities: { $regex: term, $options: 'i' } },
      ];
    }

    if (amenities) {
      const amenList = amenities.split(',').map((a) => a.trim()).filter(Boolean);
      if (amenList.length > 0) {
        query.amenities = { $all: amenList };
      }
    }

    const properties = await Property.find(query).sort({ createdAt: -1 }).lean();

    // Perform Server-Side Privacy Sanitization
    const sanitized = sanitizePropertyListForPublic(properties);

    // Optional price filtering on numerical quoted prices
    let filtered = sanitized;
    if (minPrice || maxPrice) {
      const min = minPrice ? Number(minPrice) : 0;
      const max = maxPrice ? Number(maxPrice) : Infinity;
      filtered = sanitized.filter((p) => {
        if (!p.quotedPrice) return true;
        const numPrice = Number(String(p.quotedPrice).replace(/[^0-9.]/g, ''));
        if (isNaN(numPrice)) return true;
        return numPrice >= min && numPrice <= max;
      });
    }

    return NextResponse.json(
      {
        success: true,
        count: filtered.length,
        properties: filtered,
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
