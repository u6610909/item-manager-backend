import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Item } from '@/models/Item';

// Define the type for Next.js 15 params
type Props = {
  params: Promise<{ id: string }>
};

// UPDATE an item
export async function PUT(req: Request, { params }: Props) {
  await connectDB();
  // VITAL: You must await params in Next.js 15
  const { id } = await params; 
  
  const body = await req.json();
  const updatedItem = await Item.findByIdAndUpdate(id, body, { new: true });
  
  return NextResponse.json(updatedItem);
}

// DELETE an item
export async function DELETE(req: Request, { params }: Props) {
  await connectDB();
  // VITAL: You must await params in Next.js 15
  const { id } = await params;
  
  await Item.findByIdAndDelete(id);
  
  return NextResponse.json({ message: "Item deleted successfully" });
}