"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Venue, ViewMode, FilterState } from "@/types";
import { fetchVenues, fetchVenueMeta } from "@/data/venues";
import { Header } from "@/components/header";
import { FilterBar } from "@/components/filter-bar";
import { VenueLayout } from "@/components/venue-layout";
import { VenueList } from "@/components/venue-list";

const PAGE_SIZE = 20;

const VenueMap = dynamic(
  () => import("@/components/venue-map").then((m) => m.VenueMap),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
        Loading map…
      </div>
    ),
  }
);

function HomeContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [venues, setVenues] = useState<Venue[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    city: searchParams.get("city") ?? "",
    tag: searchParams.get("tag") ?? "",
  });
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedVenueId, setSelectedVenueId] = useState<number | null>(null);
  const [cities, setCities] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);

  const offsetRef = useRef(0);
  const loadingMoreRef = useRef(false);

  const hasMore = venues.length < total;

  // Sync filters → URL search params and reset selection
  const handleFilterChange = useCallback(
    (newFilters: FilterState) => {
      setSelectedVenueId(null);
      setFilters(newFilters);
      const params = new URLSearchParams();
      if (newFilters.city) params.set("city", newFilters.city);
      if (newFilters.tag) params.set("tag", newFilters.tag);
      const qs = params.toString();
      router.replace(qs ? `?${qs}` : "/", { scroll: false });
    },
    [router]
  );

  // Fetch meta (cities/tags for dropdowns) once on mount
  useEffect(() => {
    fetchVenueMeta()
      .then(({ cities, tags }) => {
        setCities(cities);
        setTags(tags);
      })
      .catch(() => {
        /* dropdowns will just be empty */
      });
  }, []);

  // Fetch first page of venues (and refetch when filters change)
  useEffect(() => {
    let cancelled = false;
    offsetRef.current = 0;

    fetchVenues(0, PAGE_SIZE, filters.city || undefined, filters.tag || undefined)
      .then(({ venues, total }) => {
        if (cancelled) return;
        setVenues(venues);
        setTotal(total);
        offsetRef.current = venues.length;
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [filters]);

  const loadMore = useCallback(() => {
    if (loadingMoreRef.current) return;
    loadingMoreRef.current = true;

    fetchVenues(
      offsetRef.current,
      PAGE_SIZE,
      filters.city || undefined,
      filters.tag || undefined,
    )
      .then(({ venues: newVenues, total: newTotal }) => {
        setVenues((prev) => [...prev, ...newVenues]);
        setTotal(newTotal);
        offsetRef.current += newVenues.length;
      })
      .finally(() => {
        loadingMoreRef.current = false;
      });
  }, [filters]);

  const handleSelectVenue = useCallback((venue: Venue | null) => {
    setSelectedVenueId(venue ? venue.id : null);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center text-gray-400">
          Loading venues…
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center text-red-500">
          Failed to load venues: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <Header />
      <VenueLayout
        filterBar={
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            cities={cities}
            tags={tags}
          />
        }
        listPanel={
          <VenueList
            venues={venues}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            selectedVenueId={selectedVenueId}
            onSelectVenue={handleSelectVenue}
            hasMore={hasMore}
            onLoadMore={loadMore}
          />
        }
        mapPanel={
          <VenueMap
            venues={venues}
            selectedVenueId={selectedVenueId}
            onSelectVenue={handleSelectVenue}
          />
        }
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex flex-col">
          <Header />
          <div className="flex-1 flex items-center justify-center text-gray-400">
            Loading venues…
          </div>
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
