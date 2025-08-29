import { NextRequest, NextResponse } from "next/server";
import { books } from "../../../../lib/data";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const book = books.find(b => b.id === id);
  if (!book) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(book);
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await req.json();
  if (typeof body.favorite !== "boolean") return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  books[idx] = { ...books[idx], favorite: body.favorite };
  return NextResponse.json(books[idx]);
}
