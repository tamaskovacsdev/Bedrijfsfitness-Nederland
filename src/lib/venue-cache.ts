import { Venue } from "@/types";

const UPSTREAM_URL = "https://workit.nl/files/merchants.json";
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

let cachedVenues: Venue[] | null = null;
let cachedAt = 0;

export async function getVenues(): Promise<Venue[]> {
  if (cachedVenues && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedVenues;
  }

  try {
    const res = await fetch(UPSTREAM_URL);
    if (!res.ok) throw new Error(`Upstream returned ${res.status}`);
    cachedVenues = await res.json();
    cachedAt = Date.now();
    return cachedVenues!;
  } catch (error) {
    // Return stale cache if available, otherwise empty array
    if (cachedVenues) return cachedVenues;
    console.error("Failed to fetch venues from upstream:", error);
    return [];
  }
}
