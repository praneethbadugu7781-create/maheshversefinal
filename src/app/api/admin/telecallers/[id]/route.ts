import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import User from '@/lib/models/User';
import { requireAdmin, hashPassword } from '@/lib/auth';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin only' }, { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();
    const updateData: any = {};

    if (body.name) updateData.name = body.name.trim();
    if (body.email !== undefined) updateData.email = body.email.trim();
    if (body.isActive !== undefined) updateData.isActive = body.isActive;
    if (body.password && body.password.length > 0) {
      updateData.passwordHash = hashPassword(body.password);
    }

    await connectToDatabase();

    const updated = await User.findByIdAndUpdate(id, { $set: updateData }, { new: true })
      .select('-passwordHash')
      .lean();

    return NextResponse.json({ success: true, message: 'Telecaller updated', telecaller: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin only' }, { status: 403 });
    }

    const { id } = await params;
    await connectToDatabase();

    await User.findByIdAndDelete(id);
    return NextResponse.json({ success: true, message: 'Telecaller account deleted' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
