import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import Enquiry from '@/lib/models/Enquiry';
import User from '@/lib/models/User';
import { requireTelecallerOrAdmin } from '@/lib/auth';
import mongoose from 'mongoose';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireTelecallerOrAdmin(req);
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const { id } = await params;
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: 'Invalid ID' }, { status: 400 });
    }

    const body = await req.json();
    const { status, assignedTelecallerId, notes } = body;
    const updateData: any = {};

    if (status !== undefined) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;

    if (assignedTelecallerId !== undefined) {
      if (assignedTelecallerId && mongoose.Types.ObjectId.isValid(assignedTelecallerId)) {
        await connectToDatabase();
        const telecallerUser = await User.findById(assignedTelecallerId);
        updateData.assignedTelecallerId = assignedTelecallerId;
        updateData.assignedTelecallerName = telecallerUser ? telecallerUser.name : '';
      } else {
        updateData.assignedTelecallerId = null;
        updateData.assignedTelecallerName = '';
      }
    }

    await connectToDatabase();
    const updated = await Enquiry.findByIdAndUpdate(id, { $set: updateData }, { new: true }).lean();

    return NextResponse.json({ success: true, message: 'Enquiry updated', enquiry: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await requireTelecallerOrAdmin(req);
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const { id } = await params;
    await connectToDatabase();
    await Enquiry.findByIdAndDelete(id);

    return NextResponse.json({ success: true, message: 'Enquiry deleted' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
