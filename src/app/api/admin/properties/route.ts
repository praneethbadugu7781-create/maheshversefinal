import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Property from '@/lib/models/Property';
import { requireAdmin } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin access required' }, { status: 403 });
    }

    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const region = searchParams.get('region');
    const area = searchParams.get('area');
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const published = searchParams.get('published');

    const query: any = {};

    if (region) query.region = region;
    if (area) query.area = area;
    if (category) query.category = category;
    if (published !== null && published !== undefined && published !== '') {
      query.published = published === 'true';
    }

    if (search) {
      const term = search.trim();
      query.$or = [
        { projectCode: { $regex: term, $options: 'i' } },
        { projectName: { $regex: term, $options: 'i' } },
        { customerName: { $regex: term, $options: 'i' } },
        { location: { $regex: term, $options: 'i' } },
        { area: { $regex: term, $options: 'i' } },
        { category: { $regex: term, $options: 'i' } },
      ];
    }

    const properties = await Property.find(query).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Only Admin can create properties' }, { status: 403 });
    }

    const body = await req.json();
    const {
      projectName,
      customerName,
      region,
      area,
      location,
      category,
      size,
      bhk,
      units,
      floors,
      quotedPrice,
      finalPrice,
      loanDetails,
      cardRate,
      reraNumber,
      lpNumber,
      lpStatus,
      expectedDeliveryDate,
      landShare,
      amenities,
      nearbyLandmarks,
      images,
      visibility,
      published,
    } = body;

    await connectToDatabase();

    // All fields are optional. Region defaults to Vijayawada (needed for project code).
    const safeRegion = ['Vijayawada', 'Amaravathi', 'Chirala'].includes(region) ? region : 'Vijayawada';

    // Auto generate unique Project Code based on Region
    const regionCode = safeRegion === 'Vijayawada' ? 'VJA' : safeRegion === 'Amaravathi' ? 'AMR' : 'CHR';
    let seq = (await Property.countDocuments({ region: safeRegion })) + 101;
    let projectCode = `MRV-${regionCode}-${String(seq).padStart(4, '0')}`;
    while (await Property.exists({ projectCode })) {
      seq++;
      projectCode = `MRV-${regionCode}-${String(seq).padStart(4, '0')}`;
    }

    const str = (v: any) => (v === undefined || v === null ? '' : String(v).trim());

    const property = await Property.create({
      projectCode,
      projectName: str(projectName),
      customerName: str(customerName),
      region: safeRegion,
      area: str(area),
      location: str(location),
      category: str(category),
      size: str(size),
      bhk: bhk ? String(bhk).trim() : '',
      units: units ? String(units).trim() : '',
      floors: floors ? String(floors).trim() : '',
      quotedPrice: quotedPrice ?? '',
      finalPrice: finalPrice ?? '',
      loanDetails: loanDetails ? String(loanDetails).trim() : '',
      cardRate: cardRate ? String(cardRate).trim() : '',
      reraNumber: reraNumber ? String(reraNumber).trim() : '',
      lpNumber: lpNumber ? String(lpNumber).trim() : '',
      lpStatus: lpStatus ? String(lpStatus).trim() : '',
      expectedDeliveryDate: expectedDeliveryDate ? String(expectedDeliveryDate).trim() : '',
      landShare: landShare ? String(landShare).trim() : '',
      amenities: Array.isArray(amenities) ? amenities : [],
      nearbyLandmarks: Array.isArray(nearbyLandmarks) ? nearbyLandmarks : [],
      images: Array.isArray(images) ? images : [],
      visibility: visibility || {
        projectName: true,
        location: true,
        category: true,
        size: true,
        quotedPrice: true,
        loanDetails: true,
        cardRate: true,
        reraNumber: true,
        lpNumber: true,
        expectedDeliveryDate: true,
        landShare: true,
        amenities: true,
        nearbyLandmarks: true,
        images: true,
      },
      published: published ?? true,
    });

    return NextResponse.json({
      success: true,
      message: `Property ${property.projectCode} created successfully`,
      property,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
