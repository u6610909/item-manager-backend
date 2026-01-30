import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Item } from '@/models/Item';

export async function GET(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') || '1');
  const limit = 5; // Items per page

  const items = await Item.find().skip((page - 1) * limit).limit(limit);
  const total = await Item.countDocuments();

  return NextResponse.json({ items, totalPages: Math.ceil(total / limit) });
}

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const newItem = await Item.create(body);
  return NextResponse.json(newItem, { status: 201 });
}