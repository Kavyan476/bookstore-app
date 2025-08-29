import { NextRequest, NextResponse } from "next/server";
import { books } from "../../../lib/data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.toLowerCase() || "";
  const genre = searchParams.get("genre") || "";
  const sort = searchParams.get("sort") || "rating_desc";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "8", 10);

  let filtered = books.filter((book: any) => {
    const matchesQ = q === "" || book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q);
    const matchesGenre = genre === "" || book.genres.includes(genre);
    return matchesQ && matchesGenre;
  });

  if (sort === "rating_desc") {
    filtered = filtered.sort((a: any, b: any) => b.rating - a.rating);
  } else if (sort === "year_desc") {
    filtered = filtered.sort((a: any, b: any) => b.year - a.year);
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return NextResponse.json({ items, total, page, limit });
}
