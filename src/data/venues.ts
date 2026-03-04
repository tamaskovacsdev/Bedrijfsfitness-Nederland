import { Venue } from "@/types";

const API_URL = "/api/venues";

export interface VenuesPage {
  venues: Venue[];
  total: number;
}

export interface VenueMeta {
  cities: string[];
  tags: string[];
}

export async function fetchVenues(
  offset: number,
  limit: number,
  city?: string,
  tag?: string,
): Promise<VenuesPage> {
  const params = new URLSearchParams({
    offset: String(offset),
    limit: String(limit),
  });
  if (city) params.set("city", city);
  if (tag) params.set("tag", tag);

  const res = await fetch(`${API_URL}?${params}`);
  if (!res.ok) throw new Error("Failed to fetch venues");
  return res.json();
}

export async function fetchVenueMeta(): Promise<VenueMeta> {
  const res = await fetch(`${API_URL}/meta`);
  if (!res.ok) throw new Error("Failed to fetch venue metadata");
  return res.json();
}
