import { NextResponse } from "next/server";
import { getVenues } from "@/lib/venue-cache";
import { extractCity } from "@/lib/utils";

export async function GET() {
  const venues = await getVenues();

  const cities = [...new Set(venues.map((v) => extractCity(v.addressLine2)))]
    .filter(Boolean)
    .sort();
  const tags = [...new Set(venues.map((v) => v.tag))].sort();

  return NextResponse.json({ cities, tags });
}
