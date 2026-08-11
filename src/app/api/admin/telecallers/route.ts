import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import User from '@/lib/models/User';
import { requireAdmin, hashPassword } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin(req);
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized: Admin only' }, { status: 403 });
    }

    await connectToDatabase();
    const telecallers = await User.find({ role: 'TELECALLER' }).select('-passwordHash').sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, telecallers });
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

    const { username, password, name, email, isActive } = await req.json();

    if (!username || !password || !name) {
      return NextResponse.json({ success: false, error: 'Username, password, and name are required' }, { status: 400 });
    }

    await connectToDatabase();

    const existing = await User.findOne({ username: username.trim().toLowerCase() });
    if (existing) {
      return NextResponse.json({ success: false, error: 'Username already taken' }, { status: 400 });
    }

    const telecaller = await User.create({
      username: username.trim().toLowerCase(),
      passwordHash: hashPassword(password),
      name: name.trim(),
      email: email ? email.trim() : '',
      role: 'TELECALLER',
      isActive: isActive ?? true,
    });

    return NextResponse.json({
      success: true,
      message: 'Telecaller account created successfully',
      telecaller: {
        _id: telecaller._id,
        username: telecaller.username,
        name: telecaller.name,
        email: telecaller.email,
        role: telecaller.role,
        isActive: telecaller.isActive,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
