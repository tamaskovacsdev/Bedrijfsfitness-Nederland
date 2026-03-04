import { NextRequest, NextResponse } from "next/server";
import { getVenues } from "@/lib/venue-cache";
import { extractCity } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const offset = parseInt(searchParams.get("offset") ?? "0", 10);
  const limit = parseInt(searchParams.get("limit") ?? "20", 10);
  const city = searchParams.get("city") ?? "";
  const tag = searchParams.get("tag") ?? "";

  const all = await getVenues();

  let filtered = all;
  if (city) {
    filtered = filtered.filter((v) => extractCity(v.addressLine2) === city);
  }
  if (tag) {
    filtered = filtered.filter((v) => v.tag === tag);
  }

  const total = filtered.length;
  const venues = filtered.slice(offset, offset + limit);

  return NextResponse.json({ venues, total });
}
